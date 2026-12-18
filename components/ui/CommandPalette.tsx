'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Command } from 'cmdk';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { FACTS } from '@/content/facts';
import { Icon } from '@/components/primitives/Icon';
import MarkdownMessage from '@/components/ui/MarkdownMessage';

type PaletteMode = 'search' | 'ai';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const STARTER_CHIPS = [
  'What projects has Rajendra built?',
  'What is his stack?',
  'Is he available?',
];

const FOLLOWUP_CHIPS = [
  'Explain the architecture & trade-offs',
  'What are the known limitations?',
  'How does he handle auth & security?',
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<PaletteMode>('search');
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const previousActiveElement = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Lock background page scroll (including Lenis) while modal is open
  useEffect(() => {
    if (!open) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [open]);

  // Auto-scroll to newest message
  useEffect(() => {
    if (mode === 'ai' && messages.length > 0) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, mode, isLoading]);

  // Keyboard trigger ⌘K / Ctrl+K and custom event listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName))) {
        e.preventDefault();
        previousActiveElement.current = document.activeElement as HTMLElement;
        setMode('search');
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape' && open) {
        e.preventDefault();
        setOpen(false);
        previousActiveElement.current?.focus();
      }
    };

    const handleCustomOpen = (e: Event) => {
      const customEvent = e as CustomEvent<{ mode?: PaletteMode }>;
      previousActiveElement.current = document.activeElement as HTMLElement;
      setMode(customEvent.detail?.mode || 'search');
      setOpen(true);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('open-cmdk', handleCustomOpen);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('open-cmdk', handleCustomOpen);
    };
  }, [open]);

  // Focus restore on close
  const handleClose = () => {
    setOpen(false);
    setTimeout(() => {
      previousActiveElement.current?.focus();
    }, 50);
  };

  const navigateTo = (href: string) => {
    handleClose();
    if (href.startsWith('#')) {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (href.startsWith('http') || href.startsWith('mailto')) {
      window.open(href, '_blank', 'noopener,noreferrer');
    }
  };

  const handleClearChat = () => {
    setMessages([]);
    setInputMessage('');
    setSessionId('');
  };

  const sendAiMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: 'user', content: trimmed };
    const assistantId = `a-${Date.now()}`;
    const assistantMsg: ChatMessage = { id: assistantId, role: 'assistant', content: '' };

    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    setInputMessage('');
    setIsLoading(true);

    try {
      // Filter out empty messages and limit to last 6 turns
      const historyPayload = messages
        .filter((m) => m.content.trim().length > 0)
        .slice(-6)
        .map((m) => ({
          role: m.role,
          content: m.content.trim(),
        }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          question: trimmed,
          prompt: trimmed,
          history: historyPayload,
          sessionId: sessionId || undefined,
        }),
      });

      if (!res.ok) {
        const errorJson = await res.json().catch(() => null);
        const code = errorJson?.code;
        let errorMessage = 'Unable to connect to assistant right now. Please email rajendrabist396@gmail.com directly.';
        if (code === 'ASSISTANT_OFFLINE') {
          errorMessage = 'The AI assistant is currently offline. Please email rajendrabist396@gmail.com directly.';
        } else if (code === 'RATE_LIMITED') {
          errorMessage = 'You have reached the rate limit (30 messages / hour). Please wait a moment or email rajendrabist396@gmail.com directly.';
        } else if (code === 'PROVIDER_ERROR') {
          errorMessage = 'The AI provider service encountered an upstream issue. Please try again or reach out at rajendrabist396@gmail.com.';
        } else if (code === 'PROVIDER_TIMEOUT') {
          errorMessage = 'The AI assistant timed out while generating a response. Please try again or contact rajendrabist396@gmail.com.';
        } else if (code === 'FORBIDDEN_ORIGIN') {
          errorMessage = 'Request origin not authorized. Please email rajendrabist396@gmail.com directly.';
        } else if (code === 'INVALID_INPUT') {
          errorMessage = errorJson?.error || 'Invalid query format. Please rephrase or email rajendrabist396@gmail.com.';
        }
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantId ? { ...msg, content: errorMessage } : msg
          )
        );
        return;
      }

      const nextSession = res.headers.get('X-Session-Id');
      if (nextSession) setSessionId(nextSession);

      const reader = res.body?.getReader();
      if (!reader) throw new Error('Streaming failed.');

      const decoder = new TextDecoder();
      let accumulated = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        accumulated += decoder.decode(value, { stream: true });
        setMessages((prev) =>
          prev.map((msg) => (msg.id === assistantId ? { ...msg, content: accumulated } : msg))
        );
      }
    } catch (err) {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantId
            ? { ...msg, content: 'Unable to connect to assistant right now. Please email rajendrabist396@gmail.com directly.' }
            : msg
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyMessage = async (id: string, content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard errors
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search and AI Assistant"
      ref={dialogRef}
      data-lenis-prevent
      className="fixed inset-0 z-50 flex items-start justify-center bg-[rgba(11,18,32,0.55)] dark:bg-black/75 p-3 sm:p-4 pt-[6vh] sm:pt-[10vh] backdrop-blur-sm transition-all overscroll-contain"
      onClick={handleClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        role="document"
        data-lenis-prevent
        className="w-full max-w-2xl bg-[var(--bg-surface-1)] border border-[var(--line-soft)] rounded-[var(--radius-dialog)] shadow-[var(--shadow-raised)] overflow-hidden font-sans text-sm text-[var(--text-primary)]"
      >
        {/* Mode switcher tabs + Close header */}
        <div className="flex items-center justify-between border-b border-[var(--line-hair)] bg-[var(--bg-surface-2)] px-3 py-2">
          {/* Segmented control for Search | Ask AI (sans, 8px radius) */}
          <div className="flex items-center bg-[var(--bg-surface-3)] p-0.5 rounded-[var(--radius-control)]">
            <button
              type="button"
              onClick={() => setMode('search')}
              className={`px-3 py-1 text-xs font-sans font-medium rounded-[var(--radius-control)] transition-all cursor-pointer ${
                mode === 'search'
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)] shadow-sm'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              Search
            </button>
            <button
              type="button"
              onClick={() => setMode('ai')}
              className={`px-3 py-1 text-xs font-sans font-medium rounded-[var(--radius-control)] transition-all cursor-pointer flex items-center gap-1.5 ${
                mode === 'ai'
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)] shadow-sm'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${mode === 'ai' ? 'bg-[var(--accent-ink)]' : 'bg-[var(--accent)] animate-pulse'}`} />
              Ask AI
            </button>
          </div>

          {/* Close hint with Esc key and X button */}
          <div className="flex items-center gap-2">
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 rounded border border-[var(--line-hair)] bg-[var(--bg-surface-3)] text-[11px] text-[var(--text-tertiary)] font-mono">
              Esc
            </kbd>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close dialog"
              className="p-1.5 rounded-[var(--radius-control)] text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-3)] transition-colors cursor-pointer"
            >
              <Icon name="x" size={16} />
            </button>
          </div>
        </div>

        {/* SEARCH MODE */}
        {mode === 'search' && (
          <Command label="Search Navigation and Projects" className="w-full">
            <div className="flex items-center gap-2.5 border-b border-[var(--line-hair)] px-4 py-3">
              <Icon name="search" size={16} className="text-[var(--accent)]" />
              <Command.Input
                value={query}
                onValueChange={setQuery}
                placeholder="Type a section or command (e.g. projects, nexus, sovereign)..."
                aria-label="Search sections or projects"
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:outline-none font-sans"
                autoFocus
              />
            </div>

            <Command.List data-lenis-prevent className="max-h-80 overflow-y-auto overscroll-contain p-2">
              <Command.Empty className="p-4 text-center text-xs text-[var(--text-tertiary)]">
                No matching section or command found.
              </Command.Empty>

              <Command.Group heading="Navigation" className="text-xs font-sans text-[var(--text-tertiary)] px-2 py-1">
                <Command.Item
                  onSelect={() => navigateTo('#about')}
                  className="flex items-center gap-2 px-3 py-2 rounded-[var(--radius-control)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--accent-dim)] cursor-pointer"
                >
                  <Icon name="arrow-right" size={12} className="text-[var(--accent)]" />
                  <span>About & Identity</span>
                </Command.Item>
                <Command.Item
                  onSelect={() => navigateTo('#projects')}
                  className="flex items-center gap-2 px-3 py-2 rounded-[var(--radius-control)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--accent-dim)] cursor-pointer"
                >
                  <Icon name="arrow-right" size={12} className="text-[var(--accent)]" />
                  <span>Projects & Case Studies (Nexus, DevGuard, Sovereign)</span>
                </Command.Item>
                <Command.Item
                  onSelect={() => navigateTo('#skills')}
                  className="flex items-center gap-2 px-3 py-2 rounded-[var(--radius-control)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--accent-dim)] cursor-pointer"
                >
                  <Icon name="arrow-right" size={12} className="text-[var(--accent)]" />
                  <span>Technical Stack</span>
                </Command.Item>
                <Command.Item
                  onSelect={() => navigateTo('#credentials')}
                  className="flex items-center gap-2 px-3 py-2 rounded-[var(--radius-control)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--accent-dim)] cursor-pointer"
                >
                  <Icon name="arrow-right" size={12} className="text-[var(--accent)]" />
                  <span>Education & Certifications</span>
                </Command.Item>
                <Command.Item
                  onSelect={() => navigateTo('#contact')}
                  className="flex items-center gap-2 px-3 py-2 rounded-[var(--radius-control)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--accent-dim)] cursor-pointer"
                >
                  <Icon name="arrow-right" size={12} className="text-[var(--accent)]" />
                  <span>Contact Hub</span>
                </Command.Item>
              </Command.Group>

              <Command.Group heading="External & Actions" className="text-xs font-sans text-[var(--text-tertiary)] px-2 py-1 mt-2">
                <Command.Item
                  onSelect={() => navigateTo(FACTS.resume.url)}
                  className="flex items-center gap-2 px-3 py-2 rounded-[var(--radius-control)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--accent-dim)] cursor-pointer"
                >
                  <Icon name="copy" size={12} className="text-[var(--accent)]" />
                  <span>Download Resume (PDF)</span>
                </Command.Item>
                <Command.Item
                  onSelect={() => navigateTo(FACTS.contact.github)}
                  className="flex items-center gap-2 px-3 py-2 rounded-[var(--radius-control)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--accent-dim)] cursor-pointer"
                >
                  <Icon name="github" size={12} className="text-[var(--text-primary)]" />
                  <span>GitHub Profile (@rajendrabist07)</span>
                </Command.Item>
                <Command.Item
                  onSelect={() => navigateTo(FACTS.contact.linkedin)}
                  className="flex items-center gap-2 px-3 py-2 rounded-[var(--radius-control)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--accent-dim)] cursor-pointer"
                >
                  <Icon name="linkedin" size={12} className="text-[var(--text-primary)]" />
                  <span>LinkedIn Profile</span>
                </Command.Item>
                <Command.Item
                  onSelect={() => setMode('ai')}
                  className="flex items-center gap-2 px-3 py-2 rounded-[var(--radius-control)] text-xs text-[var(--accent)] hover:bg-[var(--accent-dim)] cursor-pointer font-medium"
                >
                  <Icon name="message-square" size={12} className="text-[var(--accent)]" />
                  <span>Switch to Ask AI Assistant</span>
                </Command.Item>
              </Command.Group>
            </Command.List>
          </Command>
        )}

        {/* AI MODE */}
        {mode === 'ai' && (
          <div className="flex flex-col h-[min(520px,68vh)] bg-[var(--bg-surface-1)]">
            {/* Conversation header action */}
            {messages.length > 0 && (
              <div className="flex items-center justify-between px-4 py-2 border-b border-[var(--line-hair)] bg-[var(--bg-surface-2)] text-xs text-[var(--text-secondary)]">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--status-live)]" />
                  <span className="font-medium text-[var(--text-primary)]">Portfolio Engineering Assistant</span>
                </div>
                <button
                  type="button"
                  onClick={handleClearChat}
                  className="inline-flex items-center gap-1 text-[11px] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                >
                  <RotateCcw size={11} />
                  <span>Clear chat</span>
                </button>
              </div>
            )}

            {/* Messages list with aria-live and scroll isolation */}
            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto overscroll-contain p-4 space-y-4 bg-[var(--bg-surface-1)]"
              aria-live="polite"
              aria-relevant="additions text"
            >
              {messages.length === 0 ? (
                <div className="py-8 text-center space-y-4">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent-dim)] border border-[var(--line-accent)] text-xs font-bold text-[var(--accent)]">
                    RB
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                      Ask about Rajendra&apos;s systems &amp; code
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] max-w-md mx-auto leading-relaxed">
                      Ask about Nexus AI Workspace, DevGuard AI, Sovereign (PostgreSQL RLS), technical trade-offs, known limitations, or availability:
                    </p>
                  </div>
                  {/* Three starter chips shown only before the first message */}
                  <div className="flex flex-wrap justify-center gap-2 pt-2">
                    {STARTER_CHIPS.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => sendAiMessage(chip)}
                        className="text-xs font-sans px-3 py-1.5 rounded-[var(--radius-control)] border border-[var(--line-soft)] bg-[var(--bg-surface-2)] text-[var(--text-primary)] hover:border-[var(--line-accent)] hover:bg-[var(--accent-dim)] transition-all cursor-pointer"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start gap-2.5 items-start'}`}
                    >
                      {/* Small RB avatar for assistant bubbles */}
                      {msg.role === 'assistant' && (
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent-dim)] border border-[var(--line-accent)] text-[11px] font-bold text-[var(--accent)] shrink-0 mt-0.5">
                          RB
                        </div>
                      )}

                      <div
                        className={`max-w-[88%] px-3.5 py-2.5 text-[13px] leading-relaxed ${
                          msg.role === 'user'
                            ? 'bg-[var(--accent-dim)] text-[var(--text-primary)] border border-[var(--line-accent)] rounded-[var(--radius-card)] font-medium'
                            : 'bg-[var(--bg-surface-2)] text-[var(--text-primary)] border border-[var(--line-soft)] rounded-[var(--radius-card)]'
                        }`}
                      >
                        {msg.role === 'user' ? (
                          msg.content
                        ) : msg.content ? (
                          <div className="space-y-2">
                            <MarkdownMessage content={msg.content} />
                            {!isLoading && (
                              <div className="flex justify-end pt-1 border-t border-[var(--line-hair)]">
                                <button
                                  type="button"
                                  onClick={() => handleCopyMessage(msg.id, msg.content)}
                                  className="inline-flex items-center gap-1 text-[11px] text-[var(--text-tertiary)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                                  aria-label="Copy response"
                                >
                                  {copiedId === msg.id ? (
                                    <>
                                      <Check size={11} className="text-[var(--status-live)]" />
                                      <span className="text-[var(--status-live)]">Copied</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy size={11} />
                                      <span>Copy</span>
                                    </>
                                  )}
                                </button>
                              </div>
                            )}
                          </div>
                        ) : isLoading ? (
                          <span className="inline-flex items-center gap-1.5 py-1" aria-label="Thinking">
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-bounce [animation-delay:-0.3s]" />
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-bounce [animation-delay:-0.15s]" />
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-bounce" />
                          </span>
                        ) : (
                          ''
                        )}
                      </div>
                    </div>
                  ))}

                  {/* Contextual follow-up chips when idle */}
                  {!isLoading && messages[messages.length - 1]?.role === 'assistant' && messages[messages.length - 1]?.content && (
                    <div className="flex flex-wrap gap-1.5 pl-8 pt-1">
                      {FOLLOWUP_CHIPS.map((chip) => (
                        <button
                          key={chip}
                          type="button"
                          onClick={() => sendAiMessage(chip)}
                          className="text-[11px] font-sans px-2.5 py-1 rounded-[var(--radius-pill)] border border-[var(--line-soft)] bg-[var(--bg-surface-2)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--line-accent)] hover:bg-[var(--accent-dim)] transition-all cursor-pointer"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Form with Character Counter */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendAiMessage(inputMessage);
              }}
              className="border-t border-[var(--line-hair)] p-3 bg-[var(--bg-surface-2)] space-y-1"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value.slice(0, 600))}
                  placeholder="Ask about Nexus, PostgreSQL RLS, Next.js, or availability..."
                  disabled={isLoading}
                  maxLength={600}
                  aria-label="Ask AI Assistant question"
                  className="flex-1 bg-[var(--bg-surface-1)] border border-[var(--line-soft)] rounded-[var(--radius-control)] px-3 py-2 text-xs text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent)] disabled:opacity-50"
                  autoFocus
                />
                <button
                  type="submit"
                  disabled={isLoading || !inputMessage.trim()}
                  className="px-3.5 py-2 bg-[var(--accent)] text-[var(--accent-ink)] font-medium text-xs rounded-[var(--radius-control)] disabled:opacity-50 cursor-pointer hover:brightness-105 active:scale-95 transition-all"
                >
                  Send
                </button>
              </div>

              {/* Character counter shown near the 600 limit */}
              {inputMessage.length > 300 && (
                <div className="text-right text-[11px] text-[var(--text-tertiary)] pr-1">
                  <span>{inputMessage.length}</span>/600
                </div>
              )}
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
