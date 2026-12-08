export interface PortfolioFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const PORTFOLIO_FAQS: PortfolioFaqItem[] = [
  {
    id: 'work-authorization',
    question: 'Is Rajendra Bist legally authorized to work in India without visa sponsorship?',
    answer:
      'Yes. Rajendra Bist is a Nepali national based in New Delhi with full legal authorization to work across India under the 1950 Indo-Nepal Treaty of Peace and Friendship—requiring no work permit or visa sponsorship.',
  },
  {
    id: 'availability',
    question: 'What roles and locations is Rajendra available for?',
    answer:
      'He is available immediately for full-time SDE-1, Backend, and Full-Stack Developer roles in Delhi NCR (onsite or hybrid) as well as remote engineering teams globally.',
  },
  {
    id: 'nexus-ai-workspace',
    question: 'What differentiates Nexus AI Workspace from a standard AI chat wrapper?',
    answer:
      'Nexus AI Workspace is a multi-tenant AI operating workspace featuring non-blocking multimodal PDF/document ingestion, an intent-based conditional artifact engine (PDF, Markdown, Raw, Save to Docs), stateful thread lifecycle management, Supabase Row-Level Security (RLS), Better Auth sessions, model-aware credit metering, and 1-Click Sandbox Evaluator Access.',
  },
  {
    id: 'devguard-ai',
    question: 'How does DevGuard AI prevent LLM hallucinations and PR prompt injection?',
    answer:
      'DevGuard AI runs a deterministic 4-stage pipeline—custom AST rules across 13 CWE categories, OSV.dev CVE dependency scanning, and CI test-evidence checks—before isolating diff chunks with cryptographic nonces for Groq and Gemini synthesis.',
  },
  {
    id: 'sovereign-rls',
    question: 'How does Sovereign isolate multi-tenant organization data?',
    answer:
      'Sovereign enforces PostgreSQL FORCE ROW LEVEL SECURITY across 9 tenant-scoped tables so queries fail closed when app.tenant_id is unset, paired with an append-only audit log and resumable Inngest human-in-the-loop workflows.',
  },
];
