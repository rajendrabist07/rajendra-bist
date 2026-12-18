# Phase 1 — Verified Claims Ledger

Every claim on the portfolio and resume must trace to a real file path and commit SHA in the target repository.

---

## 1. Nexus AI Workspace (`rajendrabist07/nexus-ai-workspace`)

- **Verified HEAD SHA:** `50d234baed04487357dac1b843e36da35ab62f7f`
- **Git History Span:** `2026-07-22` (`ac3df64e`) to `2026-12-02` (`50d234ba`)
- **Framework Versions (`package.json` @ `50d234ba`):**
  - `next`: `16.2.11`
  - `react` / `react-dom`: `19.2.4`
  - `prisma` / `@prisma/client` / `@prisma/adapter-pg`: `^7.9.0`
  - `better-auth` / `@better-auth/prisma-adapter`: `^1.6.25`
  - `zod`: `^4.4.3`
  - `tailwindcss`: `^4`
  - `typescript`: `^5`
- **Test & CI Status:**
  - `tests/core.test.ts` (uses `node:test`, 7 test cases across 4 `describe` blocks). Note: `package.json` has no `test` script, and running `node --test tests/core.test.ts` directly fails with `ERR_MODULE_NOT_FOUND` on extensionless TS imports unless compiled via `tests/tsconfig.test.json`. No `.github/workflows` directory exists in the repo.

| Stated Feature / Claim | File Path & Lines | Commit SHA | Status | Honest Wording / Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Smart Docs** (versioned Markdown, public slugs, inline AI rewrite / summarize / translate / extract tasks) | `prisma/schema.prisma` (L126–146), `actions/document.ts` (L17–105), `app/api/ai/assist/route.ts` (L13–95), `components/documents/smart-docs-editor.tsx` | `50d234baed04487357dac1b843e36da35ab62f7f` | **Verified** | `Document.version` increments on update; `isPublic` + `publicSlug` supported; `POST /api/ai/assist` handles rewrite, summarize, translate, and task extraction. |
| **Kanban AI Task Orchestrator** (goal -> prioritized tasks with effort estimates) | `components/tasks/task-board.tsx`, `actions/task.ts` (L98–131), `services/task.service.ts` (L92–142), `lib/ai/prompts.ts` | `50d234baed04487357dac1b843e36da35ab62f7f` | **Partial** | `orchestrateGoalIntoTasks` calls `generateAiCompletion`, consumes 2 credits, and inserts 4 subtasks in `prisma.$transaction` using `deterministicTaskBreakdown(input.goal)` (deterministic heuristic breakdown rather than dynamic LLM JSON parsing). |
| **Context-aware Copilot with `@doc` / `@task` citations** | `app/api/ai/chat/route.ts` (L53–80, L102–159), `components/ai/copilot-chat.tsx` | `50d234baed04487357dac1b843e36da35ab62f7f` | **Partial** | Grounded `@doc` and `@task` mention lookup via `prisma.document.findFirst` / `prisma.task.findFirst` scoped by `workspaceId` works. **Not vector/embedding RAG** (no `pgvector` or embeddings in `prisma/schema.prisma`); describe as "context-aware Copilot with `@doc`/`@task` workspace citations", not "RAG". |
| **Prompt Workflow Studio** (reusable multi-step AI chains) | `prisma/schema.prisma` (L217–233), `actions/workflow.ts` (L13–82), `services/workflow.service.ts` (L27–77), `components/workflows/workflow-studio.tsx` | `50d234baed04487357dac1b843e36da35ab62f7f` | **Partial** | Stores `promptTemplate` (`{{input}}` substitution), `stepsJson`, and `runCount`; `executeWorkflow` runs a single `generateAiCompletion` call with the compiled template rather than executing independent multi-step agent loops per step. |
| **Multi-tenant RBAC (`OWNER`, `ADMIN`, `MEMBER`, `VIEWER`)** | `constants/roles.ts` (L1–55), `services/authz.service.ts` (L18–31), `prisma/schema.prisma` (L97–109, L284–289) | `50d234baed04487357dac1b843e36da35ab62f7f` | **Verified** | `requireWorkspacePermission(userId, workspaceId, permission)` enforces role permissions on Server Actions and API routes; workspace queries scope by `workspaceId`. |
| **Better Auth** (email/password, cookie sessions, auto-workspace creation) | `lib/auth/auth.ts` (L44–155), `app/api/auth/[...all]/route.ts`, `prisma/schema.prisma` (L9–75) | `50d234baed04487357dac1b843e36da35ab62f7f` | **Verified** | Uses `better-auth` + `@better-auth/prisma-adapter` with `databaseHooks.user.create.after` provisioning default workspace and `FREE` subscription. |
| **Prisma + PostgreSQL** | `prisma/schema.prisma` (L1–310), `lib/prisma/client.ts` | `50d234baed04487357dac1b843e36da35ab62f7f` | **Verified** | 12 models, 4 enums, PostgreSQL datasource with `@prisma/adapter-pg`. |
| **Next.js App Router** | `app/(auth)/`, `app/(dashboard)/`, `app/api/`, `package.json` | `50d234baed04487357dac1b843e36da35ab62f7f` | **Verified** | Next.js `16.2.11` App Router with Server Components and Server Actions. |
| **Deterministic local/eval streaming engine + OpenAI/Gemini routing (`nexus-reasoner-1`)** | `lib/ai/providers.ts` (L18–29, L346–350, L484–490) | `5bd3dbb2836d7a22620b4ee113d0f085f73ace64` | **Verified** | Verified in cloned repo (`5bd3dbb2`): `nexus-reasoner-1` is a model alias that resolves to `gemini-2.5-flash` (`Gemini 2.5 Flash`) when `GEMINI_API_KEY` is set; `gpt-*` routes to OpenAI (`GPT-4o Mini`); when keys are unset, `getEngineLabel('deterministic')` returns `"Deterministic demo engine"` (referred to plainly as `"built-in deterministic engine"`). |
| **AI Credit Metering** | `services/billing.service.ts` (L28–59), `prisma/schema.prisma` (L235–266) | `50d234baed04487357dac1b843e36da35ab62f7f` | **Verified** | `checkAndConsumeCredits` checks `monthlyCredits` and atomically increments `Subscription.creditsUsed` + creates `UsageLog` in `prisma.$transaction`. |

