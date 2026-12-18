'use client';

import React, { useState, useRef } from 'react';
import Container from '@/components/ui/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import {
  SiTypescript,
  SiNodedotjs,
  SiPostgresql,
  SiNextdotjs,
  SiExpress,
  SiPrisma,
  SiReact,
  SiZod,
  SiTailwindcss,
  SiRedis,
  SiSupabase,
  SiGit,
  SiGithubactions,
  SiVitest,
  SiTurborepo,
  SiMongodb,
  SiFramer,
  type IconProps,
} from '@/components/icons/TechIcons';

type Tier = 'Core' | 'Working' | 'Basics' | 'Exploring';
type Category = 'all' | 'backend' | 'frontend' | 'databases' | 'devops' | 'basics_exploring';

interface StackItem {
  name: string;
  category: 'backend' | 'frontend' | 'databases' | 'devops';
  tier: Tier;
  icon?: React.FC<IconProps>;
  monogram?: string;
  context: string;
  proofUrl?: string;
}

const STACK_DATA: StackItem[] = [
  // Core (strictly 8, all verified in shipped projects)
  {
    name: 'TypeScript',
    category: 'backend',
    tier: 'Core',
    icon: SiTypescript,
    context: 'Strict typing across Nexus, DevGuard AI & Sovereign',
    proofUrl: 'https://raw.githubusercontent.com/rajendrabist07/sovereign/d3d7231c1494a1e7aec12c86004c0c189324a4f6/package.json',
  },
  {
    name: 'Node.js',
    category: 'backend',
    tier: 'Core',
    icon: SiNodedotjs,
    context: 'Server runtime across portfolio APIs and webhook services',
    proofUrl: 'https://raw.githubusercontent.com/rajendrabist07/dev-guard-ai/7bd7b2333d3ef942fc2f3056d2e3eded322df44b/package.json',
  },
  {
    name: 'PostgreSQL',
    category: 'databases',
    tier: 'Core',
    icon: SiPostgresql,
    context: 'Primary relational store in Nexus & RLS policies in Sovereign',
    proofUrl: 'https://raw.githubusercontent.com/rajendrabist07/sovereign/d3d7231c1494a1e7aec12c86004c0c189324a4f6/packages/db/prisma/migrations/20261002111243_enable_rls/migration.sql',
  },
  {
    name: 'Next.js',
    category: 'frontend',
    tier: 'Core',
    icon: SiNextdotjs,
    context: 'App Router, Server Actions & API routes across projects',
    proofUrl: 'https://raw.githubusercontent.com/rajendrabist07/nexus-ai-workspace/50d234baed04487357dac1b843e36da35ab62f7f/package.json',
  },
  {
    name: 'React',
    category: 'frontend',
    tier: 'Core',
    icon: SiReact,
    context: 'UI component architecture and hooks state management',
    proofUrl: 'https://raw.githubusercontent.com/rajendrabist07/nexus-ai-workspace/50d234baed04487357dac1b843e36da35ab62f7f/package.json',
  },
  {
    name: 'Prisma ORM',
    category: 'databases',
    tier: 'Core',
    icon: SiPrisma,
    context: 'Schema modeling and transactions in Nexus & Sovereign',
    proofUrl: 'https://raw.githubusercontent.com/rajendrabist07/nexus-ai-workspace/50d234baed04487357dac1b843e36da35ab62f7f/package.json',
  },
  {
    name: 'Zod',
    category: 'backend',
    tier: 'Core',
    icon: SiZod,
    context: 'Runtime boundary validation on API inputs and AI outputs',
    proofUrl: 'https://raw.githubusercontent.com/rajendrabist07/dev-guard-ai/7bd7b2333d3ef942fc2f3056d2e3eded322df44b/lib/validation/schemas.ts',
  },
  {
    name: 'Better Auth',
    category: 'backend',
    tier: 'Core',
    monogram: 'BA',
    context: 'Cookie sessions and workspace onboarding in Nexus AI Workspace',
    proofUrl: 'https://raw.githubusercontent.com/rajendrabist07/nexus-ai-workspace/50d234baed04487357dac1b843e36da35ab62f7f/lib/auth/auth.ts',
  },

  // Working (verified in shipped projects and this portfolio)
  {
    name: 'Tailwind CSS',
    category: 'frontend',
    tier: 'Working',
    icon: SiTailwindcss,
    context: 'Design token based layout & responsive utility architecture',
    proofUrl: 'https://raw.githubusercontent.com/rajendrabist07/nexus-ai-workspace/50d234baed04487357dac1b843e36da35ab62f7f/package.json',
  },
  {
    name: 'Inngest',
    category: 'backend',
    tier: 'Working',
    monogram: 'IN',
    context: 'Durable workflow execution and approval loops in Sovereign',
    proofUrl: 'https://raw.githubusercontent.com/rajendrabist07/sovereign/d3d7231c1494a1e7aec12c86004c0c189324a4f6/apps/web/package.json',
  },
  {
    name: 'Upstash Redis',
    category: 'databases',
    tier: 'Working',
    icon: SiRedis,
    context: 'Token-bucket rate limiting in DevGuard AI & portfolio',
    proofUrl: 'https://raw.githubusercontent.com/rajendrabist07/dev-guard-ai/7bd7b2333d3ef942fc2f3056d2e3eded322df44b/package.json',
  },
  {
    name: 'Supabase',
    category: 'databases',
    tier: 'Working',
    icon: SiSupabase,
    context: 'Managed PostgreSQL instance in DevGuard AI',
    proofUrl: 'https://raw.githubusercontent.com/rajendrabist07/dev-guard-ai/7bd7b2333d3ef942fc2f3056d2e3eded322df44b/package.json',
  },
  {
    name: 'Vitest',
    category: 'devops',
    tier: 'Working',
    icon: SiVitest,
    context: 'Unit and integration test suites in DevGuard AI & portfolio',
    proofUrl: 'https://raw.githubusercontent.com/rajendrabist07/dev-guard-ai/7bd7b2333d3ef942fc2f3056d2e3eded322df44b/package.json',
  },
  {
    name: 'GitHub Actions',
    category: 'devops',
    tier: 'Working',
    icon: SiGithubactions,
    context: 'Automated CI pipelines for linting, tests, and builds',
    proofUrl: 'https://raw.githubusercontent.com/rajendrabist07/rajendra-bist/0c11042e545b68da67aca5ecf0c91a7874d17adb/.github/workflows/ci.yml',
  },
  {
    name: 'Turborepo',
    category: 'devops',
    tier: 'Working',
    icon: SiTurborepo,
    context: 'Monorepo workspace orchestration in Sovereign',
    proofUrl: 'https://raw.githubusercontent.com/rajendrabist07/sovereign/d3d7231c1494a1e7aec12c86004c0c189324a4f6/package.json',
  },
  {
    name: 'Framer Motion',
    category: 'frontend',
    tier: 'Working',
    icon: SiFramer,
    context: 'Reduced-motion aware transitions in this portfolio',
    proofUrl: 'https://raw.githubusercontent.com/rajendrabist07/rajendra-bist/0c11042e545b68da67aca5ecf0c91a7874d17adb/package.json',
  },

  // Basics (coursework or basic usage)
  {
    name: 'Express.js',
    category: 'backend',
    tier: 'Basics',
    icon: SiExpress,
    context: 'REST API coursework (Vcare Technical Institute)',
  },
  {
    name: 'Linux CLI',
    category: 'devops',
    tier: 'Basics',
    icon: SiGit,
    context: 'Bash CI reproduction script (scripts/ci-local.sh)',
    proofUrl: 'https://raw.githubusercontent.com/rajendrabist07/rajendra-bist/0c11042e545b68da67aca5ecf0c91a7874d17adb/scripts/ci-local.sh',
  },
  {
    name: 'MongoDB',
    category: 'databases',
    tier: 'Basics',
    icon: SiMongodb,
    context: 'Contact & chat telemetry logging in this portfolio',
    proofUrl: 'https://raw.githubusercontent.com/rajendrabist07/rajendra-bist/0c11042e545b68da67aca5ecf0c91a7874d17adb/app/api/contact/route.ts',
  },
];

