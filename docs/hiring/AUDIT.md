# Phase 1: Honest Positioning & Hiring-Funnel Audit

- **Branch:** `hiring-positioning` (`main` untouched)
- **Verified External Repo SHAs (`/tmp/hiring-verify/`):**
  - `nexus-ai-workspace`: `5bd3dbb2836d7a22620b4ee113d0f085f73ace64` (2026-12-10)
  - `dev-guard-ai`: `1503c85ae607aab5501ca1269e9675ad23680918` (2026-12-09)
  - `sovereign`: `217f75a7a50437d1b82557c6935140e6d7926628` (2026-12-10)

---

## 1. Recruiter First-Screen Impression

| Surface | First Thing Read | Assessment |
|---|---|---|
| **`resume-v4.tex` (source)** | `Rajendra Bist` / `Full-Stack Software Engineer` → `Summary` opening with `(Diploma in IT, 2026)` | **Weakness:** Summary leads with `Diploma in IT, 2026` on line 1 instead of shipped engineering proof; lists `Technical Skills` before `Projects`; uses `(basic)` on `MongoDB (basic)` and `Docker (basic)` and `(basics)` on `Express.js (basics)`; Sovereign uses `(In Development)` in the header line. |
| **`public/resume/Rajendra_Bist_Full_Stack_Developer.pdf` (currently served)** | `Rajendra Bist` / `Full-Stack Developer` → `Result-driven Full-Stack Developer (Diploma in IT, 2026)` | **Critical Drift:** Currently served at `/resume/Rajendra_Bist_Full_Stack_Developer.pdf`! Contains banned phrases (`Result-driven`, `Autonomous`, `(basic)`), old role `Full-Stack Developer`, `Docker (basic)` with zero repo evidence, `Sovereign ... (in development)` first, and phone `+91 8700918036`. |
| **`public/resume/RajendraBist_Resume.pdf` (owner-uploaded Dec 11)** | `Rajendra Bist` / `Full-Stack Software Engineer` → `SUMMARY` (shipped projects + stack, zero credential words) → `TECHNICAL SKILLS` → `PROJECTS` (`Nexus → DevGuard → Sovereign`) → `EDUCATION` | **Much Stronger:** Clean 1-page single-column ATS layout, zero banned words (`Result-driven`, `Autonomous`, `(basic)`, `Docker` all removed), orders `Nexus → DevGuard → Sovereign`, puts Education at the bottom. **Note:** Owner instructed to replace `Rajendra_Bist_Full_Stack_Developer.pdf` with `RajendraBist_Resume.pdf` (renamed) in Phase 2, and phone differs (`+91 8076118036` vs `+91 8700918036` in `src/config/portfolio.ts` — flagged in `QUESTIONS FOR OWNER`). |
| **Portfolio Hero (`/`)** | `Open to work · Available immediately · Delhi NCR / remote` → `Rajendra Bist` → `Full-Stack Software Engineer` → 1-sentence pitch → `View Projects` / `Resume` CTAs + portrait | Clean and uncluttered; no education in Hero. Missing 2–3 countable ledger proof stats (e.g., `3 deployed apps`, `149 portfolio tests`, `10 RLS tables / 13 CWE rules`). |
| **Portfolio About (`#about`)** | 3 paragraphs in `src/config/portfolio.ts` + `rajendra.identity.ts` code card + 4 engineering system cards | No `"I learn by building"` or student framing remains; aligned with `Full-Stack Software Engineer` and `1950 Indo-Nepal Treaty`. |
| **Projects (`#projects`) & Case Studies** | `Nexus AI Workspace` → `DevGuard AI` → `Sovereign (In Development)` | Clean order, SHA-pinned evidence, `Known limitations` present. Does not yet have a collapsed-by-default `"System design"` disclosure per project card covering *Why this approach / Trade-offs / Failure handling / Not covered yet*. |
| **FAQ, Metadata & AI Context** | Generated from `src/config/portfolio.ts` (`PORTFOLIO_CONFIG`) | Synced on `Full-Stack Software Engineer`; zero banned words in `src/config/portfolio.ts` or `public/llms*.txt`. |

---

## 2. Banned Words & Framing Audit

| File | Line / Location | Finding | Action Needed (Phase 2/3) |
|---|---|---|---|
| `public/resume/Rajendra_Bist_Full_Stack_Developer.pdf` | Summary, Skills, Projects | `Result-driven`, `Autonomous`, `(basic)` (`MongoDB (basic)`, `Docker (basic)`), `Full-Stack Developer` | Replace with `RajendraBist_Resume.pdf` (renamed) per owner instruction |
| `resume-v4.tex` | Lines 27, 31, 33, 35, 58 | `Diploma in IT, 2026` in Summary, `(basics)`, `(basic)`, `Docker (basic)`, `(In Development)` in heading | Align `resume-v4.tex` with `RajendraBist_Resume.pdf` & Phase 2 rules |
| `content/facts.ts` | Lines 321, 336 | `'MongoDB (basic)'`, `'Docker (basic)'` | Remove `(basic)` qualifier; remove `Docker` (zero Dockerfiles in any repo) |
| `content/blog/pgvector-vs-external-vector-db.mdx` | Line 7 | `learner records` | Rephrase `learner` → `student` so banned-word grep stays clean |

