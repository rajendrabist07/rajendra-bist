// ---------------------------------------------------------------------------
// TypeScript Type Interfaces
// ---------------------------------------------------------------------------

export interface Availability {
  status: string;
  noticePeriodDays: number;
  formatted: string;
}

export interface Personal {
  name: string;
  role: string;
  tagline: string;
  location: string;
  phone: string;
  email: string;
  github: string;
  linkedin: string;
  website: string;
  resumeUrl: string;
  workAuthorization: string;
  availability: Availability;
  noticePeriod: string;
  languages: string[];
}

export interface EducationItem {
  school: string;
  degree: string;
  timeframe: string;
  location: string;
  description: string;
}

export interface Credential {
  institution: string;
  title: string;
  credentialType: string;
  timeframe: string;
  status: 'Completed' | 'Ongoing';
  description: string;
  topics: string[];
  verifyUrl?: string;
  draft?: boolean;
}

export interface TimelineEvent {
  lane: 'Building' | 'Learning';
  role: string;
  organization: string;
  timeframe: string;
  start: string;
  end: string;
  label: string;
  description: string;
  achievements: string[];
  stack: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  timeframe: string;
  location: string;
  description: string;
  achievements: string[];
  stack: string[];
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Evidence {
  label: string;
  value: string;
  source: string;
  verifiedOn?: string;
  draft?: boolean;
}

export interface Project {
  slug: string;
  title: string;
  status: 'Live' | 'In Development' | 'Archived';
  timeframe: string;
  description: string;
  stack: string[];
  imageUrl: string;
  liveUrl: string;
  githubUrl: string;
  frontendImplementation: string;
  evidence: Evidence[];
  draft?: boolean;
}

export interface SiteConfig {
  SITE_URL: string;
  SITE_NAME: string;
  SITE_TITLE: string;
  SITE_DESCRIPTION: string;
}

// ---------------------------------------------------------------------------
// PERSONAL
// ---------------------------------------------------------------------------

export const PERSONAL: Personal = {
  name: 'Rajendra Bist',
  role: 'Full-Stack Developer & Backend Engineer',
  tagline:
    'Backend-focused full-stack developer (Node.js, TypeScript, PostgreSQL) who designs and ships complete applications end to end: schema design, REST APIs, authentication, tenant isolation, and deployment.',
  location: 'New Delhi, India',
  phone: '+91 8700918036',
  email: 'rajendrabist396@gmail.com',
  github: 'https://github.com/rajendrabist07',
  linkedin: 'https://www.linkedin.com/in/rajendra-bist-169926370',
  website: 'https://www.bistrajendra.com.np',
  resumeUrl: '/resume/Rajendra_Bist_Full_Stack_Developer.pdf',
  workAuthorization:
    'Nepali national; eligible to work in India without sponsorship under the 1950 Indo-Nepal Treaty.',
  availability: {
    status: 'Open to work · Available immediately',
    noticePeriodDays: 0,
    formatted: 'Open to work · Available immediately · Delhi NCR / remote',
  },
  noticePeriod: 'Available immediately',
  languages: ['English', 'Hindi (Proficient)', 'Nepali (Native)'],
}

// ---------------------------------------------------------------------------
// EDUCATION
// ---------------------------------------------------------------------------

export const EDUCATION: EducationItem[] = [
  {
    school: 'Vcare Technical Institute',
    degree: 'Diploma in IT (Full-Stack Web Development)',
    timeframe: '2025 – 2026',
    location: 'India',
    description: 'Node.js, Express.js, React, MongoDB, REST APIs',
  },
  {
    school: 'Kailali Multiple Campus',
    degree: 'Higher Secondary (+2 Science, Class XII equivalent)',
    timeframe: '2022',
    location: 'Nepal',
    description: 'Physics, Chemistry, and Mathematics',
  },
]

// ---------------------------------------------------------------------------
// CREDENTIALS — only real credentials with verifyUrl and draft flag
// ---------------------------------------------------------------------------

export const CREDENTIALS: Credential[] = [
  {
    institution: 'Vcare Technical Institute',
    title: 'Full-Stack Web Development',
    credentialType: 'Professional Engineering Training',
    timeframe: '2025 – 2026',
    status: 'Completed',
    verifyUrl: 'https://drive.google.com/file/d/1nRuMQefR-kxjTr32fHj0uK2v78Hy8FE1/view',
    draft: false,
    description:
      'Practical engineering diploma covering Node.js, Express.js, React, MongoDB, REST APIs, database modeling, and deployment workflows in India.',
    topics: ['Node.js', 'Express.js', 'React', 'MongoDB', 'REST APIs', 'PostgreSQL'],
  },
  {
    institution: 'Kailali Multiple Campus',
    title: 'Higher Secondary (+2 Science)',
    credentialType: 'Class XII Science',
    timeframe: '2022',
    status: 'Completed',
    draft: false,
    description:
      '+2 Science stream (physics, chemistry, and mathematics).',
    topics: ['Science Stream'],
  },
]

// ---------------------------------------------------------------------------
// TIMELINE EVENTS — Dual-Lane: Building vs Learning
// ---------------------------------------------------------------------------

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    lane: 'Building',
    role: 'Full-Stack Developer (Self-Employed)',
    organization: 'Independent Projects',
    timeframe: 'Feb 2025 – Present',
    start: '2025-02',
    end: 'Present',
    label: 'Engineering & Deployment',
    description:
      'Design, build, and deploy full-stack applications end to end with Next.js, TypeScript, and PostgreSQL, owning schema design, APIs, authentication, and deployment.',
    achievements: [
      'Built and deployed Nexus AI Workspace (Jul 2026 – Dec 2026): multi-tenant workspace with Smart Docs, Kanban task board, @doc/@task Copilot, Better Auth, Prisma, and credit metering.',
      'Shipped DevGuard AI (Jul 2026 – Aug 2026): GitHub review application with 3-tier model failover (Groq, Gemini, AST rules), CVE scanning, HMAC-verified webhooks, and Redis rate limiting.',
      'Architecting Sovereign (Oct 2026 – Present, in development): multi-tenant B2B SaaS in a Turborepo monorepo with PostgreSQL Row-Level Security tenant isolation, Inngest workflows, and RBAC.',
    ],
    stack: [
      'TypeScript',
      'Next.js 16',
      'React 19',
      'PostgreSQL (RLS)',
      'Prisma',
      'Better Auth',
      'Inngest',
      'Turborepo',
      'Zod',
      'Gemini 2.5',
      'Vitest',
      'GitHub Actions',
    ],
  },
  {
    lane: 'Learning',
    role: 'Full-Stack Web Development Trainee',
    organization: 'Vcare Technical Institute',
    timeframe: '2025 – 2026',
    start: '2025-01',
    end: '2026',
    label: 'Professional Engineering Training',
    description:
      'Completed practical diploma training in full-stack engineering focused on API design, database schema modeling, protected authentication flows, and deployment in India.',
    achievements: [
      'Implemented REST API modules, protected JWT authentication routes, database schemas, and reusable React interface patterns.',
      'Practiced software delivery workflows including Git, environment variables, CI deployment checks, and debugging discipline.',
    ],
    stack: ['Node.js', 'Express.js', 'React', 'MongoDB', 'REST APIs', 'Git'],
  },
]

