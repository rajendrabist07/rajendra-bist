import { PORTFOLIO_CONFIG } from '../src/config/portfolio.ts';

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
  name: PORTFOLIO_CONFIG.identity.name,
  role: PORTFOLIO_CONFIG.roleLabel,
  tagline: PORTFOLIO_CONFIG.bio.heroPitch,
  location: PORTFOLIO_CONFIG.identity.location,
  phone: '+91 8700918036',
  email: PORTFOLIO_CONFIG.identity.email,
  github: PORTFOLIO_CONFIG.identity.github,
  linkedin: PORTFOLIO_CONFIG.identity.linkedin,
  website: PORTFOLIO_CONFIG.identity.domain,
  resumeUrl: PORTFOLIO_CONFIG.identity.resumeUrl,
  workAuthorization:
    'Nepali national; eligible to work in India without sponsorship under the 1950 Indo-Nepal Treaty.',
  availability: {
    status: 'Open to work · Available immediately',
    noticePeriodDays: 0,
    formatted: PORTFOLIO_CONFIG.identity.availability.formatted,
  },
  noticePeriod: PORTFOLIO_CONFIG.identity.availability.noticePeriod,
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

const PROJECT_IMAGE_URLS: Record<string, string> = {
  'nexus-ai-workspace': '/images/projects/nexus-ai-workspace/desktop.webp',
  'devguard-ai': '/images/devguard-ai-card.svg',
  sovereign: '/images/sovereign-card.svg',
};

export const PROJECTS: Project[] = PORTFOLIO_CONFIG.caseStudies.map((cs) => ({
  slug: cs.slug,
  title: cs.title,
  status: cs.status as Project['status'],
  timeframe: cs.timeframe,
  description: cs.headline,
  stack: [...cs.stack],
  imageUrl: PROJECT_IMAGE_URLS[cs.slug] ?? `/images/projects/${cs.slug}/desktop.webp`,
  liveUrl: cs.links.live,
  githubUrl: cs.links.code,
  frontendImplementation: cs.frontendNote.summary,
  evidence: cs.evidence.map((ev) => ({
    label: ev.label,
    value: ev.value,
    source: ev.source,
    verifiedOn: ev.verifiedOn,
    draft: false,
  })),
  draft: false,
}));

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
  SITE_URL: PORTFOLIO_CONFIG.site.url,
  SITE_NAME: PORTFOLIO_CONFIG.site.name,
  SITE_TITLE: PORTFOLIO_CONFIG.site.title,
  SITE_DESCRIPTION: PORTFOLIO_CONFIG.site.description,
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
