import { describe, expect, it, beforeEach, afterEach, vi } from 'vitest'
import { NextRequest } from 'next/server'
import { POST } from '../app/api/contact/route'
import { resetLocalRateLimits } from '../lib/rate-limit'

describe('Contact API Hardening & Verification', () => {
  beforeEach(() => {
    resetLocalRateLimits()
    vi.unstubAllEnvs()
    vi.restoreAllMocks()
  })

  afterEach(() => {
    vi.unstubAllEnvs()
    vi.restoreAllMocks()
  })

  function makeRequest(body: Record<string, unknown> | string, headers: Record<string, string> = {}) {
    const rawBody = typeof body === 'string' ? body : JSON.stringify(body)
    return new NextRequest('http://localhost:3000/api/contact', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'host': 'localhost:3000',
        'x-forwarded-for': '203.0.113.195',
        ...headers,
      },
      body: rawBody,
    })
  }

  it('1. Validation: rejects control characters in name', async () => {
    const req = makeRequest({
      name: 'Rajendra\x00Bist',
      email: 'valid@example.com',
      message: 'This is a genuine inquiry reaching the twenty character mark.',
    })
    const res = await POST(req)
    const json = await res.json()
    expect(res.status).toBe(400)
    expect(json.ok).toBe(false)
    expect(json.code).toBe('INVALID_INPUT')
    expect(json.message).toContain('control characters')
  })

  it('2. Validation: rejects message under 20 characters', async () => {
    const req = makeRequest({
      name: 'Valid Name',
      email: 'valid@example.com',
      message: 'Short message',
    })
    const res = await POST(req)
    const json = await res.json()
    expect(res.status).toBe(400)
    expect(json.ok).toBe(false)
    expect(json.code).toBe('INVALID_INPUT')
    expect(json.message).toContain('20 characters')
  })

  it('3. Validation: rejects email over 254 characters', async () => {
    const longDomain = 'a'.repeat(250) + '@example.com'
    const req = makeRequest({
      name: 'Valid Name',
      email: longDomain,
      message: 'This is a genuine inquiry reaching the twenty character mark.',
    })
    const res = await POST(req)
    const json = await res.json()
    expect(res.status).toBe(400)
    expect(json.ok).toBe(false)
    expect(json.code).toBe('INVALID_INPUT')
  })

  it('4. Honeypot: silently accepts _hp payload without sending', async () => {
    const req = makeRequest({
      name: 'Spam Bot',
      email: 'bot@spam.com',
      message: 'Buy cheap watches online now 1234567890 20 chars',
      _hp: 'honey_trap_triggered',
    })
    const res = await POST(req)
    const json = await res.json()
    expect(res.status).toBe(200)
    expect(json.ok).toBe(true)
    expect(json.code).toBe('DELIVERED')
    expect(json.message).toBe('Message delivered.')
  })

  it('5. Same-Origin Check: blocks cross-origin requests', async () => {
    const req = makeRequest(
      {
        name: 'Valid Sender',
        email: 'sender@example.com',
        message: 'This is a genuine inquiry reaching the twenty character mark.',
      },
      {
        origin: 'https://malicious-attacker.com',
        host: 'bistrajendra.com.np',
      },
    )
    const res = await POST(req)
    const json = await res.json()
    expect(res.status).toBe(403)
    expect(json.ok).toBe(false)
    expect(json.code).toBe('FORBIDDEN_ORIGIN')
    expect(json.message).toContain('Cross-origin')
  })

  it('6. Body Size Cap: rejects body exceeding 10 KB limit', async () => {
    const giantPayload = 'A'.repeat(10241)
    const req = makeRequest(giantPayload, {
      'content-length': '10241',
    })
    const res = await POST(req)
    const json = await res.json()
    expect(res.status).toBe(413)
    expect(json.ok).toBe(false)
    expect(json.code).toBe('INVALID_INPUT')
  })

  it('7. Rate Limiting: rejects requests exceeding 5 per hour per IP hash', async () => {
    const ip = '198.51.100.42'
    const makeValidReq = () =>
      makeRequest(
        {
          name: 'Rate Limit Tester',
          email: 'ratelimit@example.com',
          message: 'This is a genuine inquiry reaching the twenty character mark.',
          _hp: 'test-honeypot-to-bypass-external-dispatch',
        },
        { 'x-forwarded-for': ip },
      )

    // Send 5 valid requests (allowed)
    for (let i = 0; i < 5; i++) {
      const res = await POST(makeValidReq())
      expect(res.status).toBe(200)
    }

    // 6th request must be rate limited (429)
    const blockedRes = await POST(makeValidReq())
    const json = await blockedRes.json()
    expect(blockedRes.status).toBe(429)
    expect(json.ok).toBe(false)
    expect(json.code).toBe('RATE_LIMITED')
    expect(blockedRes.headers.get('Retry-After')).toBeDefined()
  })

  it('8. Provider Success: successful email dispatch returns ok: true', async () => {
    vi.stubEnv('RESEND_API_KEY', 're_test_dummy_key')
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify({ id: 'msg_123' }), { status: 200 }),
    )

    const req = makeRequest({
      name: 'Legit Sender',
      email: 'sender@example.com',
      message: 'This is a genuine inquiry reaching the twenty character mark.',
    })

    const res = await POST(req)
    const json = await res.json()
    expect(res.status).toBe(200)
    expect(json.ok).toBe(true)
    expect(json.code).toBe('DELIVERED')
    expect(json.message).toContain('Message delivered')
    expect(fetchSpy).toHaveBeenCalledTimes(1)
  })

  it('9. Provider Failure: retries 3 times then returns uniform error without leaking details', async () => {
    vi.stubEnv('RESEND_API_KEY', 're_test_dummy_key')
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ error: 'Internal Resend Outage', code: 500 }), { status: 500 }),
    )

    const req = makeRequest({
      name: 'Retry Sender',
      email: 'retry@example.com',
      message: 'This is a genuine inquiry reaching the twenty character mark.',
    })

    const res = await POST(req)
    const json = await res.json()
    expect(res.status).toBe(503)
    expect(json.ok).toBe(false)
    expect(json.code).toBe('SERVICE_UNAVAILABLE')
    expect(json.message).not.toContain('Internal Resend Outage')
    expect(fetchSpy).toHaveBeenCalledTimes(3)
  })

  it('10. Provider Retry: succeeds on attempt 2 after transient 500 failure', async () => {
    vi.stubEnv('RESEND_API_KEY', 're_test_dummy_key')
    const fetchSpy = vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(new Response(JSON.stringify({ error: 'Transient error' }), { status: 500 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ id: 'msg_success_retry' }), { status: 200 }))

    const req = makeRequest({
      name: 'Retry Success Sender',
      email: 'success_retry@example.com',
      message: 'This is a genuine inquiry reaching the twenty character mark.',
    })

    const res = await POST(req)
    const json = await res.json()
    expect(res.status).toBe(200)
    expect(json.ok).toBe(true)
    expect(json.code).toBe('DELIVERED')
    expect(fetchSpy).toHaveBeenCalledTimes(2)
  })

  it('11. Silent-Failure Guard: 403 domain/auth error logs details and returns 503 without retrying', async () => {
    vi.stubEnv('RESEND_API_KEY', 're_test_dummy_key')
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify({ statusCode: 403, message: 'Domain bistrajendra.com.np is not verified' }), { status: 403 }),
    )

    const req = makeRequest({
      name: 'Domain Failure Tester',
      email: 'sender@example.com',
      message: 'This is a genuine inquiry reaching the twenty character mark.',
    })

    const res = await POST(req)
    const json = await res.json()
    expect(res.status).toBe(503)
    expect(json.ok).toBe(false)
    expect(json.code).toBe('SERVICE_UNAVAILABLE')
    expect(fetchSpy).toHaveBeenCalledTimes(1)
    expect(errorSpy).toHaveBeenCalledWith(expect.stringContaining('[CONTACT_RESEND_ERROR]'))
    expect(errorSpy).toHaveBeenCalledWith(expect.stringContaining('status=403'))
  })
})