// ---------------------------------------------------------------------------
// EXPERIENCE (Backward-compatible export for existing components)
// ---------------------------------------------------------------------------

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Full-Stack Developer (Self-Employed)',
    company: 'Independent Projects',
    timeframe: 'Feb 2025 – Present',
    location: 'Remote',
    description:
      'Design, build, and deploy full-stack applications end to end with Next.js, TypeScript, and PostgreSQL (Prisma), owning schema design, APIs, authentication, CI, and deployment.',
    achievements: [
      'Built and deployed Nexus AI Workspace (Jul 2026 – Dec 2026): multi-tenant workspace with Smart Docs, Kanban task board, context-aware @doc/@task Copilot, Better Auth, RBAC (OWNER/ADMIN/MEMBER/VIEWER), and credit metering.',
      'Engineered DevGuard AI (Jul 2026 – Aug 2026): GitHub App with tool-calling loop (AST-based security linting & OSV.dev CVE scanning), 3-path model failover (Groq → Gemini → rule engine), HMAC-verified webhooks, Zod validation, and Redis rate limiting.',
      'Architecting Sovereign (Oct 2026 – Present, in development): multi-tenant B2B SaaS in a Turborepo monorepo with PostgreSQL Row-Level Security tenant isolation, Inngest workflows with human approval steps, and append-only audit_log for app_user.',
    ],
    stack: [
      'TypeScript',
      'Next.js 16',
      'React 19',
      'PostgreSQL (RLS)',
      'Prisma',
      'Better Auth',
      'Inngest',
      'Turborepo',
      'Zod',
      'Gemini 2.5',
      'Vitest',
      'GitHub Actions',
    ],
  },
  {
    role: 'Full-Stack Web Development Trainee',
    company: 'Vcare Technical Institute',
    timeframe: '2025 – 2026',
    location: 'India',
    description:
      'Completed practical diploma training in full-stack engineering focused on API engineering, database schema modeling, protected authentication flows, and deployment patterns in India.',
    achievements: [
      'Implemented REST API modules, protected JWT authentication routes, database schemas, and reusable React interface patterns.',
      'Practiced software delivery workflows including Git, environment variables, CI deployment checks, and debugging discipline.',
    ],
    stack: ['Node.js', 'Express.js', 'React', 'MongoDB', 'REST APIs', 'Git'],
  },
]

