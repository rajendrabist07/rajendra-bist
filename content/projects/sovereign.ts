import { CaseFileProject } from './types';

const SOVEREIGN_SHA = 'd3d7231c1494a1e7aec12c86004c0c189324a4f6';

export const SOVEREIGN_PROJECT: CaseFileProject = {
  slug: 'sovereign',
  title: 'Sovereign',
  status: 'In Development',
  timeframe: 'Oct 2026 – Present',
  isLead: false,
  headline:
    'Multi-tenant B2B workflow platform where organizations run AI workflow agents with fail-closed PostgreSQL RLS isolation.',
  summary:
    'A multi-tenant B2B SaaS platform in a Turborepo monorepo where organizations configure AI workflow agents with PostgreSQL Row-Level Security tenant isolation and Inngest workflow orchestration.',
  problem:
    'Multi-tenant AI agent platforms require strict tenant isolation and durable execution to avoid cross-tenant data exposure and lost execution state during background runs.',
  proofPoints: {
    problem:
      'Application-level WHERE tenant_id filters risk cross-tenant leaks if one query slips, and long-running AI agents lose state on serverless timeouts.',
    resilience:
      'PostgreSQL FORCE ROW LEVEL SECURITY across 9 tables fails closed when app.tenant_id is unset; append-only audit_log + Inngest step.waitForEvent approvals.',
    outcome:
      'Verifiable database-layer tenant isolation and resumable human-in-the-loop workflow orchestration in a Turborepo monorepo (In Development).',
  },
  constraints: [
    'Tenant isolation is enforced at the database layer with PostgreSQL FORCE ROW LEVEL SECURITY on 9 tenant-scoped tables.',
    'Agent workflows must be resumable and support human-in-the-loop approvals before high-risk actions.',
    'LLM tool outputs must be schema-validated before modifying persistent state.',
  ],
  knownLimitations: [
    'Currently in active development; audit_log is append-only for the app_user role rather than database superusers.',
    'Live multi-step agent runs depend on configured Inngest and Groq provider keys.',
  ],
  whatNext: [
    'Fine-grained per-tool execution quotas and rate limiting per tenant tier.',
    'Self-hosted Ollama runner fallback for local model deployments.',
    'Automated end-to-end integration tests across all approval and quota flows.',
  ],
  builtBullets: [
    'PostgreSQL FORCE ROW LEVEL SECURITY across 9 tenant-scoped tables, failing closed when app.tenant_id is unset.',
    'Workflow execution with Inngest step functions and human-in-the-loop approvals that pause runs until authorized in the UI.',
    'Append-only audit_log for the app_user role enforced by database migration revoking UPDATE, DELETE, and TRUNCATE.',
  ],
  decision: {
    title: 'Database-Level Isolation Over Application-Level Filters',
    description:
      'Enforced multi-tenant isolation directly in PostgreSQL via FORCE ROW LEVEL SECURITY and session variables rather than relying solely on WHERE tenant_id clauses in ORM queries.',
    tradeoff:
      'Reduces risk of cross-tenant reads if an application query omits a filter, at the cost of managing database session context on pooled connections.',
  },
  frontendNote: {
    summary:
      'Human-in-the-loop workflow approvals interface with execution inspection, reviewer actions, and run history.',
    filePath: 'apps/web/app/(app)/approvals/page.tsx',
  },
  evidence: [
    {
      label: 'Database Isolation (RLS)',
      value: 'PostgreSQL RLS with fail-closed tenant policies',
      source:
        `https://raw.githubusercontent.com/rajendrabist07/sovereign/${SOVEREIGN_SHA}/packages/db/prisma/migrations/20261002111243_enable_rls/migration.sql`,
      verifiedOn: '2026-12-02',
    },
    {
      label: 'Workflow Approvals UI',
      value: 'Human-in-the-loop review routes & components',
      source:
        `https://raw.githubusercontent.com/rajendrabist07/sovereign/${SOVEREIGN_SHA}/apps/web/app/(app)/approvals/page.tsx`,
      verifiedOn: '2026-12-02',
    },
    {
      label: 'Audit Log Role Restriction',
      value: 'Revoked UPDATE/DELETE on audit_log from app_user',
      source:
        `https://raw.githubusercontent.com/rajendrabist07/sovereign/${SOVEREIGN_SHA}/packages/db/prisma/migrations/20261010104804_audit_log_revoke_update_delete/migration.sql`,
      verifiedOn: '2026-12-02',
    },
    {
      label: 'Monorepo Architecture',
      value: 'Turborepo workspace with web, db, and shared packages',
      source:
        `https://raw.githubusercontent.com/rajendrabist07/sovereign/${SOVEREIGN_SHA}/apps/web/package.json`,
      verifiedOn: '2026-12-02',
    },
  ],
  links: {
    live: 'https://sovereign-saas-platform.vercel.app/',
    code: 'https://github.com/rajendrabist07/sovereign',
    caseStudy: '/projects/sovereign',
  },
  stack: ['Next.js 15', 'React', 'TypeScript', 'PostgreSQL (RLS)', 'Prisma', 'Inngest', 'Turborepo'],
  architecture: {
    title: 'Architecture (simplified)',
    flowDescription:
      'Browser Client → tRPC API → Inngest Execution → Prisma Client → PostgreSQL (Row-Level Security) → Append-Only Audit Log',
    requestPath: [
      'Browser: User triggers workflow execution via tRPC client query.',
      'Next.js 15: Validates organization session context and dispatches to Inngest.',
      'Inngest: Executes durable step function, pausing at human approval step if configured.',
      'Prisma: Connects with tenant session context set in database connection.',
      'PostgreSQL: Enforces fail-closed Row-Level Security policies before reading or writing data.',
      'Audit Log: Migration revokes UPDATE and DELETE; changes written to append-only log.',
    ],
    nodes: [
      { id: 'browser', label: 'Browser Client', sublabel: 'Next.js 15 App Router', type: 'client', tooltip: 'React 19 interface with tRPC query hooks', x: 8, y: 35 },
      { id: 'trpc', label: 'tRPC API Router', sublabel: 'Type-safe endpoints', type: 'service', tooltip: 'App Router API handlers validating input schemas', x: 28, y: 35 },
      { id: 'inngest', label: 'Inngest Workflow', sublabel: 'Durable execution', type: 'queue', tooltip: 'Resumable step functions with human approval gates', x: 50, y: 35 },
      { id: 'prisma', label: 'Prisma Client', sublabel: 'ORM & Session Pool', type: 'service', tooltip: 'Session-aware connection management', x: 72, y: 35 },
      { id: 'postgres', label: 'PostgreSQL RLS', sublabel: 'Tenant isolation', type: 'database', tooltip: 'Enforces fail-closed FORCE ROW LEVEL SECURITY', x: 92, y: 35 },
      { id: 'audit', label: 'Audit Log', sublabel: 'Append-only storage', type: 'database', tooltip: 'UPDATE & DELETE revoked by database migration', x: 92, y: 80 },
    ],
    edges: [
      { from: 'browser', to: 'trpc', label: 'tRPC' },
      { from: 'trpc', to: 'inngest', label: 'Dispatch' },
      { from: 'inngest', to: 'prisma', label: 'Execute' },
      { from: 'prisma', to: 'postgres', label: 'SQL (RLS)' },
      { from: 'postgres', to: 'audit', label: 'Append', dashed: true },
    ],
  },
};
