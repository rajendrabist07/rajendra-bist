'use client';

import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

function renderInline(text: string): React.ReactNode[] {
  // Tokenize markdown links, bold, italic, inline code, bare URLs, and email
  const tokenRegex =
    /(\[[^\]]+\]\(https?:\/\/[^\s)]+\)|`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|https?:\/\/[^\s)]+|rajendrabist396@gmail\.com)/g;

  const parts = text.split(tokenRegex);
  return parts.map((part, idx) => {
    if (!part) return null;

    // [Label](https://...)
    const linkMatch = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
    if (linkMatch) {
      return (
        <a
          key={idx}
          href={linkMatch[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[var(--accent)] font-medium underline underline-offset-2 hover:brightness-110"
        >
          {linkMatch[1]}
        </a>
      );
    }

    // `inline code`
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-[var(--bg-surface-3)] border border-[var(--line-hair)] font-mono text-[11px] text-[var(--accent)]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    // **bold**
    if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
      return (
        <strong key={idx} className="font-semibold text-[var(--text-primary)]">
          {part.slice(2, -2)}
        </strong>
      );
    }

    // *italic*
    if (part.startsWith('*') && part.endsWith('*') && part.length >= 2) {
      return (
        <em key={idx} className="italic text-[var(--text-secondary)]">
          {part.slice(1, -1)}
        </em>
      );
    }

    // Bare URL
    if (part.startsWith('http://') || part.startsWith('https://')) {
      return (
        <a
          key={idx}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[var(--accent)] underline underline-offset-2 break-all hover:brightness-110"
        >
          {part}
        </a>
      );
    }

    // Direct email
    if (part === 'rajendrabist396@gmail.com') {
      return (
        <a
          key={idx}
          href="mailto:rajendrabist396@gmail.com"
          className="text-[var(--accent)] font-medium underline underline-offset-2 hover:brightness-110"
        >
          {part}
        </a>
      );
    }

    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function CodeBlock({ language, code }: { language: string; code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code.trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <div className="my-2.5 overflow-hidden rounded-[var(--radius-control)] border border-[var(--line-soft)] bg-[var(--bg-surface-1)]">
      <div className="flex items-center justify-between border-b border-[var(--line-hair)] bg-[var(--bg-surface-3)] px-3 py-1.5 text-[11px] font-mono text-[var(--text-secondary)]">
        <span>{language || 'code'}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 text-[11px] hover:text-[var(--accent)] cursor-pointer transition-colors"
        >
          {copied ? <Check size={12} className="text-[var(--status-live)]" /> : <Copy size={12} />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre className="p-3 overflow-x-auto text-[11px] font-mono leading-relaxed text-[var(--text-primary)]">
        <code>{code.trim()}</code>
      </pre>
    </div>
  );
}

export default function MarkdownMessage({ content }: { content: string }) {
  // Split fenced code blocks first
  const segments = content.split(/(```[\s\S]*?```)/g);

  return (
    <div className="space-y-2 text-[13px] leading-relaxed text-[var(--text-primary)]">
      {segments.map((segment, segIdx) => {
        if (segment.startsWith('```') && segment.endsWith('```')) {
          const firstNewline = segment.indexOf('\n');
          const lang = firstNewline !== -1 ? segment.slice(3, firstNewline).trim() : '';
          const code = firstNewline !== -1 ? segment.slice(firstNewline + 1, -3) : segment.slice(3, -3);
          return <CodeBlock key={segIdx} language={lang} code={code} />;
        }

        const lines = segment.split('\n');
        const elements: React.ReactNode[] = [];
        let listItems: { ordered: boolean; text: string }[] = [];

        const flushList = (keyPrefix: string) => {
          if (listItems.length === 0) return;
          const isOrdered = listItems[0].ordered;
          const Tag = isOrdered ? 'ol' : 'ul';
          elements.push(
            <Tag
              key={`${keyPrefix}-list-${elements.length}`}
              className={`space-y-1.5 pl-4 ${isOrdered ? 'list-decimal' : 'list-disc'} marker:text-[var(--accent)]`}
            >
              {listItems.map((item, i) => (
                <li key={i} className="text-[var(--text-secondary)]">
                  {renderInline(item.text)}
                </li>
              ))}
            </Tag>
          );
          listItems = [];
        };

        lines.forEach((rawLine, lineIdx) => {
          const line = rawLine.trim();
          if (!line) {
            flushList(`${segIdx}-${lineIdx}`);
            return;
          }

          // Headings ### or ##
          const headingMatch = line.match(/^#{2,4}\s+(.+)$/);
          if (headingMatch) {
            flushList(`${segIdx}-${lineIdx}`);
            elements.push(
              <h4
                key={`${segIdx}-h-${lineIdx}`}
                className="pt-1 font-sans text-[13px] font-bold text-[var(--text-primary)] tracking-tight"
              >
                {renderInline(headingMatch[1])}
              </h4>
            );
            return;
          }

          // Unordered list (- or *)
          const ulMatch = line.match(/^[-*]\s+(.+)$/);
          if (ulMatch) {
            if (listItems.length > 0 && listItems[0].ordered) {
              flushList(`${segIdx}-${lineIdx}`);
            }
            listItems.push({ ordered: false, text: ulMatch[1] });
            return;
          }

          // Ordered list (1. 2. ...)
          const olMatch = line.match(/^\d+\.\s+(.+)$/);
          if (olMatch) {
            if (listItems.length > 0 && !listItems[0].ordered) {
              flushList(`${segIdx}-${lineIdx}`);
            }
            listItems.push({ ordered: true, text: olMatch[1] });
            return;
          }

          flushList(`${segIdx}-${lineIdx}`);
          elements.push(
            <p key={`${segIdx}-p-${lineIdx}`} className="text-[var(--text-primary)]">
              {renderInline(line)}
            </p>
          );
        });

        flushList(`${segIdx}-end`);
        return <React.Fragment key={segIdx}>{elements}</React.Fragment>;
      })}
    </div>
  );
}