// ---------------------------------------------------------------------------
// SKILLS
// ---------------------------------------------------------------------------

export const SKILLS: SkillCategory[] = [
  {
    category: 'Frontend',
    items: [
      'React',
      'Next.js 15 (App Router, ISR)',
      'TypeScript',
      'JavaScript (ES6+)',
      'Tailwind CSS',
      'Framer Motion',
      'HTML5',
      'CSS3',
    ],
  },
  {
    category: 'Backend',
    items: [
      'Node.js',
      'Next.js App Router',
      'REST APIs',
      'tRPC',
      'Better Auth',
      'RBAC',
      'Zod Validation',
      'Prisma ORM',
      'Inngest',
    ],
  },
  {
    category: 'Database',
    items: [
      'PostgreSQL (RLS, pgvector)',
      'MongoDB (basic)',
      'Redis (Upstash)',
      'Supabase',
      'Mongoose',
    ],
  },
  {
    category: 'Tools & DevOps',
    items: [
      'Git',
      'GitHub Actions (CI/CD)',
      'Vitest',
      'Turborepo',
      'Vercel',
      'Render',
      'Docker (basic)',
      'Linux CLI',
    ],
  },
  {
    category: 'AI & APIs',
    items: [
      'Gemini API',
      'Groq API',
      'Tool-Calling Agents',
      'Structured JSON Output',
      'Multi-Provider Fallback',
      'RAG Pipelines',
    ],
  },
]

// ---------------------------------------------------------------------------
// PROJECTS — 3 canonical projects with real package.json stacks & evidence
// ---------------------------------------------------------------------------

const NEXUS_SHA = '50d234baed04487357dac1b843e36da35ab62f7f';
const DEVGUARD_SHA = '7bd7b2333d3ef942fc2f3056d2e3eded322df44b';
const SOVEREIGN_SHA = 'd3d7231c1494a1e7aec12c86004c0c189324a4f6';

