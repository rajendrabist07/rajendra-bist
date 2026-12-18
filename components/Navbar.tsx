'use client';

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { MouseEvent } from 'react';
import { FACTS } from '@/content/facts';
import { ThemeToggle } from '@/components/primitives/ThemeToggle';
import { Icon } from '@/components/primitives/Icon';

const NAV_ITEMS = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Stack', href: '#skills', id: 'skills' },
  { label: 'Education', href: '#credentials', id: 'credentials' },
  { label: 'Notes', href: '/blog', id: 'blog' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [platformKey, setPlatformKey] = useState<string>('⌘K');
  const [mounted, setMounted] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Track scroll position for header height and glass blur
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Platform-aware keyboard shortcut hint
  useEffect(() => {
    if (typeof navigator !== 'undefined' && !/Mac|iPhone|iPad|iPod/.test(navigator.userAgent)) {
      setPlatformKey('Ctrl+K');
    }
  }, []);

  // Active section tracking in exact document order with passive listeners + rAF throttling
  useEffect(() => {
    const sectionIds = ['home', 'about', 'projects', 'skills', 'credentials', 'contact'];
    let rafId: number | null = null;

    const updateActiveSection = () => {
      rafId = null;
      if (window.scrollY < 100) {
        setActiveSection('home');
        return;
      }

      const triggerY = 160;
      let current = 'home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    const timer = window.setTimeout(scheduleUpdate, 250);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.clearTimeout(timer);
    };
  }, []);

  // Focus trap & body scroll lock for mobile drawer
  useEffect(() => {
    if (!isOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [isOpen]);

  const handleAnchorClick = (href: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (!href.startsWith('#')) return;
    event.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const openCommandPalette = (mode: 'search' | 'ai' = 'search') => {
    window.dispatchEvent(
      new CustomEvent('open-cmdk', { detail: { mode } })
    );
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || isOpen
          ? 'h-[60px] border-b border-[var(--line-hair)] bg-[var(--bg-page)]/90 backdrop-blur-md'
          : 'h-[72px] border-b border-transparent bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-full">
        {/* Brand Monogram */}
        <a
          href="#home"
          onClick={handleAnchorClick('#home')}
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] rounded-[var(--radius-control)] p-1"
        >
          <span className="flex h-[30px] w-[30px] items-center justify-center rounded-[var(--radius-control)] border border-[var(--line-accent)] bg-[var(--accent-dim)] text-xs font-bold text-[var(--accent)] transition-transform group-hover:scale-105">
            RB
          </span>
          <span className="font-sans font-semibold text-sm text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors hidden sm:inline">
            Rajendra Bist
          </span>
        </a>

        {/* Desktop Nav Items with Active State Highlight */}
        <nav
          className="hidden lg:flex items-center gap-1 font-sans font-medium text-xs"
          aria-label="Main Navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              (item.id === 'blog' && false) ||
              activeSection === item.id ||
              (item.id === 'skills' && activeSection === 'skills');

            return (
              <a
                key={item.href}
                href={item.href}
                onClick={handleAnchorClick(item.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-3 py-1.5 font-medium border-b-2 transition-colors duration-[var(--duration-micro)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] rounded-t-[var(--radius-control)] ${
                  isActive
                    ? 'text-[var(--accent)] border-[var(--accent)]'
                    : 'text-[var(--text-secondary)] border-transparent hover:text-[var(--text-primary)] hover:bg-[var(--accent-dim)]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Action Stack: Theme Toggle + ⌘K Trigger + Resume CTA */}
        <div className="flex items-center gap-2.5">
          {/* Theme Switcher Toggle */}
          <ThemeToggle showLabel={false} />

          {/* ⌘K Command Palette Trigger */}
          <button
            type="button"
            onClick={() => openCommandPalette('search')}
            className="flex items-center justify-center gap-2 h-9 min-h-[44px] min-w-[44px] md:min-h-0 md:min-w-0 px-3 font-sans text-sm md:text-xs text-[var(--text-secondary)] bg-[var(--bg-surface-2)] border border-[var(--line-soft)] hover:border-[var(--accent)] hover:text-[var(--text-primary)] rounded-[var(--radius-control)] transition-colors duration-[var(--duration-micro)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            <Icon name="search" size={13} className="text-[var(--accent)]" />
            <span className="hidden md:inline text-xs font-medium">Search</span>
            <span className="md:hidden sr-only">Search</span>
            <kbd aria-hidden="true" className="hidden sm:inline-block px-1.5 py-0.5 rounded-[var(--radius-control)] border border-[var(--line-hair)] bg-[var(--bg-surface-3)] text-xs text-[var(--text-tertiary)] font-mono">
              {platformKey}
            </kbd>
          </button>

          {/* Download Resume Button */}
          <a
            href={FACTS.resume.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-1.5 h-9 px-3 font-sans text-xs font-medium text-[var(--accent-ink)] bg-[var(--accent)] border border-[var(--accent)] hover:brightness-105 active:scale-[0.98] rounded-[var(--radius-control)] transition-all duration-[var(--duration-micro)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            <span>Resume</span>
          </a>

          {/* Mobile Sheet Menu Trigger */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            aria-controls="mobile-nav-menu"
            className="lg:hidden flex h-9 min-h-[44px] min-w-[44px] items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--line-soft)] bg-[var(--bg-surface-2)] rounded-[var(--radius-control)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] cursor-pointer transition-colors"
          >
            <span aria-hidden="true" className="text-base leading-none">{isOpen ? '✕' : '☰'}</span>
          </button>
        </div>
      </div>

      {/* Portal Mobile Navigation Overlay outside header backdrop-filter containing block */}
      {mounted &&
        isOpen &&
        createPortal(
          <div className="lg:hidden fixed inset-0 z-50 flex flex-col">
            <div
              aria-hidden="true"
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/55 backdrop-blur-sm"
            />
            <div
              id="mobile-nav-menu"
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              data-lenis-prevent
              className="relative z-10 mt-[60px] max-h-[calc(100dvh-60px)] overflow-y-auto overscroll-contain border-t border-[var(--line-hair)] border-b border-[var(--line-soft)] bg-[var(--bg-page)]/92 backdrop-blur-xl px-5 py-5 font-sans text-sm space-y-4 shadow-2xl"
            >
              <div className="flex flex-col space-y-1.5">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={handleAnchorClick(item.href)}
                    className="flex min-h-[44px] items-center justify-between px-3.5 py-2.5 rounded-[var(--radius-control)] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--accent-dim)] transition-colors"
                  >
                    <span>{item.label}</span>
                    <span className="text-[var(--accent)]">→</span>
                  </a>
                ))}
              </div>

              <div className="pt-4 border-t border-[var(--line-hair)] flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    openCommandPalette('search');
                  }}
                  className="w-full min-h-[44px] flex items-center justify-center gap-2 py-2.5 bg-[var(--bg-surface-2)] border border-[var(--line-soft)] rounded-[var(--radius-control)] text-xs font-sans font-medium text-[var(--text-primary)] cursor-pointer hover:border-[var(--line-accent)] transition-colors"
                >
                  <Icon name="search" size={14} className="text-[var(--accent)]" />
                  Command Palette ({platformKey})
                </button>

                <a
                  href={FACTS.resume.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="w-full min-h-[44px] flex items-center justify-center gap-2 py-2.5 bg-[var(--accent)] text-[var(--accent-ink)] font-semibold rounded-[var(--radius-control)] text-xs font-sans cursor-pointer hover:brightness-105 active:scale-95 transition-all"
                >
                  Download Resume (PDF)
                </a>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </header>
  );
}
