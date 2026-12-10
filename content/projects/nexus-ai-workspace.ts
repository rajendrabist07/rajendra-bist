import { CaseFileProject } from './types';

const NEXUS_SHA = '50d234baed04487357dac1b843e36da35ab62f7f';

export const NEXUS_PROJECT: CaseFileProject = {
  slug: 'nexus-ai-workspace',
  title: 'Nexus AI Workspace',
  status: 'Live',
  timeframe: 'Jul 2026 – Dec 2026',
  isLead: true,
  headline:
    'Enterprise Multimodal AI Workspace & Context Governance Engine with deterministic ingestion, stateful persistence, and 1-click sandbox access.',
  summary:
    'A unified, multi-tenant AI operating workspace that replaces tool fatigue with deterministic multimodal context ingestion, intent-based conditional artifact generation, stateful thread persistence, and enterprise resource governance—including 1-Click Sandbox Evaluator Access.',
  problem:
    'Generic AI chat wrappers suffer from tool fatigue, blocking document uploads, unstructured output clutter, and zero multi-tenant resource governance. Teams need a unified workspace where multimodal ingestion, conditional deliverables, thread lifecycle management, and credit quotas are enforced on the server.',
  proofPoints: {
    problem:
      'Generic AI chat wrappers block the UI on multi-page PDFs, lack tenant isolation, and fail silently when external LLM providers throttle.',
    resilience:
      'Non-blocking chunked ingestion, Supabase RLS + Better Auth guards, atomic Prisma credit metering, and deterministic fallback streams.',
    outcome:
      'Live multi-tenant workspace with 1-Click Sandbox Evaluator Access, conditional artifact exports, and automated Playwright E2E CI.',
  },
  constraints: [
    'PDF and document ingestion must run asynchronously with chunked pre-processing so multi-page technical specs and resumes never block the UI.',
    'AI credit telemetry, model-aware token routing (Gemini 2.5 Flash, Nexus Reasoner, GPT-4o Mini), and Sandbox Evaluator Pass replenishment must enforce deterministic quotas.',
    'Every workspace query, thread lifecycle action, and artifact export must be isolated by Supabase Row-Level Security (RLS) and Better Auth sessions.',
  ],
  knownLimitations: [
    'Copilot grounding resolves explicit @doc and @task mentions and ingested chunks directly in PostgreSQL rather than using external vector databases.',
    'Deterministic fallback heuristics power 1-Click Sandbox Evaluator Access when live provider keys are unset or rate-limited.',
  ],
  whatNext: [
    'Expand multimodal ingestion pipelines with pgvector hybrid retrieval across workspace knowledge bases.',
    'Execute multi-step Workflow Studio chains sequentially with per-step outputs and retry handling.',
    'Wire Stripe webhook signature verification for live enterprise subscription tier upgrades.',
  ],
  builtBullets: [
    'Universal Context & Multimodal Ingestion + Intent-Based Artifacts: Non-blocking PDF/document parsing with chunked pre-processing and semantic indexing, plus dynamic export deliverables (PDF, Markdown, Raw, Save to Docs) rendered only when analytically warranted.',
    'Enterprise Resource Governance & Sandbox Metering: Real-time AI credit telemetry, deterministic quota enforcement, automated Sandbox Evaluator Pass replenishment, model-aware routing (Gemini 2.5 Flash, Nexus Reasoner, GPT-4o Mini), and 1-Click Sandbox Evaluator Access.',
    'Stateful Persistence & Multi-Tenant Security: Server-backed thread lifecycle (create, rename, archive, purge) with optimistic UI hydration, Supabase Row-Level Security (RLS), Better Auth sessions, and GitHub Actions CI with Playwright E2E verification.',
  ],
  decision: {
    title: 'Intent-Based Artifacts & Model-Aware Sandbox Governance',
    description:
      'Paired asynchronous multimodal ingestion with intent classification that renders export deliverables (PDF, Markdown, Raw, Save to Docs) only when analytically warranted, backed by model-aware token routing (Gemini 2.5 Flash, Nexus Reasoner, GPT-4o Mini), Sandbox Evaluator Pass replenishment, and atomic Prisma credit transactions.',
    tradeoff:
      'Keeps conversational workflows clean and prevents runaway API spend with deterministic quotas, while deterministic fallback heuristics keep 1-Click Sandbox Evaluator Access working reliably without external provider keys.',
  },
  frontendNote: {
    summary:
      '1-Click Sandbox Evaluator Access, optimistic thread lifecycle UI (create, rename, archive, purge), non-blocking PDF ingestion, and conditional artifact export (PDF, Markdown, Raw, Save to Docs).',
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
  stack: [
    'Next.js',
    'TypeScript',
    'Supabase (PostgreSQL & RLS)',
    'Better Auth',
    'Gemini / Multi-LLM Routing',
    'Tailwind CSS',
    'Playwright E2E',
    'GitHub Actions CI/CD',
  ],
  screenshot: {
    desktopWebp: '/images/projects/nexus-ai-workspace/desktop.webp',
    desktopAvif: '/images/projects/nexus-ai-workspace/desktop.avif',
    mobileWebp: '/images/projects/nexus-ai-workspace/mobile.webp',
    mobileAvif: '/images/projects/nexus-ai-workspace/mobile.avif',
    alt: 'Nexus AI Workspace enterprise multimodal AI workspace in light mode',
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