---

## 3. Skills Without Repo Evidence & Unverified Claims

| Skill / Claim | Repo Evidence Check | Verdict |
|---|---|---|
| **Docker** | `find /tmp/hiring-verify/* -iname "*docker*"` → **0 files** in `nexus-ai-workspace`, `dev-guard-ai`, `sovereign`, and `rajendra-bist`. | **Unverified:** Remove `Docker` from portfolio `SKILLS` and `resume-v4.tex`; add optional task `"Add Dockerfile and docker-compose to Nexus"` to `QUESTIONS FOR OWNER`. |
| **MongoDB** | Used in `rajendra-bist` (`models/ContactMessage.ts`, `models/ChatMessage.ts`, `lib/mongodb.ts`, `app/api/contact/route.ts`, `app/api/chat/route.ts`). | **Verified in portfolio repo:** Keep `MongoDB` (without `(basic)`). |
| **Python** | Not listed in `PORTFOLIO_CONFIG`, `SKILLS`, or `RajendraBist_Resume.pdf`. | Compliant. |
| **Sovereign RLS table count** | `20261002111243_enable_rls/migration.sql` enables/forces RLS on **9** tenant tables (`tenants`, `memberships`, `workflows`, `workflow_runs`, `run_steps`, `approvals`, `audit_log`, `api_keys`, `quotas`); `20261103130000_users_row_level_security/migration.sql` adds `users` (**10** tables total). | Keep `"9 tenant-scoped tables"` (or `"10 tables including users"`) and add ledger entry for `users` migration. |
| **DevGuard AI AST & tests** | `lib/agent/tools/ast-analyzer.ts` + `trojan-source.ts` implement **13 CWE** categories; `68` test files (`342` `it/test` cases) verified in `/tmp/hiring-verify/dev-guard-ai`. | Verified; record exact `342` count & `1503c85ae607aab5501ca1269e9675ad23680918` SHA in `docs/CLAIMS_LEDGER.md`. |
| **Nexus AI Workspace tests** | `6` test files (`56` `it/test` cases) verified in `/tmp/hiring-verify/nexus-ai-workspace`. | Verified; record in `docs/CLAIMS_LEDGER.md`. |
| **Sovereign CI scripts** | `12` verification scripts in `sovereign/.github/workflows/ci.yml` (`verify-*`). | Verified; record in `docs/CLAIMS_LEDGER.md`. |

---

## 4. PDF Text Extraction & ATS Audit (`pdf-parse`)

> Note: `pdftotext` and `pdfinfo` are not installed in this environment; extraction was verified via `pdf-parse`.

1. **`public/resume/RajendraBist_Resume.pdf`** (`238,406` bytes, **1 page**):
   - Single-column layout, zero tables/icons/graphics-only text.
   - Exact reading order: `Header -> SUMMARY -> TECHNICAL SKILLS -> PROJECTS (Nexus -> DevGuard -> Sovereign) -> EDUCATION -> Languages`.
   - Standard headings (`SUMMARY`, `TECHNICAL SKILLS`, `PROJECTS`, `EDUCATION`), all URLs intact.
   - **Minor ATS/order note:** `TECHNICAL SKILLS` precedes `PROJECTS` (Phase 2 specifies `header -> summary -> projects -> skills -> education` in `resume-v4.tex`; per owner's instruction, `RajendraBist_Resume.pdf` will be kept & renamed to `Rajendra_Bist_Full_Stack_Developer.pdf` without overwriting with an unverified build).
2. **`public/resume/Rajendra_Bist_Full_Stack_Developer.pdf`** (`239,919` bytes, **1 page**):
   - Stale copy containing `Result-driven`, `Autonomous`, `Docker (basic)`, `MongoDB (basic)`, and `Sovereign` first. Will be deleted and replaced by `RajendraBist_Resume.pdf` in Phase 2.

---

## 5. Claims Missing Ledger Entries (To Add in Phase 2/3)
- `RajendraBist_Resume.pdf` phone number (`+91 8076118036`) vs `src/config/portfolio.ts` (`+91-8700918036`) — **needs owner confirmation**.
- Exact test counts (`56` in Nexus, `342` in DevGuard, `12` CI verify scripts in Sovereign, `149` Vitest + `60` Playwright in portfolio) — add to `docs/CLAIMS_LEDGER.md` before referencing in Hero/Summary/Profile Kit.
- Sovereign `users` RLS migration (`20261103130000_users_row_level_security/migration.sql`) alongside the 9 tenant tables.

---

**STOPPED AT PHASE 1 GATE.** Waiting for **`APPROVE PHASE 2`**.
