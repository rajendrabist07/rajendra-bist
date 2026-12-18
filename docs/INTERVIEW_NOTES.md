# Interview Notes (Internal Prep — Not Linked From Site)

Plain-English explanations and likely technical follow-up questions for every public claim on the portfolio and resume.

---

## 1. Nexus AI Workspace (`rajendrabist07/nexus-ai-workspace`)

### Smart Docs (Versioned Markdown & AI Assist)
- **Explanation:** Users create and edit Markdown documents stored in PostgreSQL via Prisma (`Document` model). Each update increments an integer `version` field and optionally exposes a `publicSlug`. Inline AI actions (Rewrite, Summarize, Extract Tasks, Translate) call `POST /api/ai/assist` with Zod validation.
- **Likely Follow-Up:** *"How does document versioning work — is it full diff history or a revision counter?"*
- **Honest Answer:** It currently uses an integer `version` counter incremented on each update rather than storing full snapshot diffs per revision; adding a separate `DocumentVersion` history table is the next step if rollback is needed.

### Context-Aware Copilot (`@doc` / `@task` Citations)
- **Explanation:** In `POST /api/ai/chat`, users attach `@doc` and `@task` mentions to their prompt. The server fetches those exact records from PostgreSQL scoped by `workspaceId`, builds a system prompt with their titles and excerpts, and streams the response.
- **Likely Follow-Up:** *"Is this vector-based RAG with embeddings?"*
- **Honest Answer:** No. Context retrieval is explicit mention-based (`prisma.document.findFirst` and `prisma.task.findFirst` scoped by `workspaceId`), not `pgvector` similarity search. That keeps grounding deterministic and easy to audit, with `pgvector` planned if automatic search across large workspaces is needed.

### Kanban AI Task Orchestrator & Prompt Workflow Studio
- **Explanation:** The Kanban board manages tasks across `BACKLOG`, `TODO`, `IN_PROGRESS`, `IN_REVIEW`, and `DONE`, and includes a goal-to-subtasks action (`orchestrateGoalIntoTasks`). Workflow Studio lets users save reusable `promptTemplate` records with `{{input}}` substitution and tracks `runCount`.
- **Likely Follow-Up:** *"Does the goal breakdown parse dynamic LLM JSON, and does Workflow Studio run multi-step agent loops?"*
- **Honest Answer:** In the current implementation, `orchestrateGoalIntoTasks` calls `generateAiCompletion` for credit/usage accounting and inserts 4 structured subtasks using `deterministicTaskBreakdown` inside a `prisma.$transaction`. Similarly, `executeWorkflow` stores `stepsJson` for display and executes a single `generateAiCompletion` call with the compiled template rather than a multi-step agent loop.

### Multi-Tenant RBAC & Better Auth
- **Explanation:** Authentication uses Better Auth with `@better-auth/prisma-adapter` and cookie sessions, and a `databaseHooks.user.create.after` hook provisions a personal workspace and `FREE` subscription on signup. Every workspace action and API route calls `requireWorkspacePermission(userId, workspaceId, permission)` against `OWNER`, `ADMIN`, `MEMBER`, and `VIEWER`.
- **Likely Follow-Up:** *"What prevents a member from calling another workspace's Server Action directly?"*
- **Honest Answer:** Every Server Action and API route extracts `userId` from the server session and queries `Membership` by `(userId, workspaceId)` before checking `hasPermission(membership.role, permission)`. If the user isn't a member or lacks the role permission, it throws `FORBIDDEN` before touching workspace data.

### Deterministic Fallback Engine & Credit Metering
- **Explanation:** `generateAiCompletion` routes `gpt-*` models to OpenAI and `gemini-*` models to Gemini 2.5 Flash when API keys are set, and falls back to `buildFallbackResponse` wrapped in `createTextStream` when keys are absent or providers fail. Every AI call runs `checkAndConsumeCredits` inside a `prisma.$transaction` to increment `Subscription.creditsUsed` and insert a `UsageLog` row.
- **Likely Follow-Up:** *"Why keep a deterministic fallback instead of returning a 503 error?"*
- **Honest Answer:** It lets the live demo, local development, and automated tests work cleanly without requiring paid API keys, while the `X-Ai-Provider` header transparently reports whether `openai`, `gemini`, or `nexus-fallback` served the response.

