'use client';

import React, { useEffect, useState } from 'react';
import { PORTFOLIO_CONFIG } from '@/src/config/portfolio';

const PHRASES = [
  PORTFOLIO_CONFIG.roleLabel,
  'Node.js · TypeScript · PostgreSQL',
  'Apps from schema to deployment',
];

/**
 * TypedRole: Typed role line with zero layout shift and SSR-safe initial paint.
 * Renders PORTFOLIO_CONFIG.roleLabel on SSR/first paint (no blank or "F" flash),
 * runs one smooth typing cycle across PHRASES, then settles on PORTFOLIO_CONFIG.roleLabel.
 * Respects prefers-reduced-motion.
 */
export default function TypedRole() {
  const [displayText, setDisplayText] = useState<string>(PHRASES[0]);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) {
      setIsDone(true);
      return;
    }

    let isMounted = true;
    let phraseIdx = 0;
    let charIdx = PHRASES[0].length;
    let isDeleting = true;
    let cycleCount = 0;

    const typeSpeed = 48;
    const eraseSpeed = 24;
    const holdTime = 1400;

    let timeoutId: ReturnType<typeof setTimeout>;

    function step() {
      if (!isMounted) return;
      const currentPhrase = PHRASES[phraseIdx];

      if (!isDeleting) {
        charIdx++;
        setDisplayText(currentPhrase.slice(0, charIdx));

        if (charIdx === currentPhrase.length) {
          if (cycleCount === 1 && phraseIdx === 0) {
            setIsDone(true);
            return;
          }
          isDeleting = true;
          timeoutId = setTimeout(step, holdTime);
          return;
        }

        timeoutId = setTimeout(step, typeSpeed);
      } else {
        charIdx--;
        setDisplayText(currentPhrase.slice(0, charIdx));

        if (charIdx === 0) {
          isDeleting = false;
          phraseIdx = (phraseIdx + 1) % PHRASES.length;
          if (phraseIdx === 0) {
            cycleCount++;
          }
          timeoutId = setTimeout(step, 180);
          return;
        }

        timeoutId = setTimeout(step, eraseSpeed);
      }
    }

    // Hold the initial SSR role label briefly before starting the typing cycle
    timeoutId = setTimeout(step, holdTime);

    return () => {
      isMounted = false;
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div
      className="min-h-[2rem] flex items-center font-mono text-base sm:text-lg text-[var(--accent)] font-medium"
    >
      <span className="sr-only">{PHRASES.join(', ')}</span>
      <span aria-hidden="true" className="inline-block tracking-tight">
        {displayText}
      </span>
      <span
        aria-hidden="true"
        className={`ml-1 inline-block w-2 h-5 bg-[var(--accent)] ${
          isDone ? 'opacity-80' : 'animate-pulse'
        }`}
        style={{ verticalAlign: 'middle' }}
      />
    </div>
  );
}
