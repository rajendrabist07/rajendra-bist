import { CaseFileProject } from './types';

const DEVGUARD_SHA = '7bd7b2333d3ef942fc2f3056d2e3eded322df44b';

export const DEVGUARD_PROJECT: CaseFileProject = {
  slug: 'devguard-ai',
  title: 'DevGuard AI',
  status: 'Live',
  timeframe: 'Jul 2026 – Aug 2026',
  isLead: false,
  headline:
    'Autonomous GitHub Security & Code Review Agent Powered by Deterministic Evidence — 4-stage AST/CVE pipeline, zero-trust nonces, and live sandbox.',
  summary:
    'An autonomous GitHub App and interactive "Try DevGuard Live" playground that replaces probabilistic LLM guesswork with a deterministic 4-stage verification pipeline—custom AST rules across 13 CWE categories, OSV.dev CVE scanning, CI test-evidence checks, and zero-trust nonce-isolated synthesis.',
  problem:
    'Traditional AI code reviewers rely purely on probabilistic LLM guesses, causing false positives, hallucinated bugs, and vulnerability to prompt injection inside Pull Requests. DevGuard AI runs a strict, deterministic 4-stage verification pipeline before any AI synthesis occurs—ensuring every flagged vulnerability is backed by verifiable, reproducible evidence.',
  proofPoints: {
    problem:
      'LLM-only PR reviewers hallucinate findings, miss real CVEs, and are vulnerable to prompt injection inside untrusted PR descriptions or diffs.',
    resilience:
      'Runs 4-stage deterministic AST (13 CWEs), OSV.dev CVE, and CI invariant checks first, isolates diffs with nonces, and fails over Groq → Gemini → AST rules.',
    outcome:
      'Live GitHub App + "Try DevGuard Live" playground delivering zero-downtime, reproducible security audits backed by Vitest evals.',
  },
  constraints: [
    'Every incoming GitHub Pull Request must pass deterministic AST (13 CWE categories), OSV.dev CVE, and CI test-evidence checks before LLM synthesis.',
    'Code diff chunks must be isolated with cryptographic nonces so malicious PR descriptions or comments cannot hijack security checks.',
    'External model providers can rate-limit or fail, requiring zero-downtime failover across Groq and Gemini.',
  ],
  knownLimitations: [
    'The deterministic AST engine detects patterns covered by its 13 CWE rule categories rather than arbitrary cross-module business logic bugs.',
    'Live GitHub PR comment posting requires configured GitHub App installation credentials.',
  ],
  whatNext: [
    'Custom organizational rule packs for team-specific policy checks.',
    'PR comment threading with interactive review suggestion acceptance directly on GitHub.',
    'Local tree-sitter AST parser compiled to WebAssembly for faster local developer reviews.',
  ],
  builtBullets: [
    'Deterministic 4-Stage Pipeline: Inspects incoming GitHub Pull Requests with custom AST rules (13 CWE categories including SQL injection and hardcoded secrets), real-time OSV.dev CVE scanning, and CI test-evidence invariant checks.',
    'Zero-Trust LLM Synthesis & Multi-Model Fallback: Isolates every code diff chunk with cryptographic nonces to block PR prompt injection, and fails over automatically across Groq and Gemini for zero-downtime PR reviews.',
    'Interactive Live Sandbox ("Try DevGuard Live"): Public interactive playground where developers test sample vulnerable files or paste custom code snippets for instant deterministic security audits and actionable fix recommendations.',
  ],
  decision: {
    title: 'Deterministic 4-Stage Pipeline & Nonce-Isolated Zero-Trust Synthesis',
    description:
      'Runs custom AST rules (13 CWE categories), OSV.dev CVE scans, and CI test-evidence checks before wrapping code diffs in cryptographic nonces for Groq and Gemini synthesis—blocking PR prompt injection and guaranteeing reproducible evidence.',
    tradeoff:
      'Eliminates hallucinated vulnerabilities and prompt-injection bypasses even during LLM provider outages, at the cost of maintaining deterministic AST rules and nonce boundaries.',
  },
  frontendNote: {
    summary:
      'Interactive "Try DevGuard Live" security playground for testing vulnerable samples or custom snippets, alongside live agent telemetry and inline PR review evidence.',
    filePath: 'app/dashboard/page.tsx',
  },
  evidence: [
    {
      label: 'Model Failover Router',
      value: '3-tier router (Groq -> Gemini -> AST rules)',
      source:
        `https://raw.githubusercontent.com/rajendrabist07/dev-guard-ai/${DEVGUARD_SHA}/lib/agent/router.ts`,
      verifiedOn: '2026-12-02',
    },
    {
      label: 'Runtime Schema Validation',
      value: 'Zod schemas for webhook payloads and findings',
      source:
        `https://raw.githubusercontent.com/rajendrabist07/dev-guard-ai/${DEVGUARD_SHA}/lib/validation/schemas.ts`,
      verifiedOn: '2026-12-02',
    },
    {
      label: 'Automated Eval Runner',
      value: 'Offline evaluation benchmark suite',
      source:
        `https://raw.githubusercontent.com/rajendrabist07/dev-guard-ai/${DEVGUARD_SHA}/evals/run-eval.ts`,
      verifiedOn: '2026-12-02',
    },
    {
      label: 'Webhook Signature Auth',
      value: 'HMAC verification suite with replay defense',
      source:
        `https://raw.githubusercontent.com/rajendrabist07/dev-guard-ai/${DEVGUARD_SHA}/__tests__/github/webhook-verify.test.ts`,
      verifiedOn: '2026-12-02',
    },
  ],
  links: {
    live: 'https://dev-guard-ai.vercel.app/',
    code: 'https://github.com/rajendrabist07/dev-guard-ai',
    caseStudy: '/projects/devguard-ai',
  },
  stack: ['Next.js', 'TypeScript', 'Supabase', 'GitHub Apps API', 'AST Static Analysis', 'OSV.dev', 'Groq', 'Gemini AI'],
  screenshot: {
    desktopWebp: '/images/projects/devguard-ai/desktop.webp',
    desktopAvif: '/images/projects/devguard-ai/desktop.avif',
    mobileWebp: '/images/projects/devguard-ai/mobile.webp',
    mobileAvif: '/images/projects/devguard-ai/mobile.avif',
    alt: 'DevGuard AI autonomous PR security and code review platform in light mode',
  },
  architecture: {
    title: 'Architecture (simplified)',
    flowDescription:
      'GitHub Webhook → HMAC Verification → Upstash Redis Rate Limiter → AST & CVE Scanner → Model Router (Groq/Gemini/Rules) → GitHub Checks API',
    requestPath: [
      'GitHub Webhook: PR opened or synchronized event received.',
      'HMAC Signature: Validates sha256 signature against webhook secret.',
      'Upstash Redis: Enforces token-bucket rate limits per installation.',
      'AST & CVE Engine: Runs static linting and queries OSV.dev vulnerability database.',
      'Model Router: 3-tier fallback routing (Groq → Gemini → rule engine) formats explanation.',
      'Checks API: Severity-tagged findings posted directly as inline code review comments.',
    ],
    nodes: [
      { id: 'github', label: 'GitHub Webhook', sublabel: 'PR Event', type: 'service', tooltip: 'GitHub App event delivered via HTTPS POST', x: 8, y: 35 },
      { id: 'hmac', label: 'HMAC Validator', sublabel: 'Sha256 Auth', type: 'auth', tooltip: 'Timing-safe signature verification & replay defense', x: 26, y: 35 },
      { id: 'redis', label: 'Upstash Redis', sublabel: 'Rate Limiting', type: 'database', tooltip: 'Token-bucket rate limiter per installation', x: 44, y: 35 },
      { id: 'ast', label: 'AST & CVE Engine', sublabel: 'Static Analysis', type: 'service', tooltip: 'Deterministic linting and vulnerability scanning', x: 62, y: 35 },
      { id: 'router', label: 'Model Router', sublabel: '3-tier Failover', type: 'ai', tooltip: 'Groq Llama 3.3 → Gemini 2.5 Flash → AST rules', x: 80, y: 35 },
      { id: 'checks', label: 'Checks API', sublabel: 'Inline Comments', type: 'client', tooltip: 'Severity-tagged review annotations on PR diff', x: 95, y: 35 },
    ],
    edges: [
      { from: 'github', to: 'hmac', label: 'POST' },
      { from: 'hmac', to: 'redis', label: 'Check' },
      { from: 'redis', to: 'ast', label: 'Scan' },
      { from: 'ast', to: 'router', label: 'Findings' },
      { from: 'router', to: 'checks', label: 'Review' },
    ],
  },
};
