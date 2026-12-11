# Hiring Outreach Kit & Targeting Guide

---

## 1. Outreach Templates (Each < 90 Words)

### Template A: Founder / CTO
**Subject:** `Full-Stack Software Engineer — PostgreSQL RLS & Next.js work for [Company]`

Hi [Name],

I saw [Specific thing you noticed about Company's product or stack] and noticed you ship on [TypeScript / Next.js / PostgreSQL].

I recently built Nexus AI Workspace (`https://nexus-ai-workspace-iota.vercel.app/`): multi-tenant Next.js + Prisma + PostgreSQL with server-enforced 4-role RBAC, transactional credit metering, and a deterministic fallback engine when LLM keys are unset (`56` tests in CI).

Open to a 15-minute call this week to see how my work fits [Company]'s backend/full-stack needs?

Rajendra Bist

### Template B: Engineering Manager
**Subject:** `SDE-1 / Full-Stack application — deterministic AI & PR security checks`

Hi [Name],

I'm applying for the [Role] opening on your team after reading [Specific engineering detail from Company's repo or blog].

I built DevGuard AI (`https://dev-guard-ai.vercel.app/`), a GitHub PR review app that runs 13-CWE AST rules and OSV.dev CVE lookups before Groq/Gemini synthesis, with HMAC-SHA256 webhook checks and 342 tests across 68 suites.

Could we schedule a quick 15-minute chat to walk through how it handles provider failover and webhook verification?

Rajendra Bist

### Template C: Technical Recruiter
**Subject:** `Full-Stack Software Engineer (Delhi NCR / Remote, immediate) — [Role]`

Hi [Name],

I applied for [Role] at [Company] and wanted to share a direct link to my work (`https://www.bistrajendra.com.np`).

I build TypeScript, Node.js, Next.js, and PostgreSQL apps—including a multi-tenant AI workspace with Better Auth RBAC and a PR security reviewer backed by 342 automated tests. I am based in New Delhi, available immediately, and eligible to work in India without sponsorship (1950 Indo-Nepal Treaty).

Happy to review either project against your team's stack on a 15-minute call.

Rajendra Bist

---

## 2. Follow-Up Templates (Each < 50 Words)

### Day 4 Follow-Up
Hi [Name], following up on my note about [Role] at [Company]. One extra detail: in Sovereign, I enforced PostgreSQL `FORCE ROW LEVEL SECURITY` across 10 tables so queries without `app.tenant_id` fail closed (`https://sovereign-saas-platform.vercel.app/`). Open to a 15-minute call?

### Day 10 Follow-Up
Hi [Name], one last check-in on [Role]. My portfolio (`https://www.bistrajendra.com.np`) links every architectural claim directly to commit-pinned source files and runs 149 unit + 60 Playwright E2E tests in CI. Happy to share my resume or walk through the code anytime.

---

## 3. Pre-Send Personalization Checklist
1. Read the job description's exact stack (Next.js, Node.js, TypeScript, PostgreSQL, Prisma, Redis, AI APIs).
2. Check `[Company]`'s product, engineering blog, or GitHub repos for one real technical detail (`[Specific thing you noticed]`).
3. Pick the single most relevant project (`Nexus AI Workspace` for multi-tenant SaaS/AI UX, `DevGuard AI` for security/webhooks/testing, `Sovereign` for Postgres RLS/durable workflows).
4. Confirm you are eligible (`Delhi NCR` or `Remote India`, no B.Tech hard filter).

---

## 4. Targeting Guide (Delhi NCR & Remote India)
- **Target:** Seed–Series B startups and product teams hiring for `Next.js`, `Node.js`, `TypeScript`, `PostgreSQL`, `Prisma`, or `AI product engineering` where listings say *"or equivalent practical experience"* or omit degree filters.
- **Skip / Deprioritize:** Campus-only drives, strict `B.Tech / B.E. mandatory` automated portals (unless a warm referral or direct founder outreach bypasses the filter), and senior/staff roles requiring `4+ years`.
