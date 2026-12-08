import { NextRequest } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import ContactMessage from '@/models/ContactMessage';
import { contactRequestSchema } from '@/lib/api-schemas';
import { getServerEnv } from '@/lib/env';
import { checkRateLimit } from '@/lib/rate-limit';
import { isRequestOriginAllowed } from '@/lib/origin-check';
import { sendContactEmail, type ContactEmailResult } from '@/lib/email';

export const maxDuration = 30;

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  const realIp = req.headers.get('x-real-ip');
  if (realIp) return realIp.trim();
  return '127.0.0.1';
}

export async function POST(req: NextRequest) {
  const requestId = crypto.randomUUID();

  try {
    // 1. Same-Origin Check
    if (!isRequestOriginAllowed(req)) {
      console.error(`[CONTACT_ERROR] code=FORBIDDEN_ORIGIN status=403 requestId=${requestId}`);
      return Response.json(
        {
          ok: false,
          code: 'FORBIDDEN_ORIGIN',
          message: 'Cross-origin requests are not allowed.',
          contactEmail: 'rajendrabist396@gmail.com',
        },
        { status: 403 },
      );
    }

    // 2. Body Size Limit (10 KB = 10,240 bytes)
    const contentLength = req.headers.get('content-length');
    if (contentLength && parseInt(contentLength, 10) > 10240) {
      console.error(`[CONTACT_ERROR] code=INVALID_INPUT status=413 requestId=${requestId}`);
      return Response.json(
        {
          ok: false,
          code: 'INVALID_INPUT',
          message: 'Request payload exceeds 10 KB limit.',
          contactEmail: 'rajendrabist396@gmail.com',
        },
        { status: 413 },
      );
    }

    // 3. Rate Limiting (5 requests per hour per IP hash)
    const ip = getClientIp(req);
    try {
      const rateLimit = await checkRateLimit('contact', ip, 5, '1 h');
      if (!rateLimit.success) {
        const retryAfterSec = Math.ceil((rateLimit.reset - Date.now()) / 1000);
        console.warn(`[CONTACT_WARN] code=RATE_LIMITED status=429 requestId=${requestId}`);
        return Response.json(
          {
            ok: false,
            code: 'RATE_LIMITED',
            message: 'Rate limit exceeded (5 submissions / hour). Please email directly.',
            contactEmail: 'rajendrabist396@gmail.com',
          },
          {
            status: 429,
            headers: {
              'Retry-After': String(Math.max(1, retryAfterSec)),
            },
          },
        );
      }
    } catch (rateLimitErr) {
      console.warn(`[CONTACT_WARN] Rate limiter error requestId=${requestId}:`, rateLimitErr);
    }

    // 4. Parse JSON Body
    const rawBody = await req.text();
    if (rawBody.length > 10240) {
      console.error(`[CONTACT_ERROR] code=INVALID_INPUT status=413 requestId=${requestId}`);
      return Response.json(
        {
          ok: false,
          code: 'INVALID_INPUT',
          message: 'Request payload exceeds 10 KB limit.',
          contactEmail: 'rajendrabist396@gmail.com',
        },
        { status: 413 },
      );
    }

    let body: unknown = null;
    try {
      body = JSON.parse(rawBody);
    } catch {
      console.error(`[CONTACT_ERROR] code=INVALID_INPUT status=400 requestId=${requestId}`);
      return Response.json(
        {
          ok: false,
          code: 'INVALID_INPUT',
          message: 'Malformed JSON payload.',
          contactEmail: 'rajendrabist396@gmail.com',
        },
        { status: 400 },
      );
    }

    // 5. Honeypot Check (_hp or company_url)
    const maybeHoneypot = body as { _hp?: string; company_url?: string } | null;
    if (maybeHoneypot?._hp || maybeHoneypot?.company_url) {
      return Response.json(
        {
          ok: true,
          code: 'DELIVERED',
          message: 'Message delivered.',
        },
        { status: 200 },
      );
    }

    // 6. Zod Schema Validation
    const parsed = contactRequestSchema.safeParse(body);
    if (!parsed.success) {
      const issueMessage =
        parsed.error.issues[0]?.message ||
        'Please provide a valid name, email, and message (min 20 characters).';
      console.error(`[CONTACT_ERROR] code=INVALID_INPUT status=400 requestId=${requestId}`);
      return Response.json(
        {
          ok: false,
          code: 'INVALID_INPUT',
          message: issueMessage,
          contactEmail: 'rajendrabist396@gmail.com',
        },
        { status: 400 },
      );
    }

    const { name, email, message, isTest } = parsed.data;

    // Handle test / smoke test validation dispatches without sending live email
    if (isTest) {
      return Response.json(
        {
          ok: true,
          code: 'DELIVERED',
          message: 'Test message validated successfully.',
        },
        { status: 200 },
      );
    }
    const env = getServerEnv();

    // 7. Strictly await atomic email dispatch (Resend primary -> Gmail SMTP fallback)
    let emailResult: ContactEmailResult | null = null;
    let emailErrorMsg: string | undefined;

    try {
      emailResult = await sendContactEmail({ name, email, message, requestId });
    } catch (dispatchErr: unknown) {
      emailErrorMsg =
        dispatchErr instanceof Error ? dispatchErr.message : String(dispatchErr);
      console.error(
        `[CONTACT_DISPATCH_FAILED] requestId=${requestId} error=${emailErrorMsg}`,
      );
    }

    // 8. Persist submission & honest delivery telemetry to MongoDB
    if (env.MONGODB_URI) {
      try {
        const dbPromise = async () => {
          await connectToDatabase();
          await ContactMessage.create({
            name,
            email,
            message,
            requestId,
            emailSent: Boolean(emailResult),
            resendMessageId: emailResult?.messageId,
            emailError: emailErrorMsg ? emailErrorMsg.slice(0, 500) : undefined,
          });
        };

        await Promise.race([
          dbPromise(),
          new Promise((_, reject) => setTimeout(() => reject(new Error('DB_TIMEOUT')), 4500)),
        ]);
      } catch (dbErr: unknown) {
        const msg = dbErr instanceof Error ? dbErr.message : String(dbErr);
        console.warn(`[CONTACT_WARN] Non-blocking DB write failed requestId=${requestId}:`, msg);
      }
    }

    // 9. Honest HTTP response contract — never mask failed email delivery as 200
    if (!emailResult) {
      const errorText = `Email delivery failed: ${emailErrorMsg || 'Unknown provider error'}`;
      return Response.json(
        {
          ok: false,
          success: false,
          code: 'PROVIDER_ERROR',
          error: errorText,
          message: errorText,
          contactEmail: 'rajendrabist396@gmail.com',
        },
        { status: 502 },
      );
    }

    return Response.json(
      {
        ok: true,
        success: true,
        code: 'DELIVERED',
        provider: emailResult.provider,
        messageId: emailResult.messageId,
        message: 'Message delivered. Rajendra will respond to your email shortly.',
      },
      { status: 200 },
    );
  } catch (error) {
    console.error(`[CONTACT_ERROR] code=INTERNAL status=500 requestId=${requestId}:`, error);
    return Response.json(
      {
        ok: false,
        code: 'SERVICE_UNAVAILABLE',
        message:
          'Could not send message right now. Please email directly to rajendrabist396@gmail.com.',
        contactEmail: 'rajendrabist396@gmail.com',
      },
      { status: 503 },
    );
  }
}
