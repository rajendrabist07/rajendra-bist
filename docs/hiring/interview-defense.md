# Interview Defense Sheet (Internal Prep — Not Linked From Site)

Every answer below is grounded in verified code from `/tmp/hiring-verify/` (`nexus-ai-workspace`, `dev-guard-ai`, `sovereign`) and `rajendra-bist`.

---

## 1. Nexus AI Workspace (`5bd3dbb2836d7a22620b4ee113d0f085f73ace64`)

1. **Why do you need a Prisma transaction for credit metering (`services/billing.service.ts`)?**
   - Concurrent AI requests can pass a naive `if (credits > 0)` check at the same time and double-spend. Wrapping the credit increment and `UsageLog` insert inside `prisma.$transaction` keeps balance updates atomic.
2. **How does `lib/ai/providers.ts` fall back when keys are missing or providers fail?**
   - `generateAiCompletion` routes `gpt-*` to OpenAI (`GPT-4o Mini`) and `gemini-*` / `nexus-reasoner-1` to `Gemini 2.5 Flash` when API keys are set; if keys are absent or providers fail, it streams structured output from the built-in deterministic engine and reports `X-Ai-Provider`.
3. **Is Copilot grounding using vector embeddings?**
   - No. `@doc` and `@task` mentions resolve directly via workspace-scoped PostgreSQL queries (`prisma.document.findFirst` / `prisma.task.findFirst`). Known limitation: automatic semantic retrieval without `@mentions` requires adding `pgvector`.
4. **How do you prevent cross-workspace access in Server Actions?**
   - `services/authz.service.ts` (`requireWorkspacePermission`) reads the Better Auth server session, checks `Membership` for `(userId, workspaceId)`, and verifies role permissions (`OWNER`, `ADMIN`, `MEMBER`, `VIEWER`) before any read or write.
5. **How are PDFs ingested without blocking the UI?**
   - Uploads are parsed and chunked asynchronously on the server rather than blocking client thread rendering.
6. **What happens if a client sends malformed JSON or prompt injection?**
   - Inputs are validated with Zod schemas; `tests/injection.test.ts` and `tests/security.integration.test.ts` verify boundary handling.
7. **How is the workspace provisioned for new users?**
   - Better Auth `databaseHooks.user.create.after` creates a personal workspace and `FREE` subscription on signup.
8. **How is Document versioning implemented?**
   - An integer `version` counter increments on update; full diff snapshots are not stored yet (noted limitation).
9. **What does CI test on Nexus?**
   - `56` `it/test` cases across `6` files (including `tests/e2e/app.spec.ts` Playwright E2E) plus typecheck, lint, and Next.js build.
10. **What is not tested or built yet?**
    - `pgvector` hybrid search, sequential multi-step Workflow Studio execution, and live Stripe webhook billing upgrades.

---

## 2. DevGuard AI (`1503c85ae607aab5501ca1269e9675ad23680918`)

1. **Why run AST rules and OSV.dev before calling Groq or Gemini?**
   - Asking an LLM to invent vulnerabilities from raw diffs causes false positives. Running 13 CWE AST rules (`lib/agent/tools/ast-analyzer.ts` + `trojan-source.ts`) and OSV.dev CVE scans first gives the model verified findings to explain.
2. **What do the random nonce diff delimiters stop—and what do they NOT stop?**
   - Wrapping diff chunks in random per-request boundary delimiters helps separate untrusted PR code/comments from system instructions. It reduces injection risk, but does not mathematically guarantee immunity if a model ignores instructions—which is why deterministic AST/CVE findings are never overwritten by LLM text.
3. **How does the 3-tier failover router work (`lib/agent/providers/resilient-provider.ts`)?**
   - Tries Groq first, falls over to Gemini on failure/timeout, and falls back to deterministic AST rules if both model providers are unavailable.
4. **How are GitHub webhooks authenticated?**
   - Verifies `X-Hub-Signature-256` with HMAC-SHA256 using `crypto.timingSafeEqual` and checks replay protection (`__tests__/github/webhook-verify.test.ts`).
5. **How is abuse prevented on the public `"Try DevGuard Live"` endpoint?**
   - Upstash Redis rate limiting (`__tests__/security/try-api-hardening.test.ts`) and Zod payload size/schema validation.
6. **How do you prevent secret leaks in logs?**
   - Secret redaction utility tested in `__tests__/observability/secret-redaction.test.ts`.
7. **Does AST analysis cover multi-file taint tracking?**
   - No. Known limitation: it inspects single-file AST patterns across 13 CWE categories rather than full inter-procedural taint graphs.