---

## 2. Sovereign (`rajendrabist07/sovereign`)

- **Verified HEAD SHA:** `d3d7231c1494a1e7aec12c86004c0c189324a4f6`
- **Status:** In Development
- **Framework Versions (`package.json` & `apps/web/package.json` @ `d3d7231c`):**
  - `turbo`: `^2.10.13`
  - `next`: `16.3.5`
  - `react` / `react-dom`: `19.2.8`
  - `inngest`: `^4.22.0`
  - `@trpc/server` / `@trpc/client`: `^11.19.0`
  - `@clerk/nextjs`: `^7.9.11`

| Claim | File Path | Commit SHA | Status | Honest Wording |
| :--- | :--- | :--- | :--- | :--- |
| PostgreSQL Row-Level Security (RLS) on 9 tenant-scoped tables | `packages/db/prisma/migrations/20261002111243_enable_rls/migration.sql` | `d3d7231c1494a1e7aec12c86004c0c189324a4f6` | **Verified** | `ENABLE` and `FORCE ROW LEVEL SECURITY` on 9 tables; policies check `current_setting('app.tenant_id', true)` and return zero rows when unset (fail closed). |
| Append-only `audit_log` for `app_user` | `packages/db/prisma/migrations/20261010104804_audit_log_revoke_update_delete/migration.sql` | `d3d7231c1494a1e7aec12c86004c0c189324a4f6` | **Verified** | `REVOKE UPDATE, DELETE, TRUNCATE ON TABLE audit_log FROM app_user`, paired with SELECT/INSERT-only RLS policies (not "immutable" for database superusers). |
| Inngest durable workflows + approvals UI | `apps/web/inngest/run-workflow.ts`, `apps/web/app/(app)/approvals/page.tsx` | `d3d7231c1494a1e7aec12c86004c0c189324a4f6` | **Verified** | Step-based workflow execution with `step.waitForEvent` approval pause and `/approvals` route. |
| Monorepo root scripts | `package.json`, `apps/web/package.json` | `d3d7231c1494a1e7aec12c86004c0c189324a4f6` | **Verified** | Turborepo monorepo with `verify-stack`, `verify`, `verify-fast` scripts. |

