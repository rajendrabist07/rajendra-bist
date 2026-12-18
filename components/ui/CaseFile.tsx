import React from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { ExternalLink, Github, ArrowRight, ShieldCheck, FileCode, CheckCircle2 } from 'lucide-react';
import { CaseFileProject } from '@/content/projects/types';
import { CropMarks } from '@/components/primitives/CropMarks';

const ArchitectureDiagram = dynamic(() => import('./ArchitectureDiagram'), { ssr: true });

export interface CaseFileProps {
  project: CaseFileProject;
}

export default function CaseFile({ project }: CaseFileProps) {
  const isLead = Boolean(project.isLead);

  return (
    <article
      id={`project-${project.slug}`}
      className={`relative rounded-[var(--radius-card)] border bg-[var(--bg-surface-1)] p-6 sm:p-8 lg:p-10 transition-colors duration-[var(--duration-micro)] hover:border-[var(--line-accent)] shadow-[var(--shadow-soft)] ${
        isLead
          ? 'border-[var(--line-accent)]'
          : 'border-[var(--border-strong)]'
      }`}
    >
      {/* Top Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[var(--line-hair)]">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`font-sans text-xs px-2.5 py-1 rounded-[var(--radius-control)] border ${
              project.status === 'Live'
                ? 'border-[var(--status-live)]/30 text-[var(--status-live)] bg-[var(--status-live-dim)] font-semibold'
                : 'border-[var(--line-accent)] text-[var(--accent)] bg-[var(--accent-dim)] font-semibold'
            }`}
          >
            {project.status === 'Live' ? '● Live Service' : '◐ In Development'}
          </span>
          <h3
            className={`font-bold tracking-tight text-[var(--text-primary)] ${
              isLead ? 'text-2xl sm:text-3xl lg:text-4xl' : 'text-xl sm:text-2xl'
            }`}
          >
            {project.title}
          </h3>
          {isLead && (
            <span className="font-sans text-xs text-[var(--accent)] bg-[var(--accent-dim)] px-2.5 py-1 rounded-[var(--radius-control)] border border-[var(--line-accent)]">
              Featured
            </span>
          )}
          {project.timeframe && (
            <span className="font-mono text-xs text-[var(--text-tertiary)] bg-[var(--bg-surface-2)] px-2.5 py-1 rounded-[var(--radius-control)] border border-[var(--line-hair)] whitespace-nowrap">
              {project.timeframe}
            </span>
          )}
        </div>

        {/* Project External Links */}
        <div className="flex items-center gap-3 font-sans text-xs">
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-control)] border border-[var(--line-hair)] bg-[var(--bg-surface-2)] text-[var(--text-primary)] hover:border-[var(--line-accent)] hover:text-[var(--accent)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              aria-label={`Live Site for ${project.title}`}
            >
              <span>Live Site</span>
              <ExternalLink size={13} />
            </a>
          )}
          {project.links.code && (
            <a
              href={project.links.code}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-control)] border border-[var(--line-hair)] bg-[var(--bg-surface-2)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              aria-label={`Code repository for ${project.title}`}
            >
              <Github size={13} />
              <span>Code</span>
            </a>
          )}
          <Link
            href={project.links.caseStudy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-control)] bg-[var(--accent)] text-[var(--accent-ink)] font-semibold hover:brightness-105 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
            aria-label={`Case study: ${project.title}`}
          >
            <span>Case Study</span>
            <span className="sr-only">: {project.title}</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      </div>

      {/* Headline Outcome */}
      <p className="mt-6 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed font-sans max-w-4xl">
        {project.headline}
      </p>

      {/* Problem -> Failure Mode & Resilience -> Verified Outcome */}
      {project.proofPoints && (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="rounded-[var(--radius-card)] border border-[var(--line-hair)] bg-[var(--bg-surface-2)] p-4">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-tertiary)] block mb-1.5">
              01 · Problem
            </span>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed font-sans">
              {project.proofPoints.problem}
            </p>
          </div>
          <div className="rounded-[var(--radius-card)] border border-[var(--line-hair)] bg-[var(--bg-surface-2)] p-4">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)] block mb-1.5">
              02 · Failure Mode &amp; Resilience
            </span>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed font-sans">
              {project.proofPoints.resilience}
            </p>
          </div>
          <div className="rounded-[var(--radius-card)] border border-[var(--line-hair)] bg-[var(--bg-surface-2)] p-4">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--status-live)] block mb-1.5">
              03 · Verified Outcome
            </span>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed font-sans">
              {project.proofPoints.outcome}
            </p>
          </div>
        </div>
      )}

      {/* Grid: What I Built & Key Decision */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: What I Built (3 bullets) */}
        <div className="lg:col-span-7 space-y-4">
          <h4 className="font-sans text-xs text-[var(--accent)] font-semibold">
            What I Built · Core Deliverables
          </h4>
          <ul className="space-y-3 font-sans text-sm text-[var(--text-secondary)] leading-relaxed">
            {project.builtBullets.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[var(--accent)] shrink-0 mt-0.5" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          {/* Frontend UI Note with Repo File Path */}
          {project.frontendNote && (
            <div className="mt-6 rounded-[var(--radius-card)] border border-[var(--line-hair)] bg-[var(--bg-surface-2)] p-4 text-xs font-mono">
              <div className="flex items-center gap-2 text-[var(--text-primary)] font-semibold mb-1">
                <FileCode size={14} className="text-[var(--accent)]" />
                <span>Frontend Implementation:</span>
              </div>
              <p className="text-[var(--text-secondary)] leading-relaxed mb-2 font-sans">
                {project.frontendNote.summary}
              </p>
              <span className="text-[11px] text-[var(--text-tertiary)] bg-[var(--bg-surface-3)] px-2 py-0.5 rounded-[var(--radius-control)] border border-[var(--line-hair)]">
                Source: {project.frontendNote.filePath}
              </span>
            </div>
          )}
        </div>

        {/* Right Column: Key Decision & Tradeoff */}
        <div className="lg:col-span-5 rounded-[var(--radius-card)] border border-[var(--line-hair)] bg-[var(--bg-surface-2)] p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-sans text-[var(--accent)] font-semibold">
            <ShieldCheck size={15} />
            <span>Key Decision & Trade-Off</span>
          </div>

          <h5 className="text-sm font-bold text-[var(--text-primary)] tracking-tight">
            {project.decision.title}
          </h5>

          <p className="text-xs text-[var(--text-secondary)] leading-relaxed font-sans">
            {project.decision.description}
          </p>

          <div className="pt-3 border-t border-[var(--line-hair)] font-sans text-xs text-[var(--text-tertiary)]">
            <span className="text-[var(--text-secondary)] font-semibold">Trade-off: </span>
            {project.decision.tradeoff}
          </div>

          {project.knownLimitations && project.knownLimitations.length > 0 && (
            <div className="pt-3 border-t border-[var(--line-hair)] font-sans text-xs text-[var(--text-tertiary)]">
              <span className="text-[var(--text-secondary)] font-semibold">Known limitations: </span>
              {project.knownLimitations[0]}
            </div>
          )}

          {/* Collapsed-by-default System Design Disclosure (keyboard accessible) */}
          <details className="pt-3 border-t border-[var(--line-hair)] group">
            <summary className="cursor-pointer select-none list-none flex items-center justify-between font-mono text-xs font-semibold text-[var(--accent)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] rounded-[var(--radius-control)] py-1">
              <span>System design</span>
              <span aria-hidden="true" className="text-[var(--text-tertiary)] group-open:rotate-180 transition-transform">▾</span>
            </summary>
            <div className="mt-3 space-y-2.5 text-xs text-[var(--text-secondary)] font-sans leading-relaxed">
              <div>
                <span className="font-semibold text-[var(--text-primary)]">Why this approach: </span>
                {project.decision.description}
              </div>
              <div>
                <span className="font-semibold text-[var(--text-primary)]">Trade-offs: </span>
                {project.decision.tradeoff}
              </div>
              {project.proofPoints && (
                <div>
                  <span className="font-semibold text-[var(--text-primary)]">How failures are handled: </span>
                  {project.proofPoints.resilience}
                </div>
              )}
              {project.knownLimitations && project.knownLimitations.length > 0 && (
                <div>
                  <span className="font-semibold text-[var(--text-primary)]">What is not covered yet: </span>
                  {project.knownLimitations.join(' ')}
                </div>
              )}
            </div>
          </details>
        </div>
      </div>

      {/* Signature Architecture Diagram */}
      <div className="mt-10">
        <ArchitectureDiagram
          architecture={project.architecture}
          projectTitle={project.title}
        />
      </div>

      {/* Real Screenshot in Browser Viewfinder Frame */}
      {project.screenshot && (
        <div className="mt-10">
          <CropMarks size={14}>
            <div className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--border-hairline)] bg-[var(--bg-surface-2)]">
              {/* Browser Mockup Chrome */}
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--bg-surface-3)] px-4 py-2 text-xs font-mono text-[var(--text-tertiary)]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[var(--border-strong)]" />
                  <span className="w-2 h-2 rounded-full bg-[var(--border-strong)]" />
                  <span className="w-2 h-2 rounded-full bg-[var(--border-strong)]" />
                  <span className="ml-2 text-[11px] text-[var(--text-secondary)] hidden sm:inline">
                    {project.links.live}
                  </span>
                </div>
                <span className="text-[10px]">Public Production Capture</span>
              </div>

              {/* Responsive Picture: WebP & AVIF */}
              <picture>
                <source
                  media="(max-width: 640px)"
                  srcSet={project.screenshot.mobileAvif}
                  type="image/avif"
                />
                <source
                  media="(max-width: 640px)"
                  srcSet={project.screenshot.mobileWebp}
                  type="image/webp"
                />
                <source srcSet={project.screenshot.desktopAvif} type="image/avif" />
                <source srcSet={project.screenshot.desktopWebp} type="image/webp" />
                <img
                  src={project.screenshot.desktopWebp}
                  alt={project.screenshot.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-contain object-top"
                />
              </picture>
            </div>
          </CropMarks>
        </div>
      )}

      {/* Measurable Evidence Strip (Auto-fit grid, no orphan cells) */}
      <div className="mt-8 pt-6 border-t border-[var(--line-hair)]">
        <h4 className="font-sans text-xs text-[var(--accent)] font-semibold mb-3">
          Verifiable Repository Evidence
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {project.evidence.map((ev) => (
            <div
              key={ev.label}
              className="rounded-[var(--radius-card)] border border-[var(--line-hair)] bg-[var(--bg-surface-2)] p-3 text-xs font-mono flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] text-[var(--text-tertiary)] block mb-1">
                  {ev.label}
                </span>
                <span className="text-xs font-semibold text-[var(--text-primary)] block leading-snug">
                  {ev.value}
                </span>
              </div>
              <a
                href={ev.source}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 pt-2 border-t border-[var(--line-hair)] text-[10px] text-[var(--accent)] hover:underline inline-flex items-center gap-1 truncate"
              >
                <span>Verify Source</span>
                <ExternalLink size={10} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
