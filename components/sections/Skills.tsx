'use client';

import React from 'react';
import { Terminal } from 'lucide-react';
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
  SiGithubactions,
  SiVitest,
  SiTurborepo,
  SiMongodb,
  SiFramer,
  type IconProps,
} from '@/components/icons/TechIcons';

type Tier = 'Core' | 'Working' | 'Basics' | 'Exploring';
type GroupKey = 'backend' | 'databases' | 'frontend' | 'devops';

interface StackItem {
  name: string;
  category: GroupKey;
  tier: Tier;
  icon?: React.FC<IconProps> | typeof Terminal;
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
    icon: Terminal,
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

const GROUPS: { id: GroupKey; label: string; subtitle: string }[] = [
  { id: 'backend', label: 'Backend', subtitle: 'APIs, validation, auth & durable workflows' },
  { id: 'databases', label: 'Database', subtitle: 'Relational modeling, RLS, caching & telemetry' },
  { id: 'frontend', label: 'Frontend', subtitle: 'App Router UI, tokens & accessible interactions' },
  { id: 'devops', label: 'Tooling', subtitle: 'Automated tests, CI gates & shell scripts' },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 md:py-28 border-b border-[var(--border-hairline)]">
      <div id="stack" className="absolute -top-24" />
      <Container>
        <SectionHeader
          title="Stack"
          description="Core and working technologies anchored to shipped project files; basics reflect coursework or utility use."
        />

        {/* 4 Grouped Cards: Backend, Database, Frontend, Tooling */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {GROUPS.map((group) => {
            const items = STACK_DATA.filter((item) => item.category === group.id);
            return (
              <div
                key={group.id}
                className="rounded-[var(--radius-card)] border border-[var(--line-soft)] bg-[var(--bg-surface-1)] p-6 shadow-[var(--shadow-hairline)]"
              >
                <div className="pb-4 border-b border-[var(--line-hair)]">
                  <h3 className="text-base font-bold text-[var(--text-primary)] tracking-tight">
                    {group.label}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--text-tertiary)]">
                    {group.subtitle}
                  </p>
                </div>

                <ul className="mt-4 divide-y divide-[var(--line-hair)]">
                  {items.map((item) => {
                    const ItemIcon = item.icon;
                    return (
                      <li key={item.name} className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 min-w-0">
                          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-control)] bg-[var(--bg-surface-2)] border border-[var(--border-hairline)] text-[var(--text-secondary)]">
                            {ItemIcon ? (
                              <ItemIcon size={16} aria-hidden="true" />
                            ) : (
                              <span className="font-mono font-bold text-xs text-[var(--text-primary)]" aria-hidden="true">
                                {item.monogram}
                              </span>
                            )}
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-[var(--text-primary)]">
                              {item.name}
                            </div>
                            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                              {item.context}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`shrink-0 font-mono text-xs px-2 py-0.5 rounded-[var(--radius-control)] border ${
                            item.tier === 'Core'
                              ? 'border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-dim)] font-semibold'
                              : item.tier === 'Working'
                              ? 'border-[var(--border-hairline)] text-[var(--text-secondary)] bg-[var(--bg-surface-2)]'
                              : 'border-[var(--border-hairline)] text-[var(--text-tertiary)] bg-[var(--bg-surface-2)]'
                          }`}
                        >
                          {item.tier}
                        </span>
                      </li>
                    );
                  })}
                </ul>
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
