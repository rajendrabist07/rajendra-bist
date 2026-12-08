import nodemailer from 'nodemailer';
import { getServerEnv } from '@/lib/env';

export interface ContactEmailInput {
  name: string;
  email: string;
  message: string;
  requestId: string;
}

export interface ContactEmailResult {
  provider: 'resend' | 'smtp';
  messageId: string;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>'"]/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;',
  })[character] as string);
}

function buildContactHtml(name: string, email: string, message: string): string {
  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, monospace; max-width: 600px; margin: 0 auto; background: #0B1220; color: #E8EEFB; padding: 28px; border-radius: 12px; border: 1px solid rgba(148,178,255,0.14);">
      <div style="display: flex; align-items: center; margin-bottom: 20px;">
        <span style="font-weight: 800; font-size: 18px; color: #38D0F0; letter-spacing: -0.5px;">RB &bull; bistrajendra.com.np</span>
      </div>
      <h2 style="color: #E8EEFB; margin-top: 0; font-size: 18px; border-bottom: 1px solid rgba(148,178,255,0.14); padding-bottom: 12px;">New Contact Submission</h2>
      <div style="background: #101A2E; padding: 16px; border-radius: 8px; margin-bottom: 20px; border: 1px solid rgba(148,178,255,0.14);">
        <p style="margin: 0 0 8px 0; font-size: 13px;"><strong>Sender:</strong> ${escapeHtml(name)}</p>
        <p style="margin: 0 0 8px 0; font-size: 13px;"><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}" style="color: #38D0F0;">${escapeHtml(email)}</a></p>
        <p style="margin: 0; font-size: 12px; color: #A9B6D3;"><strong>Timestamp:</strong> ${new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })} (IST)</p>
      </div>
      <h3 style="color: #A9B6D3; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px;">Message Content:</h3>
      <div style="background: #16233B; padding: 16px; border-radius: 8px; line-height: 1.6; white-space: pre-wrap; color: #E8EEFB; border: 1px solid rgba(56, 208, 240, 0.2); font-size: 14px;">
${escapeHtml(message)}
      </div>
      <p style="margin-top: 24px; font-size: 11px; color: #8A98B8; text-align: center;">
        Delivered securely from Rajendra Bist Portfolio &bull; bistrajendra.com.np
      </p>
    </div>
  `;
}

async function sendViaResend(
  apiKey: string,
  from: string,
  to: string,
  input: ContactEmailInput,
  html: string,
  maxAttempts = 3,
): Promise<ContactEmailResult> {
  let lastError = 'Unknown Resend failure';

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: input.email,
          subject: `[bistrajendra.com.np] New Message from ${input.name}`,
          html,
        }),
        signal: AbortSignal.timeout(6000),
      });

      const rawText = await res.text().catch(() => '');
      let parsedBody: Record<string, unknown> | null = null;
      try {
        parsedBody = rawText ? (JSON.parse(rawText) as Record<string, unknown>) : null;
      } catch {
        parsedBody = null;
      }

      if (res.ok && typeof parsedBody?.id === 'string') {
        return { provider: 'resend', messageId: parsedBody.id };
      }

      const detail =
        (typeof parsedBody?.message === 'string' && parsedBody.message) ||
        rawText ||
        `HTTP ${res.status}`;
      lastError = `Resend (${res.status}): ${detail}`;

      console.error(
        `[CONTACT_RESEND_ERROR] requestId=${input.requestId} attempt=${attempt}/${maxAttempts} status=${res.status} error=${detail}`,
      );

      // Do not retry non-rate-limit 4xx errors (400, 401, 403 unverified domain, 422)
      if (res.status >= 400 && res.status < 500 && res.status !== 429) {
        throw new Error(lastError);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      lastError = msg.startsWith('Resend (') ? msg : `Resend network error: ${msg}`;
      console.error(
        `[CONTACT_RESEND_EXCEPTION] requestId=${input.requestId} attempt=${attempt}/${maxAttempts} error=${lastError}`,
      );
      if (msg.startsWith('Resend (4')) {
        throw new Error(lastError);
      }
    }

    if (attempt < maxAttempts) {
      await new Promise((resolve) => setTimeout(resolve, attempt * 150));
    }
  }

  throw new Error(lastError);
}

async function sendViaGmailSmtp(
  smtpUser: string,
  smtpPass: string,
  to: string,
  input: ContactEmailInput,
  html: string,
): Promise<ContactEmailResult> {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 10000,
  });

  const info = await transporter.sendMail({
    from: `"Rajendra Portfolio" <${smtpUser}>`,
    to,
    replyTo: input.email,
    subject: `[bistrajendra.com.np] New Message from ${input.name}`,
    html,
  });

  if (!info.messageId) {
    throw new Error('Gmail SMTP did not return a messageId');
  }

  return { provider: 'smtp', messageId: info.messageId };
}

/**
 * Dispatches a contact submission email via Resend (primary) with automatic
 * fallback to Gmail SMTP (Nodemailer) if Resend is unconfigured or fails.
 * Throws a descriptive Error if all configured providers fail.
 */
export async function sendContactEmail(
  input: ContactEmailInput,
): Promise<ContactEmailResult> {
  const env = getServerEnv();
  const to =
    env.CONTACT_EMAIL ||
    env.CONTACT_TO_EMAIL ||
    env.CONTACT_NOTIFICATION_EMAIL ||
    'rajendrabist396@gmail.com';
  const resendFrom =
    env.RESEND_FROM_EMAIL ||
    env.CONTACT_FROM ||
    'Rajendra Portfolio <onboarding@resend.dev>';
  const html = buildContactHtml(input.name, input.email, input.message);

  const errors: string[] = [];

  if (env.RESEND_API_KEY) {
    try {
      return await sendViaResend(env.RESEND_API_KEY, resendFrom, to, input, html);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      errors.push(msg);
    }
  }

  if (env.SMTP_USER && env.SMTP_PASS) {
    try {
      return await sendViaGmailSmtp(env.SMTP_USER, env.SMTP_PASS, to, input, html);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error(
        `[CONTACT_SMTP_ERROR] requestId=${input.requestId} error=${msg}`,
      );
      errors.push(`SMTP: ${msg}`);
    }
  }

  if (errors.length === 0) {
    throw new Error(
      'No email provider configured (set RESEND_API_KEY or SMTP_USER/SMTP_PASS)',
    );
  }

  throw new Error(errors.join(' | '));
}