---

## 3. DevGuard AI (`rajendrabist07/dev-guard-ai`)

- **Verified HEAD SHA:** `7bd7b2333d3ef942fc2f3056d2e3eded322df44b`
- **Framework Versions (`package.json` @ `7bd7b233`):**
  - `next`: `^15.1.7`
  - `react` / `react-dom`: `^19.0.0`
  - `typescript`: `^5.7.3`
  - `vitest`: `^4.1.11`
  - `zod`: `^4.4.3`
  - `groq-sdk`: `^0.15.0`
  - `@google/generative-ai`: `^0.24.1`

| Claim | File Path | Commit SHA | Status | Honest Wording |
| :--- | :--- | :--- | :--- | :--- |
| 3-tier model failover router (Groq -> Gemini -> AST rules) | `lib/agent/providers/resilient-provider.ts` | `7bd7b2333d3ef942fc2f3056d2e3eded322df44b` | **Verified** | Falls back from Groq to Gemini to deterministic AST rule engine. |
| Runtime Zod schemas for webhook payloads & findings | `lib/validation/schemas.ts` | `7bd7b2333d3ef942fc2f3056d2e3eded322df44b` | **Verified** | Validates GitHub webhook payloads and structured finding outputs. |
| Offline eval runner | `evals/run-eval.ts` | `7bd7b2333d3ef942fc2f3056d2e3eded322df44b` | **Verified** | Runs offline benchmark evaluations (`--gate`, `--update-baseline`). |
| HMAC webhook signature verification tests | `__tests__/github/webhook-verify.test.ts` | `7bd7b2333d3ef942fc2f3056d2e3eded322df44b` | **Verified** | Unit tests covering HMAC signature verification and replay checks. |
| Dashboard UI | `app/dashboard/page.tsx` | `7bd7b2333d3ef942fc2f3056d2e3eded322df44b` | **Verified** | Next.js App Router dashboard page. |

## Verified Repo Metrics & Counts (2026-12-11)

| Claim / Metric | Source Repo & File / Command | Commit SHA | Status |
|---|---|---|---|
| Nexus AI Workspace: 56 test cases across 6 files | `nexus-ai-workspace` (`tests/*.test.ts`, `tests/e2e/app.spec.ts`) | `5bd3dbb2836d7a22620b4ee113d0f085f73ace64` | Verified |
| DevGuard AI: 342 test cases across 68 files; 13 CWE AST categories | `dev-guard-ai` (`__tests__/`, `e2e/`, `lib/agent/tools/ast-analyzer.ts`) | `1503c85ae607aab5501ca1269e9675ad23680918` | Verified |
| Sovereign: 9 tenant-scoped RLS tables + `users` RLS table (`10` total); `12` CI verification scripts | `sovereign` (`packages/db/prisma/migrations/*_rls*/migration.sql`, `.github/workflows/ci.yml`) | `217f75a7a50437d1b82557c6935140e6d7926628` | Verified |
| Portfolio: 149 Vitest tests (13 files), 60 Playwright E2E tests, MongoDB models | `rajendra-bist` (`tests/`, `models/ContactMessage.ts`, `models/ChatMessage.ts`) | `hiring-positioning` | Verified |
| Dockerfiles across all 4 repositories: `0` | `find ... -iname "*docker*"` | — | Verified (Docker removed from Skills) |
