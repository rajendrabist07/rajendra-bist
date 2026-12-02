# Phase 0 — Baseline Audit Report

**Branch:** `portfolio/nexus-replace-and-denoise` (branched from `main` @ `0c11042`)  
**Date:** 2026-12-02  

---

## 1. Baseline Command Results

| Check | Command | Outcome | Notes |
| :--- | :--- | :--- | :--- |
| Clean install | `npm ci` | **PASS** | 791 packages installed cleanly |
| Facts validation | `node scripts/validate-facts.mjs` | **PASS** | Note: `npm run validate:facts` does not exist in `package.json` yet (runs under `prebuild`); will add `validate:facts` script |
| Evidence check | `npm run check:evidence` | **PASS** | 12/12 items verified (4 Sovereign, 4 Chronicle, 4 DevGuard AI) |
| Citation check | `npm run check:citations` | **PASS** | 22/22 URLs returned HTTP 200 (all using `main` branch URLs instead of SHA-pinned URLs) |
| Contrast check | `npm run check:contrast` | **PASS** | 58/58 token pairs passed in `styles/tokens.css` |
| Unit tests | `npm test` | **PASS** | 11 test files, 133 tests passed |
| Lint & Typecheck | `npm run lint && npm run typecheck` | **PASS** | 0 ESLint errors/warnings, 0 TypeScript errors |
| Production build | `npm run build` | **PASS** | 38/38 routes built (requires network access for `next/font` Google Fonts) |
| E2E tests | `npm run test:e2e` | **FAIL (55/56)** | **1 failure:** `tests/e2e/phase5.spec.ts:50` expected `Last updated: Nov 2026` in footer, but system date is now `Dec 2026`. Also logged `Mobile touch audit found interactive elements < 24x24px: 42` (non-blocking console log). |

---

## 2. `chronicle` References Across the Repository

Files containing case-insensitive matches for `chronicle` (excluding `node_modules`, `.next`, `.git`, `.status-cache`):

### Source, Content & Assets
- `content/facts.ts`
- `content/projects/chronicle.ts`
- `content/projects/index.ts`
- `content/proofs.ts`
- `lib/case-studies.ts`
- `lib/portfolio-context.ts`
- `lib/portfolio-data.ts`
- `components/sections/About.tsx`
- `components/sections/ChatAgent.tsx`
- `components/sections/Experience.tsx`
- `components/sections/Skills.tsx`
- `components/ui/CommandPalette.tsx`
- `app/dev/design/page.tsx`
- `app/sitemap.ts`
- `next.config.ts` (redirect `/projects/socratic-ai` -> `/projects/chronicle`)
- `public/llms.txt`
- `public/images/chronicle-card.svg`
- `public/images/projects/screens.json`
- `public/images/projects/chronicle/` (directory with screenshots if present; check `public/images/projects/`)

### Scripts, Tests & Docs
- `scripts/capture-project-screens.mjs`
- `scripts/capture-seo-images.mjs`
- `scripts/check-citations.mjs`
- `tests/e2e/accessibility-axe.spec.ts`
- `tests/e2e/home.spec.ts`
- `tests/e2e/phase4b.spec.ts`
- `tests/e2e/responsive.spec.ts`
- `tests/portfolio-integrity.test.ts`
- `tests/seo.test.ts`
- `tests/ssr-html.test.ts`
- `README.md`
- `docs/AUDIT.md`
- `docs/HUMAN-TODO.md`
- `docs/RELEASE.md`
- `docs/SEO-HANDOFF.md`
- `docs/design-plan/plan.md`
- `docs/proofs.generated.json`

### Generated/Ignored Artifacts (will refresh on rebuild/re-test)
- `tsconfig.tsbuildinfo`
- `vitest-report.json`
- `.lighthouseci-10runs/*`
- `.lighthouseci-desktop/*`

---

## 3. LinkedIn URL Discrepancy Found During Reconnaissance

- `content/facts.ts`, `components/sections/Contact.tsx`, `public/llms.txt`, `lib/portfolio-context.ts`, and attached `resume` PDF all use:
  `https://www.linkedin.com/in/rajendra-bist-169926370`
- `README.md` uses:
  `https://www.linkedin.com/in/rajendra-bist-721591325`
- Also note `components/sections/Contact.tsx` hardcodes `linkedin.com/in/rajendra-bist-169926370` instead of reading from `FACTS.contact.linkedin`.

This will be checked and resolved in Phase 3.
