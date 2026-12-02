import { CaseFileProject } from './types';

const NEXUS_SHA = '50d234baed04487357dac1b843e36da35ab62f7f';

export const NEXUS_PROJECT: CaseFileProject = {
  slug: 'nexus-ai-workspace',
  title: 'Nexus AI Workspace',
  status: 'Live',
  timeframe: 'Jul 2026 – Dec 2026',
  isLead: true,
  headline:
    'Multi-tenant AI workspace with versioned Markdown docs, Kanban task board, context-aware Copilot, and role-based access control.',
  summary:
    'A multi-tenant collaborative workspace built with Next.js App Router, TypeScript, Prisma, PostgreSQL, and Better Auth, combining Smart Docs, Kanban task orchestration, a context-aware Copilot with @doc/@task citations, and credit metering.',
  problem:
    'Team knowledge, tasks, and AI prompts often live in separate tools without shared workspace permissions or usage limits. Centralizing them behind server-side role checks and credit metering keeps AI actions scoped to each organization.',
  constraints: [
    'Every workspace query and mutation must check membership and role permissions (OWNER, ADMIN, MEMBER, VIEWER) on the server.',
    'AI endpoints must stream responses cleanly and fall back to a deterministic local engine when external provider keys are unset.',
    'AI credit usage must be tracked atomically alongside subscription quotas in PostgreSQL.',
  ],
  knownLimitations: [
    'Copilot grounding resolves explicit @doc and @task mentions directly in PostgreSQL rather than using vector embeddings.',
    'Goal-to-task breakdown inserts deterministic subtasks in a transaction; Workflow Studio runs a single compiled prompt rather than a multi-step agent loop.',
  ],
  whatNext: [
    'Add pgvector semantic search over workspace documents for automatic context retrieval beyond explicit @mentions.',
    'Execute multi-step Workflow Studio chains sequentially with per-step outputs and retry handling.',
    'Wire Stripe webhook signature verification for live subscription tier upgrades.',
  ],
  builtBullets: [
    'Multi-tenant workspaces with Better Auth sessions, Prisma ORM on PostgreSQL, and server-side RBAC (OWNER, ADMIN, MEMBER, VIEWER).',
    'Smart Docs (versioned Markdown with AI rewrite, summarize, translate, and task extraction), Kanban task board, and Prompt Workflow Studio.',
    'Context-aware Copilot with @doc/@task workspace citations, OpenAI/Gemini routing with deterministic fallback, and atomic credit metering.',
  ],
  decision: {
    title: 'Deterministic Local Fallback Alongside Live AI Providers',
    description:
      'Built generateAiCompletion to route gpt-* models to OpenAI and gemini-* models to Gemini 2.5 Flash when API keys are set, falling back to a deterministic local engine wrapped in createTextStream when keys are absent or providers fail.',
    tradeoff:
      'Keeps local development, demos, and automated tests working without paid API keys, though fallback outputs are structured heuristics rather than live neural completions.',
  },
  frontendNote: {
    summary:
      'Streaming Copilot chat UI with @doc and @task mention attachment, thread persistence, and Markdown rendering.',
    filePath: 'components/ai/copilot-chat.tsx',
  },
  evidence: [
    {
      label: 'Copilot & @doc/@task Citations',
      value: 'Workspace-scoped mention lookup and streaming route',
      source: `https://raw.githubusercontent.com/rajendrabist07/nexus-ai-workspace/${NEXUS_SHA}/app/api/ai/chat/route.ts`,
      verifiedOn: '2026-12-02',
    },
    {
      label: 'Workspace RBAC Guards',
      value: 'Server-side role checks (OWNER/ADMIN/MEMBER/VIEWER)',
      source: `https://raw.githubusercontent.com/rajendrabist07/nexus-ai-workspace/${NEXUS_SHA}/services/authz.service.ts`,
      verifiedOn: '2026-12-02',
    },
    {
      label: 'Provider Routing & Fallback',
      value: 'OpenAI / Gemini routing + deterministic stream fallback',
      source: `https://raw.githubusercontent.com/rajendrabist07/nexus-ai-workspace/${NEXUS_SHA}/lib/ai/providers.ts`,
      verifiedOn: '2026-12-02',
    },
    {
      label: 'Atomic Credit Metering',
      value: 'Transactional credit deduction and UsageLog audit',
      source: `https://raw.githubusercontent.com/rajendrabist07/nexus-ai-workspace/${NEXUS_SHA}/services/billing.service.ts`,
      verifiedOn: '2026-12-02',
    },
  ],
  links: {
    live: 'https://nexus-ai-workspace-iota.vercel.app/',
    code: 'https://github.com/rajendrabist07/nexus-ai-workspace',
    caseStudy: '/projects/nexus-ai-workspace',
  },
  stack: ['Next.js 16', 'React 19', 'TypeScript', 'Prisma', 'PostgreSQL', 'Better Auth', 'Tailwind CSS v4', 'Zod'],
  screenshot: {
    desktopWebp: '/images/projects/nexus-ai-workspace/desktop.webp',
    desktopAvif: '/images/projects/nexus-ai-workspace/desktop.avif',
    mobileWebp: '/images/projects/nexus-ai-workspace/mobile.webp',
    mobileAvif: '/images/projects/nexus-ai-workspace/mobile.avif',
    alt: 'Nexus AI Workspace multi-tenant docs, tasks, and copilot interface',
  },
  architecture: {
    title: 'Architecture (simplified)',
    flowDescription:
      'Browser Client → Next.js 16 App Router → Better Auth & RBAC Guard → AI Provider Router (OpenAI / Gemini / Deterministic) → Prisma Transaction (PostgreSQL)',
    requestPath: [
      'Browser Client: User opens Smart Docs, Kanban Tasks, Workflows, or Copilot chat.',
      'Next.js 16 App Router: Handles Server Actions and streaming API routes.',
      'Better Auth & RBAC: Validates session cookie and checks workspace membership role.',
      'AI Provider Router: Routes to OpenAI or Gemini when keys exist, or deterministic local engine.',
      'Credit Metering: Atomically increments creditsUsed and writes UsageLog in PostgreSQL.',
      'Prisma & PostgreSQL: Persists workspace documents, tasks, threads, and workflows.',
    ],
    nodes: [
      { id: 'browser', label: 'Browser Client', sublabel: 'Docs & Copilot UI', type: 'client', tooltip: 'React 19 workspace UI with @doc/@task mentions', x: 8, y: 38 },
      { id: 'nextjs', label: 'Next.js 16', sublabel: 'App Router & Actions', type: 'service', tooltip: 'Server Components, Server Actions, and API routes', x: 28, y: 38 },
      { id: 'authz', label: 'Better Auth + RBAC', sublabel: '4-Role Guard', type: 'auth', tooltip: 'Cookie sessions and OWNER/ADMIN/MEMBER/VIEWER checks', x: 49, y: 38 },
      { id: 'ai', label: 'AI Router', sublabel: 'OpenAI / Gemini / Local', type: 'ai', tooltip: 'Routes live models or deterministic fallback stream', x: 71, y: 38 },
      { id: 'postgres', label: 'Prisma + Postgres', sublabel: 'Data & Credits', type: 'database', tooltip: 'Stores docs, tasks, threads, and UsageLog transactions', x: 92, y: 38 },
    ],
    edges: [
      { from: 'browser', to: 'nextjs', label: 'HTTPS' },
      { from: 'nextjs', to: 'authz', label: 'Verify' },
      { from: 'authz', to: 'ai', label: 'Prompt' },
      { from: 'ai', to: 'postgres', label: 'Meter' },
    ],
  },
};