8. **How are findings posted back to GitHub?**
   - Via the GitHub Checks API as severity-tagged annotations and inline PR comments.
9. **How is the project tested?**
   - `342` `it/test` cases across `68` files (`61` Vitest unit/integration + `7` Playwright E2E specs) + GitHub Actions CI + CodeQL.
10. **What is not covered yet?**
    - Inter-procedural cross-file taint analysis and compiled-language AST parsers (currently focused on JS/TS).

---

## 3. Sovereign (`217f75a7a50437d1b82557c6935140e6d7926628`)

1. **Why enforce `FORCE ROW LEVEL SECURITY` in PostgreSQL instead of Prisma `WHERE tenantId`?**
   - One missed `WHERE` clause in an application query leaks cross-tenant data. `FORCE ROW LEVEL SECURITY` on 9 tenant tables + `users` ensures PostgreSQL returns zero rows when `app.tenant_id` is unset.
2. **What is the pitfall with session variables (`app.tenant_id`) on pooled connections?**
   - Connection poolers (like PgBouncer in transaction mode) reuse connections across requests. You must set `SET LOCAL app.tenant_id = ...` inside a transaction rather than session-wide `SET`, or context leaks across requests.
3. **How is `audit_log` protected from tampering?**
   - Under forced RLS there are no `UPDATE` or `DELETE` policies, and a migration revokes `UPDATE`, `DELETE`, and `TRUNCATE` from the `app_user` role.
4. **Does append-only apply to database superusers?**
   - No—and I state that honestly: it is append-only for `app_user`, not PostgreSQL superusers.
5. **How do human approval gates work in Inngest?**
   - Workflow runs pause at `step.waitForEvent` until an authorized operator approves or rejects via `apps/web/app/(app)/approvals/page.tsx`.
6. **How is the Groq tool-calling loop bounded?**
   - Hard caps on iteration count, tool calls, and tokens, with `<untrusted>` input wrapping and Zod output validation.
7. **What is the status of rate limiting in Sovereign?**
   - Rate-limiting helpers are implemented and verified by scripts, but currently disabled in production (`217f75a7`).
8. **Why is Sovereign marked `"In Development"`?**
   - Because multi-step live agent runs depend on configured Inngest/Groq keys and full database-backed integration tests in CI are still being expanded.
9. **What checks run in Sovereign's CI right now?**
   - Prisma validate, TypeScript typecheck, ESLint, `12` `verify-*` scripts in `apps/web`, and Next.js build.
10. **What is not tested in CI yet?**
    - Live PostgreSQL container RLS integration tests inside GitHub Actions (currently validated against migrations/scripts).

---

## 4. Background & Behavioral Scripts (Each < 40 Words)

- **"Do you have a degree?"**
  > No—I have a Higher Secondary (+2 Science) and a completed 6-month Full-Stack Web Development Certification (Aug 2025 – Jan 2026). Instead of waiting for a 4-year degree, I built and deployed three full-stack TypeScript/PostgreSQL systems with public source and automated CI tests.
- **"Why a 6-month certification?"**
  > It gave me focused training in REST APIs, PostgreSQL schema design, authentication, RBAC, automated testing, and deployment so I could spend my time shipping real full-stack projects verified by automated CI tests.
- **"Tell me about a bug you shipped."**
  > My portfolio contact form once showed "Message delivered" when Resend returned an error, saving `emailSent: false` silently. I refactored it to await delivery, return HTTP `502` on provider failure, and render the real error with a direct email fallback.
- **"What would you do differently?"**
  > In Nexus AI Workspace, I'd add `pgvector` hybrid retrieval earlier so Copilot doesn't rely solely on explicit `@doc`/`@task` mentions, and add a `Dockerfile` + `docker-compose.yml` for one-command local PostgreSQL setup.

---

## 5. Study Gap List (Interview Prep Priorities)
1. **DSA & Coding Rounds:** Arrays/strings, hash maps, two pointers, sliding window, trees/BFS/DFS, and Big-O time/space explanations in TypeScript/JS.
2. **PostgreSQL Internals:** B-tree indexes vs GIN, `EXPLAIN ANALYZE`, connection pooling (`transaction` vs `session` mode with `SET LOCAL`), and isolation levels.
3. **Docker Basics:** Writing a multi-stage `Dockerfile` and `docker-compose.yml` for Next.js + PostgreSQL (since none of the 3 repos have Dockerfiles yet).
4. **System Design Vocabulary:** Idempotency keys, webhook retries/DLQs, token-bucket vs sliding-window rate limiting, and caching trade-offs.