export const PROJECTS: Project[] = [
  {
    slug: 'nexus-ai-workspace',
    title: 'Nexus AI Workspace',
    status: 'Live',
    timeframe: 'Jul 2026 – Dec 2026',
    description:
      'Enterprise Multimodal AI Workspace & Context Governance Engine with non-blocking ingestion, conditional artifacts, RLS, and 1-Click Sandbox Access.',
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
    imageUrl: '/images/projects/nexus-ai-workspace/desktop.webp',
    liveUrl: 'https://nexus-ai-workspace-iota.vercel.app/',
    githubUrl: 'https://github.com/rajendrabist07/nexus-ai-workspace',
    frontendImplementation:
      'Built 1-Click Sandbox Evaluator Access, optimistic thread lifecycle UI (create, rename, archive, purge), non-blocking PDF ingestion, and conditional artifact export (PDF, Markdown, Raw, Save to Docs).',
    evidence: [
      {
        label: 'Copilot & @doc/@task Citations',
        value: 'Workspace-scoped mention lookup and streaming route',
        source: `https://raw.githubusercontent.com/rajendrabist07/nexus-ai-workspace/${NEXUS_SHA}/app/api/ai/chat/route.ts`,
        verifiedOn: '2026-12-02',
        draft: false,
      },
      {
        label: 'Workspace RBAC Guards',
        value: 'Server-side role checks (OWNER/ADMIN/MEMBER/VIEWER)',
        source: `https://raw.githubusercontent.com/rajendrabist07/nexus-ai-workspace/${NEXUS_SHA}/services/authz.service.ts`,
        verifiedOn: '2026-12-02',
        draft: false,
      },
      {
        label: 'Provider Routing & Fallback',
        value: 'OpenAI / Gemini routing + deterministic stream fallback',
        source: `https://raw.githubusercontent.com/rajendrabist07/nexus-ai-workspace/${NEXUS_SHA}/lib/ai/providers.ts`,
        verifiedOn: '2026-12-02',
        draft: false,
      },
      {
        label: 'Atomic Credit Metering',
        value: 'Transactional credit deduction and UsageLog audit',
        source: `https://raw.githubusercontent.com/rajendrabist07/nexus-ai-workspace/${NEXUS_SHA}/services/billing.service.ts`,
        verifiedOn: '2026-12-02',
        draft: false,
      },
    ],
    draft: false,
  },
  {
    slug: 'devguard-ai',
    title: 'DevGuard AI',
    status: 'Live',
    timeframe: 'Jul 2026 – Aug 2026',
    description:
      'Autonomous GitHub Security & Code Review Agent powered by a 4-stage AST/CVE pipeline, zero-trust nonces, multi-LLM failover, and live sandbox.',
    stack: [
      'Next.js',
      'TypeScript',
      'Supabase',
      'GitHub Apps API',
      'AST Static Analysis',
      'OSV.dev',
      'Groq',
      'Gemini AI',
    ],
    imageUrl: '/images/devguard-ai-card.svg',
    liveUrl: 'https://dev-guard-ai.vercel.app/',
    githubUrl: 'https://github.com/rajendrabist07/dev-guard-ai',
    frontendImplementation:
      'Built the interactive "Try DevGuard Live" playground for testing vulnerable samples or custom snippets alongside traceable agent telemetry and PR review evidence.',
    evidence: [
      {
        label: 'Model Failover Router',
        value: '3-tier router (Groq -> Gemini -> AST rules)',
        source: `https://raw.githubusercontent.com/rajendrabist07/dev-guard-ai/${DEVGUARD_SHA}/lib/agent/router.ts`,
        verifiedOn: '2026-12-02',
        draft: false,
      },
      {
        label: 'Runtime Schema Validation',
        value: 'Zod schemas for webhook payloads and findings',
        source: `https://raw.githubusercontent.com/rajendrabist07/dev-guard-ai/${DEVGUARD_SHA}/lib/validation/schemas.ts`,
        verifiedOn: '2026-12-02',
        draft: false,
      },
      {
        label: 'Automated Eval Runner',
        value: 'Offline evaluation benchmark suite',
        source: `https://raw.githubusercontent.com/rajendrabist07/dev-guard-ai/${DEVGUARD_SHA}/evals/run-eval.ts`,
        verifiedOn: '2026-12-02',
        draft: false,
      },
      {
        label: 'Webhook Signature Auth',
        value: 'HMAC verification suite with replay defense',
        source: `https://raw.githubusercontent.com/rajendrabist07/dev-guard-ai/${DEVGUARD_SHA}/__tests__/github/webhook-verify.test.ts`,
        verifiedOn: '2026-12-02',
        draft: false,
      },
    ],
    draft: false,
  },
  {
    slug: 'sovereign',
    title: 'Sovereign',
    status: 'In Development',
    timeframe: 'Oct 2026 – Present',
    description:
      'Multi-tenant B2B SaaS platform for AI workflow agents, isolating tenant data with PostgreSQL Row-Level Security (RLS) and executing durable workflows via Inngest.',
    stack: [
      'TypeScript',
      'Turborepo',
      'PostgreSQL (RLS)',
      'Inngest',
      'Zod',
      'Node.js',
      'Next.js 16',
      'React 19',
      'tRPC',
      'Prisma',
    ],
    imageUrl: '/images/sovereign-card.svg',
    liveUrl: 'https://sovereign-saas-platform.vercel.app/',
    githubUrl: 'https://github.com/rajendrabist07/sovereign',
    frontendImplementation:
      'Built organizational workspace with tRPC client queries, workflow run list views, approval dialogs, and tenant-scoped dashboard components.',
    evidence: [
      {
        label: 'Database Isolation (RLS)',
        value: 'PostgreSQL RLS with fail-closed tenant policies',
        source: `https://raw.githubusercontent.com/rajendrabist07/sovereign/${SOVEREIGN_SHA}/packages/db/prisma/migrations/20261002111243_enable_rls/migration.sql`,
        verifiedOn: '2026-12-02',
        draft: false,
      },
      {
        label: 'Durable Workflows',
        value: 'Inngest step orchestrator',
        source: `https://raw.githubusercontent.com/rajendrabist07/sovereign/${SOVEREIGN_SHA}/apps/web/package.json`,
        verifiedOn: '2026-12-02',
        draft: false,
      },
      {
        label: 'Monorepo Stack',
        value: 'Turborepo with Next.js 16 & React 19',
        source: `https://raw.githubusercontent.com/rajendrabist07/sovereign/${SOVEREIGN_SHA}/package.json`,
        verifiedOn: '2026-12-02',
        draft: false,
      },
      {
        label: 'Workflow Approvals UI',
        value: 'Dedicated approval route & components',
        source: `https://raw.githubusercontent.com/rajendrabist07/sovereign/${SOVEREIGN_SHA}/apps/web/app/(app)/approvals/page.tsx`,
        verifiedOn: '2026-12-02',
        draft: false,
      },
    ],
    draft: false,
  },
]

