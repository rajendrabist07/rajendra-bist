export interface SkillProof {
  name: string;
  tier: 'Core' | 'Working';
  proofUrl: string;
  regex: string;
}

export interface ClaimProof {
  name: string;
  claim: string;
  proofUrl: string;
  regex: string;
}

const NEXUS_SHA = '50d234baed04487357dac1b843e36da35ab62f7f';
const DEVGUARD_SHA = '7bd7b2333d3ef942fc2f3056d2e3eded322df44b';
const SOVEREIGN_SHA = 'd3d7231c1494a1e7aec12c86004c0c189324a4f6';
const PORTFOLIO_SHA = '0c11042e545b68da67aca5ecf0c91a7874d17adb';

export const SKILL_PROOFS: SkillProof[] = [
  // Core (8 technologies verified across shipped applications)
  {
    name: 'TypeScript',
    tier: 'Core',
    proofUrl: `https://raw.githubusercontent.com/rajendrabist07/sovereign/${SOVEREIGN_SHA}/apps/web/package.json`,
    regex: '"typescript":\\s*"\\^?5',
  },
  {
    name: 'Node.js',
    tier: 'Core',
    proofUrl: `https://raw.githubusercontent.com/rajendrabist07/rajendra-bist/${PORTFOLIO_SHA}/package.json`,
    regex: '"node":\\s*">=22',
  },
  {
    name: 'PostgreSQL',
    tier: 'Core',
    proofUrl: `https://raw.githubusercontent.com/rajendrabist07/sovereign/${SOVEREIGN_SHA}/packages/db/prisma/migrations/20261002111243_enable_rls/migration.sql`,
    regex: 'ENABLE ROW LEVEL SECURITY',
  },
  {
    name: 'Next.js',
    tier: 'Core',
    proofUrl: `https://raw.githubusercontent.com/rajendrabist07/nexus-ai-workspace/${NEXUS_SHA}/package.json`,
    regex: '"next":\\s*"16',
  },
  {
    name: 'React',
    tier: 'Core',
    proofUrl: `https://raw.githubusercontent.com/rajendrabist07/nexus-ai-workspace/${NEXUS_SHA}/package.json`,
    regex: '"react":\\s*"19',
  },
  {
    name: 'Prisma ORM',
    tier: 'Core',
    proofUrl: `https://raw.githubusercontent.com/rajendrabist07/nexus-ai-workspace/${NEXUS_SHA}/package.json`,
    regex: '"@prisma/client":\\s*"\\^?7',
  },
  {
    name: 'Zod',
    tier: 'Core',
    proofUrl: `https://raw.githubusercontent.com/rajendrabist07/dev-guard-ai/${DEVGUARD_SHA}/lib/validation/schemas.ts`,
    regex: 'z\\.object\\(\\{',
  },
  {
    name: 'Better Auth',
    tier: 'Core',
    proofUrl: `https://raw.githubusercontent.com/rajendrabist07/nexus-ai-workspace/${NEXUS_SHA}/lib/auth/auth.ts`,
    regex: 'betterAuth\\(',
  },

  // Working (8 technologies verified across shipped projects and active repository)
  {
    name: 'Tailwind CSS',
    tier: 'Working',
    proofUrl: `https://raw.githubusercontent.com/rajendrabist07/nexus-ai-workspace/${NEXUS_SHA}/package.json`,
    regex: '"tailwindcss":\\s*"\\^?4',
  },
  {
    name: 'Inngest',
    tier: 'Working',
    proofUrl: `https://raw.githubusercontent.com/rajendrabist07/sovereign/${SOVEREIGN_SHA}/apps/web/package.json`,
    regex: '"inngest":\\s*"\\^?4',
  },
  {
    name: 'Upstash Redis',
    tier: 'Working',
    proofUrl: `https://raw.githubusercontent.com/rajendrabist07/dev-guard-ai/${DEVGUARD_SHA}/package.json`,
    regex: '"@upstash/ratelimit":',
  },
  {
    name: 'Supabase',
    tier: 'Working',
    proofUrl: `https://raw.githubusercontent.com/rajendrabist07/dev-guard-ai/${DEVGUARD_SHA}/package.json`,
    regex: '"@supabase/supabase-js":',
  },
  {
    name: 'Vitest',
    tier: 'Working',
    proofUrl: `https://raw.githubusercontent.com/rajendrabist07/dev-guard-ai/${DEVGUARD_SHA}/package.json`,
    regex: '"vitest":',
  },
  {
    name: 'GitHub Actions',
    tier: 'Working',
    proofUrl: `https://raw.githubusercontent.com/rajendrabist07/rajendra-bist/${PORTFOLIO_SHA}/.github/workflows/ci.yml`,
    regex: 'uses:\\s*actions/checkout@v4',
  },
  {
    name: 'Turborepo',
    tier: 'Working',
    proofUrl: `https://raw.githubusercontent.com/rajendrabist07/sovereign/${SOVEREIGN_SHA}/package.json`,
    regex: '"turbo":\\s*"\\^?2',
  },
  {
    name: 'Framer Motion',
    tier: 'Working',
    proofUrl: `https://raw.githubusercontent.com/rajendrabist07/rajendra-bist/${PORTFOLIO_SHA}/package.json`,
    regex: '"framer-motion":',
  },
];

export const ARCHITECTURAL_CLAIMS: ClaimProof[] = [
  {
    name: 'Sovereign: Human Approval Wait',
    claim: 'Workflow execution sleeps durably awaiting manual human approval decision event with timeout',
    proofUrl: `https://raw.githubusercontent.com/rajendrabist07/sovereign/${SOVEREIGN_SHA}/apps/web/inngest/run-workflow.ts`,
    regex: 'step\\.waitForEvent\\(`step-\\$\\{i\\}-wait`',
  },
  {
    name: 'Sovereign: Agent Tool Loop',
    claim: 'Iterative tool execution loop bounded by maximum step iterations with JSON validation',
    proofUrl: `https://raw.githubusercontent.com/rajendrabist07/sovereign/${SOVEREIGN_SHA}/apps/web/lib/agent/executor.ts`,
    regex: 'for \\(let iteration = 1; iteration <= limits\\.maxIterations; iteration\\+\\+\\)',
  },
  {
    name: 'Sovereign: Hard Timeouts / Limits',
    claim: 'Explicit bounded agent resource limits (max iterations, max total tokens, max tool calls per turn)',
    proofUrl: `https://raw.githubusercontent.com/rajendrabist07/sovereign/${SOVEREIGN_SHA}/apps/web/lib/agent/executor.ts`,
    regex: 'export const DEFAULT_LIMITS: AgentLimits =',
  },
  {
    name: 'Sovereign: Untrusted-Input Wrapper',
    claim: 'Outside data sanitization and boundary tagging to isolate instructions from untrusted data',
    proofUrl: `https://raw.githubusercontent.com/rajendrabist07/sovereign/${SOVEREIGN_SHA}/apps/web/lib/agent/untrusted.ts`,
    regex: 'export function wrapUntrusted\\(',
  },
];
