'use client';

import React, { useState } from 'react';
import {
  Github,
  Mail,
  Linkedin,
  Send,
  CheckCircle2,
  AlertCircle,
  Download,
  Phone,
  Copy,
  Check,
  Eye,
  ExternalLink,
} from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { PERSONAL } from '@/lib/portfolio-data';
import Container from '@/components/ui/Container';
import { Toast } from '@/components/primitives/Toast';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
    _hp: '',
  });

  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});

  const [status, setStatus] = useState<
    'idle' | 'sending' | 'success' | 'error'
  >('idle');
  const [feedback, setFeedback] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Phone reveal state
  const [phoneRevealed, setPhoneRevealed] = useState(false);
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);

  const copyToClipboard = async (text: string, type: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(type);
      setToastMessage(`${type === 'email' ? 'Email' : 'Phone'} copied to clipboard`);
      setTimeout(() => setCopiedKey(null), 2500);
      setTimeout(() => setToastMessage(null), 4000);
    } catch {
      setToastMessage('Could not copy to clipboard');
      setTimeout(() => setToastMessage(null), 3000);
    }
  };

  const validateForm = () => {
    const errs: { name?: string; email?: string; message?: string } = {};
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName) {
      errs.name = 'Full name is required.';
    } else if (trimmedName.length < 2) {
      errs.name = 'Name must be at least 2 characters.';
    } else if (trimmedName.length > 80) {
      errs.name = 'Name cannot exceed 80 characters.';
    } else if (/[\x00-\x1F\x7F]/.test(trimmedName)) {
      errs.name = 'Name must not contain control characters.';
    }

    if (!trimmedEmail) {
      errs.email = 'Email address is required.';
    } else if (trimmedEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errs.email = 'Please provide a valid email address.';
    }

    if (!trimmedMessage) {
      errs.message = 'Message content cannot be blank.';
    } else if (trimmedMessage.length < 20) {
      errs.message = 'Message must be at least 20 characters.';
    } else if (trimmedMessage.length > 2000) {
      errs.message = 'Message cannot exceed 2000 characters.';
    } else if (/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/.test(trimmedMessage)) {
      errs.message = 'Message must not contain control characters.';
    }

    setErrors(errs);
    const firstInvalid = (['name', 'email', 'message'] as const).find((key) => Boolean(errs[key]));
    return firstInvalid ?? null;
  };

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const firstInvalid = validateForm();
    if (firstInvalid) {
      setStatus('error');
      setFeedback('Please resolve the highlighted errors below before submitting.');
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    setStatus('sending');
    setFeedback('');

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 22000);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
        signal: controller.signal,
      });
      const data = await response.json().catch(() => null);

      if (!response.ok || data?.success === false || data?.ok === false || (data?.success !== true && data?.ok !== true)) {
        const code = data?.code;
        const serverDetail = data?.error || data?.message;
        let msg = 'Could not send message right now. Please email rajendrabist396@gmail.com directly.';
        if (code === 'RATE_LIMITED') {
          msg = 'Submission limit reached (5 messages / hour). Please wait or email rajendrabist396@gmail.com directly.';
        } else if (code === 'FORBIDDEN_ORIGIN') {
          msg = 'Request origin not authorized. Please reach out via rajendrabist396@gmail.com directly.';
        } else if (code === 'INVALID_INPUT') {
          msg = serverDetail || 'Invalid form input. Please verify fields or email rajendrabist396@gmail.com.';
        } else if (serverDetail) {
          msg = `${serverDetail} You can also email rajendrabist396@gmail.com directly.`;
        } else if (code === 'SERVICE_UNAVAILABLE' || code === 'PROVIDER_ERROR') {
          msg = 'Email delivery service temporarily unavailable. Please email rajendrabist396@gmail.com directly.';
        }
        throw new Error(msg);
      }

      setStatus('success');
      setFeedback('Message delivered. Rajendra will respond to your email shortly.');
      setForm({ name: '', email: '', message: '', _hp: '' });
      setErrors({});
    } catch (error) {
      setStatus('error');
      if (error instanceof DOMException && error.name === 'AbortError') {
        setFeedback('Request timed out while contacting the mail server. Please email rajendrabist396@gmail.com directly.');
      } else {
        setFeedback(
          error instanceof Error
            ? error.message
            : 'Could not send message right now. Please email rajendrabist396@gmail.com directly.'
        );
      }
    } finally {
      clearTimeout(timeoutId);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 md:py-32"
      aria-label="Contact and Inquiries"
    >
      <Container className="relative z-10">
        <SectionHeader
          eyebrow="Contact · Direct Inquiries"
          title="Send a role or a problem."
          description="Available for full-time backend and full-stack software engineering roles (Delhi NCR & Remote)."
        />

        {/* Single Status Pill + Small Location Text */}
        <div className="mt-4 flex flex-wrap items-center gap-3 font-sans text-xs">
          <span className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-[var(--status-live)]/30 bg-[var(--status-live-dim)] px-3 py-1 text-[var(--status-live)] font-medium">
            <span className="h-2 w-2 rounded-full bg-[var(--status-live)] animate-pulse" aria-hidden="true" />
            {PERSONAL.availability.formatted}
          </span>
          <span className="text-xs text-[var(--text-tertiary)]">
            Based in New Delhi (IST)
          </span>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] items-stretch">
          {/* Left Column: Contact Details + Work Authorization */}
          <div className="flex flex-col justify-between gap-4 h-full font-mono text-xs">
            <div className="space-y-3">
              {/* Email Card with Direct Copy Button */}
              <div className="rounded-[var(--radius-card)] border border-[var(--border-hairline)] bg-[var(--bg-surface-1)] p-4 transition-all hover:border-[var(--border-strong)]">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-[var(--border-hairline)] bg-[var(--bg-surface-2)] text-[var(--accent)]">
                      <Mail size={16} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs uppercase text-[var(--text-tertiary)]">
                        Direct Email
                      </p>
                      <a
                        href={`mailto:${PERSONAL.email}`}
                        className="truncate block font-medium text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors text-xs"
                      >
                        {PERSONAL.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(PERSONAL.email, 'email')}
                    aria-label="Copy email address"
                    className="inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-1.5 rounded-[var(--radius-control)] border border-[var(--border-hairline)] bg-[var(--bg-surface-2)] px-3 py-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] cursor-pointer"
                  >
                    {copiedKey === 'email' ? (
                      <>
                        <Check size={12} className="text-[var(--status-live)]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Phone Card with Click-to-Reveal + Copy */}
              <div className="rounded-[var(--radius-card)] border border-[var(--border-hairline)] bg-[var(--bg-surface-1)] p-4 transition-all hover:border-[var(--border-strong)]">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-[var(--border-hairline)] bg-[var(--bg-surface-2)] text-[var(--accent)]">
                      <Phone size={16} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs uppercase text-[var(--text-tertiary)]">
                        Direct Phone
                      </p>
                      {phoneRevealed ? (
                        <a
                          href={`tel:${PERSONAL.phone.replace(/\s+/g, '')}`}
                          className="truncate block font-medium text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors text-xs"
                        >
                          {PERSONAL.phone}
                        </a>
                      ) : (
                        <p className="text-xs text-[var(--text-secondary)]">
                          +91 8700 ••••••
                        </p>
                      )}
                    </div>
                  </div>
                  {phoneRevealed ? (
                    <button
                      type="button"
                      onClick={() => copyToClipboard(PERSONAL.phone, 'phone')}
                      aria-label="Copy phone number"
                      className="inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-1.5 rounded-[var(--radius-control)] border border-[var(--border-hairline)] bg-[var(--bg-surface-2)] px-3 py-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] cursor-pointer"
                    >
                      {copiedKey === 'phone' ? (
                        <>
                          <Check size={12} className="text-[var(--status-live)]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={12} />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPhoneRevealed(true)}
                      aria-label="Reveal full phone number"
                      className="inline-flex min-h-[44px] sm:min-h-[36px] items-center gap-1.5 rounded-[var(--radius-control)] border border-[var(--border-hairline)] bg-[var(--bg-surface-2)] px-3 py-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] cursor-pointer"
                    >
                      <Eye size={12} />
                      <span>Reveal</span>
                    </button>
                  )}
                </div>
              </div>

              {/* LinkedIn Direct Link */}
              <a
                href={PERSONAL.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[44px] items-center justify-between rounded-[var(--radius-card)] border border-[var(--border-hairline)] bg-[var(--bg-surface-1)] p-4 transition-all hover:border-[var(--border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-[var(--border-hairline)] bg-[var(--bg-surface-2)] text-[var(--accent)]">
                    <Linkedin size={16} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs uppercase text-[var(--text-tertiary)]">
                      Professional Profile
                    </p>
                    <p className="truncate font-medium text-[var(--text-primary)] text-xs group-hover:text-[var(--accent)] transition-colors">
                      {PERSONAL.linkedin.replace('https://www.', '')}
                    </p>
                  </div>
                </div>
                <ExternalLink size={14} className="text-[var(--text-tertiary)] group-hover:text-[var(--accent)] transition-colors" />
              </a>

              {/* GitHub Direct Link */}
              <a
                href={PERSONAL.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[44px] items-center justify-between rounded-[var(--radius-card)] border border-[var(--border-hairline)] bg-[var(--bg-surface-1)] p-4 transition-all hover:border-[var(--border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-[var(--border-hairline)] bg-[var(--bg-surface-2)] text-[var(--accent)]">
                    <Github size={16} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs uppercase text-[var(--text-tertiary)]">
                      Code Repositories
                    </p>
                    <p className="truncate font-medium text-[var(--text-primary)] text-xs group-hover:text-[var(--accent)] transition-colors">
                      github.com/rajendrabist07
                    </p>
                  </div>
                </div>
                <ExternalLink size={14} className="text-[var(--text-tertiary)] group-hover:text-[var(--accent)] transition-colors" />
              </a>

              {/* Resume Download Link */}
              <a
                href={PERSONAL.resumeUrl}
                download="Rajendra_Bist_Full_Stack_Developer.pdf"
                className="group flex min-h-[44px] items-center justify-between rounded-[var(--radius-card)] border border-[var(--border-hairline)] bg-[var(--bg-surface-1)] p-4 transition-all hover:border-[var(--border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-[var(--border-hairline)] bg-[var(--bg-surface-2)] text-[var(--accent)]">
                    <Download size={16} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs uppercase text-[var(--text-tertiary)]">
                      Resume (PDF)
                    </p>
                    <p className="truncate font-medium text-[var(--text-primary)] text-xs group-hover:text-[var(--accent)] transition-colors">
                      Download resume (PDF)
                    </p>
                  </div>
                </div>
                <Download size={14} className="text-[var(--text-tertiary)] group-hover:text-[var(--accent)] transition-colors" />
              </a>
            </div>

            {/* Work Authorization: one line under contact details */}
            <p className="font-sans text-xs text-[var(--text-tertiary)] leading-relaxed pt-2 border-t border-[var(--line-hair)]">
              <span className="font-semibold text-[var(--text-secondary)]">Work Authorization: </span>
              {PERSONAL.workAuthorization}
            </p>
          </div>

          {/* Right Column: Form titled "Send a message" */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="h-full flex flex-col justify-between rounded-[var(--radius-card)] border border-[var(--line-soft)] bg-[var(--bg-surface-1)] p-6 shadow-xl [box-shadow:var(--inner-highlight)] sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[var(--line-hair)] pb-4 font-sans text-xs">
                <span className="font-bold text-[var(--text-primary)]">
                  Send a message
                </span>
                <span className="text-[var(--text-tertiary)] text-xs">
                  Direct to inbox
                </span>
              </div>

            {/* Error Summary Alert */}
            {status === 'error' && feedback && (
              <div
                role="alert"
                aria-live="assertive"
                className="mt-6 flex items-start gap-2.5 rounded-[var(--radius-control)] border border-red-500/40 bg-red-500/10 p-3.5 font-mono text-xs text-red-700 dark:text-red-400 font-medium"
              >
                <AlertCircle size={16} className="shrink-0 mt-0.5" />
                <span>
                  {feedback.includes('rajendrabist396@gmail.com') ? (
                    <>
                      {feedback.split('rajendrabist396@gmail.com')[0]}
                      <a href="mailto:rajendrabist396@gmail.com" className="underline hover:brightness-110">
                        rajendrabist396@gmail.com
                      </a>
                      {feedback.split('rajendrabist396@gmail.com')[1]}
                    </>
                  ) : (
                    feedback
                  )}
                </span>
              </div>
            )}

            {/* Success Summary Alert */}
            {status === 'success' && feedback && (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 flex items-start gap-2.5 rounded-[var(--radius-control)] border border-[var(--status-live)] bg-[var(--status-live-dim)] p-3.5 font-mono text-xs text-[var(--status-live)]"
              >
                <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
                <span>{feedback}</span>
              </div>
            )}

            {/* Honeypot Spam Trap */}
            <input
              type="text"
              name="_hp"
              value={form._hp}
              onChange={(e) => updateField('_hp', e.target.value)}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />

            <div className="mt-6 space-y-5 font-mono text-xs">
              {/* Name Field */}
              <div>
                <label htmlFor="contact-name" className="block font-medium text-[var(--text-secondary)]">
                  FULL NAME *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  value={form.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={`mt-1.5 w-full rounded-[var(--radius-control)] border bg-[var(--bg-surface-2)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition-all placeholder:text-[var(--text-tertiary)] focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--focus-ring)] ${
                    errors.name ? 'border-red-500/80 ring-1 ring-red-500/40' : 'border-[var(--border-hairline)]'
                  }`}
                  placeholder="Your name"
                  required
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-1.5 text-xs text-red-700 dark:text-red-400 font-medium">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="contact-email" className="block font-medium text-[var(--text-secondary)]">
                  EMAIL ADDRESS *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className={`mt-1.5 w-full rounded-[var(--radius-control)] border bg-[var(--bg-surface-2)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition-all placeholder:text-[var(--text-tertiary)] focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--focus-ring)] ${
                    errors.email ? 'border-red-500/80 ring-1 ring-red-500/40' : 'border-[var(--border-hairline)]'
                  }`}
                  placeholder="you@company.com"
                  required
                />
                {errors.email && (
                  <p id="contact-email-error" className="mt-1.5 text-xs text-red-700 dark:text-red-400 font-medium">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor="contact-message" className="block font-medium text-[var(--text-secondary)]">
                  MESSAGE / ROLE BRIEF *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  rows={5}
                  className={`mt-1.5 w-full resize-none rounded-[var(--radius-control)] border bg-[var(--bg-surface-2)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition-all placeholder:text-[var(--text-tertiary)] focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--focus-ring)] ${
                    errors.message ? 'border-red-500/80 ring-1 ring-red-500/40' : 'border-[var(--border-hairline)]'
                  }`}
                  placeholder="Role, team, or project details..."
                  required
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-red-700 dark:text-red-400 font-medium">
                    {errors.message}
                  </p>
                )}
              </div>
            </div>

            </div>

            <div>
              {/* Action Button: Primary Send */}
              <div className="mt-6">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[var(--radius-control)] bg-[var(--accent)] px-5 py-3 font-sans text-xs font-semibold text-[var(--accent-ink)] transition-all hover:brightness-105 active:scale-95 disabled:opacity-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                >
                  <Send size={14} />
                  <span>{status === 'sending' ? 'Dispatching...' : 'Send message'}</span>
                </button>
              </div>

              {/* Privacy & Retention Disclosure */}
              <p className="mt-3 text-xs text-[var(--text-tertiary)] text-center sm:text-left">
                I keep messages for 90 days, then they are deleted automatically.
              </p>
            </div>
          </form>
        </div>

        {/* Global Toast Notification */}
        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-50">
            <Toast
              message={toastMessage}
              variant="success"
              onClose={() => setToastMessage(null)}
            />
          </div>
        )}
      </Container>
    </section>
  );
}