// ---------------------------------------------------------------------------
// DRAFT PROJECTS — Kept in facts for non-rendered tracking
// ---------------------------------------------------------------------------

export const DRAFT_PROJECTS: Project[] = [
  {
    slug: 'edumethod-ai',
    title: 'EduMethod AI',
    status: 'Archived',
    timeframe: '2025',
    description: 'AI-assisted learning platform prototype.',
    stack: ['React', 'Node.js', 'MongoDB'],
    imageUrl: '/images/edumethod-ai-card.svg',
    liveUrl: 'https://edumethod-ai.vercel.app',
    githubUrl: 'https://github.com/rajendrabist07/edumethod-ai',
    frontendImplementation: 'Interactive student workspace.',
    evidence: [],
    draft: true,
  },
]

// ---------------------------------------------------------------------------
// SITE_CONFIG
// ---------------------------------------------------------------------------

export const SITE_CONFIG: SiteConfig = {
  SITE_URL: 'https://www.bistrajendra.com.np',
  SITE_NAME: 'Rajendra Bist Portfolio',
  SITE_TITLE: 'Full-Stack Developer & Backend Engineer | Rajendra Bist',
  SITE_DESCRIPTION:
    'Full-stack developer shipping complete apps: Next.js, Node.js, PostgreSQL — schema design to deployment. Open to SDE-1 roles in Delhi NCR and remote.',
};

// Unified FACTS export aggregating verified facts
export const FACTS = {
  personal: PERSONAL,
  education: EDUCATION,
  credentials: CREDENTIALS,
  timelineEvents: TIMELINE_EVENTS,
  experience: EXPERIENCE,
  skills: SKILLS,
  projects: PROJECTS,
  siteConfig: SITE_CONFIG,
  availability: PERSONAL.availability,
  resume: {
    url: PERSONAL.resumeUrl,
  },
  contact: {
    email: PERSONAL.email,
    github: PERSONAL.github,
    linkedin: PERSONAL.linkedin,
    phone: PERSONAL.phone,
    location: PERSONAL.location,
  },
} as const;