---

## 2. DevGuard AI (`rajendrabist07/dev-guard-ai`)

### Static Analysis Before LLM + 3-Tier Failover Router
- **Explanation:** When a GitHub PR webhook arrives, DevGuard AI verifies the `X-Hub-Signature-256` HMAC signature, applies Upstash Redis rate limiting, and runs AST static linting and OSV.dev CVE checks first. The 3-tier router (`lib/agent/providers/resilient-provider.ts`) tries Groq, then Gemini, and finally falls back to deterministic AST rules.
- **Likely Follow-Up:** *"If both Groq and Gemini are down, what does the PR review actually contain?"*
- **Honest Answer:** The AST and CVE checks still run and produce deterministic severity-tagged findings; only the natural-language explanation layer falls back to template formatting from the rule engine.

### Offline Eval Runner & Webhook Tests
- **Explanation:** `evals/run-eval.ts` runs benchmark cases offline (`--gate`), and `__tests__/github/webhook-verify.test.ts` tests HMAC signature verification and replay checks in Vitest.
- **Likely Follow-Up:** *"What does the offline eval gate check?"*
- **Honest Answer:** It compares current review findings against a baseline snapshot so prompt or parser changes don't silently drop expected detections.

---

## 3. Sovereign (`rajendrabist07/sovereign` — In Development)

### PostgreSQL `FORCE ROW LEVEL SECURITY`
- **Explanation:** Nine tenant-scoped tables have `ENABLE ROW LEVEL SECURITY` and `FORCE ROW LEVEL SECURITY` in `20261002111243_enable_rls/migration.sql`. Policies compare `tenantId` (or `id` on `tenants`) to `current_setting('app.tenant_id', true)`. Because the second argument is `true`, an unset session returns `NULL`, which never matches any `tenantId` and fails closed (0 rows).
- **Likely Follow-Up:** *"Does RLS protect against a database superuser or connection-pool leakage?"*
- **Honest Answer:** A PostgreSQL superuser or `BYPASSRLS` role bypasses RLS, so the app must connect as a non-superuser role (`app_user`), and pooled connections must set `SET LOCAL app.tenant_id` inside each transaction so tenant context never leaks across pooled requests.

### Append-Only `audit_log` for `app_user`
- **Explanation:** In `20261010104804_audit_log_revoke_update_delete/migration.sql`, `UPDATE`, `DELETE`, and `TRUNCATE` privileges on `audit_log` are revoked from `app_user`, and RLS only defines `SELECT` and `INSERT` policies.
- **Likely Follow-Up:** *"Is `audit_log` cryptographically immutable?"*
- **Honest Answer:** No — it is append-only for the `app_user` database role via PostgreSQL privileges and RLS policies. A cluster superuser could still modify it, and there is no hash-chaining yet.

### Inngest Workflows & Human Approvals
- **Explanation:** `apps/web/inngest/run-workflow.ts` runs multi-step workflows and pauses on sensitive steps using `step.waitForEvent`, resuming when an operator approves or rejects in `apps/web/app/(app)/approvals/page.tsx`.
- **Likely Follow-Up:** *"What happens if no one approves within the timeout?"*
- **Honest Answer:** `step.waitForEvent` times out cleanly and the workflow step records the timeout/rejection without executing the gated action.

---

## 4. Portfolio Infrastructure (`rajendrabist07/rajendra-bist`)

### Contact API & MongoDB (basic)
- **Explanation:** `POST /api/contact` checks same-origin, body size (10 KB), Upstash Redis / in-memory rate limits (5/hr per IP hash), honeypot fields (`_hp`, `company_url`), and Zod schema before sending email via Resend (3 retries) and logging to MongoDB (`ContactMessage` with a 90-day TTL index, 2-second timeout).
- **Likely Follow-Up:** *"What happens if MongoDB is down when someone submits the contact form?"*
- **Honest Answer:** MongoDB logging is wrapped in a 2-second timeout race and is non-blocking as long as Resend succeeds; it only returns `503` if both Resend and MongoDB fail.