const TABS: { id: Category; label: string }[] = [
  { id: 'all', label: 'All Technologies' },
  { id: 'backend', label: 'Backend & Systems' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'databases', label: 'Databases & Storage' },
  { id: 'devops', label: 'DevOps & Tooling' },
  { id: 'basics_exploring', label: 'Basics & Exploring' },
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState<Category>('all');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const filteredItems =
    activeTab === 'all'
      ? STACK_DATA
      : STACK_DATA.filter((item) =>
          activeTab === 'basics_exploring'
            ? item.tier === 'Basics' || item.tier === 'Exploring'
            : item.category === activeTab
        );

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (index + 1) % TABS.length;
      setActiveTab(TABS[next].id);
      tabRefs.current[next]?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (index - 1 + TABS.length) % TABS.length;
      setActiveTab(TABS[prev].id);
      tabRefs.current[prev]?.focus();
    }
  };

  return (
    <section id="skills" className="relative py-20 md:py-28 border-b border-[var(--border-hairline)]">
      <div id="stack" className="absolute -top-24" />
      <Container>
        <SectionHeader
          title="Stack"
          description="Core and working technologies anchored to shipped project files; basics reflect coursework or utility use."
        />

        {/* Accessible Category Tablist */}
        <div className="mt-12 overflow-x-auto pb-2">
          <div
            role="tablist"
            aria-label="Technology Stack Categories"
            className="flex items-center gap-1.5 p-1 rounded-[var(--radius-card)] bg-[var(--bg-surface-2)] border border-[var(--border-hairline)] w-max max-w-full font-mono text-xs"
          >
            {TABS.map((tab, idx) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${tab.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={`px-3.5 py-1.5 rounded-[var(--radius-control)] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] ${
                    isSelected
                      ? 'bg-[var(--bg-surface-1)] text-[var(--text-primary)] font-semibold shadow-sm border border-[var(--border-hairline)]'
                      : 'text-[var(--text-tertiary)] hover:text-[var(--text-primary)] border border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Stack Grid Panel */}
        <div
          role="tabpanel"
          id={`panel-${activeTab}`}
          aria-labelledby={`tab-${activeTab}`}
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {filteredItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.name}
                tabIndex={0}
                className="group rounded-[var(--radius-card)] border border-[var(--border-hairline)] bg-[var(--bg-surface-1)] p-4 transition-all hover:border-[var(--border-strong)] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                <div className="flex items-center justify-between mb-3">
                  {/* Real SVG brand logo: monochrome until hover/focus */}
                  <div className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-control)] bg-[var(--bg-surface-2)] border border-[var(--border-hairline)] text-[var(--text-secondary)] transition-colors group-hover:text-[var(--accent)] group-focus-within:text-[var(--accent)]">
                    {Icon ? (
                      <Icon size={18} aria-hidden="true" />
                    ) : (
                      /* Monogram fallback when no SVG icon exists (e.g. Inngest) */
                      <span className="font-mono font-bold text-xs text-[var(--text-primary)]" aria-hidden="true">
                        {item.monogram}
                      </span>
                    )}
                  </div>

                  {/* Subtle Tier Label */}
                  <span
                    className={`font-mono text-[10px] px-2 py-0.5 rounded-[var(--radius-pill)] border ${
                      item.tier === 'Core'
                        ? 'border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-dim)] font-semibold'
                        : item.tier === 'Working'
                        ? 'border-[var(--border-hairline)] text-[var(--text-secondary)] bg-[var(--bg-surface-2)]'
                        : item.tier === 'Basics'
                        ? 'border-[var(--border-hairline)] text-[var(--text-tertiary)] bg-[var(--bg-surface-2)]'
                        : 'border-dashed border-[var(--border-hairline)] text-[var(--text-tertiary)] bg-[var(--bg-surface-3)]'
                    }`}
                  >
                    {item.tier}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-[var(--text-primary)] tracking-tight">
                  {item.name}
                </h3>

                {item.context ? (
                  <p className="mt-1 text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                    {item.context}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>

        {/* Trademark & Attribution Disclaimer */}
        <div className="mt-10 pt-4 border-t border-[var(--line-hair)] text-center font-sans text-xs text-[var(--text-tertiary)]">
          Logos are trademarks of their respective owners.
        </div>
      </Container>
    </section>
  );
}
