# Phase 1 Forensic Audit (`brand-design-sync` Baseline)

**Branch:** `brand-design-sync`  
**Audit Date:** 2026-12-11  
**Target Role Label:** `Full-Stack Software Engineer` (single source of truth to enforce in Phase 2)

---

## 0. Baseline Measurements (Before Any Code Changes)

### Command Exit Codes
| Check | Command | Exit Code | Notes |
| :--- | :--- | :--- | :--- |
| Lint | `npm run lint` | `0` | 0 warnings / 0 errors |
| Typecheck | `npm run typecheck` | `0` | `tsc --noEmit` |
| Build | `npm run build` | `0` | 38/38 routes built (`prebuild` `validate-facts.mjs` passed) |
| Contrast | `npm run check:contrast` | `0` | Token-pair audit passed |
| Placeholders | `npm run check:placeholders` | `0` | 0 placeholder leaks |
| Evidence | `npm run check:evidence` | `0` | 12/12 items verified |
| Citations | `npm run check:citations` | `0` | Non-blocking in offline sandbox |
| Links | `npm run check:links` | `0` | Internal/static link check |
| Resume | `npm run check:resume` | `0` | 4510 extracted chars |
| Unit/Integration | `npm test` | `0` | 11 files, 135/135 passed |
| E2E | `npm run test:e2e` | `0` | 57/57 Playwright tests passed |
| Lighthouse | `npm run lighthouse` | `0` | 3 mobile runs on `/` (also parsed 24 historical runs in `.lighthouseci`) |

### Baseline Bundle Sizes (`npm run build`)
| Route | Route Size | First Load JS |
| :--- | :--- | :--- |
| `/` | `35.9 kB` | `142 kB` |
| `/projects` | `169 B` | `106 kB` |
| `/projects/[slug]` | `3.77 kB` | `110 kB` |
| `/blog` & `/blog/[slug]` | `169 B` | `106 kB` |
| Shared JS | — | `103 kB` |

### Baseline Lighthouse (Mobile, `.lighthouseci` Median)
| Route | Perf | A11y | BP | SEO | FCP | LCP | TBT | CLS |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `/` | `98` | `100` | `100` | `100` | `1060.9 ms` | `2411.1 ms` | `40.7 ms` | `0.000` |
| `/projects/sovereign` | `99` | `100` | `100` | `100` | `905.8 ms` | `2109.1 ms` | `36.0 ms` | `0.000` |
| `/blog/pgvector-vs-external-vector-db` | `99` | `100` | `100` | `100` | `905.7 ms` | `1958.5 ms` | `37.7 ms` | `0.000` |

> **Gap:** Mobile LCP on `/` (`2411.1 ms`) exceeds the Phase 7 target of `<= 2000 ms`.

### Baseline Screenshots Saved (`docs/baseline/`)
- `docs/baseline/home-375-dark.png`, `docs/baseline/home-375-light.png`
- `docs/baseline/home-768-dark.png`, `docs/baseline/home-768-light.png`
- `docs/baseline/home-1440-dark.png`, `docs/baseline/home-1440-light.png`
- `docs/baseline/og-home-1200x630.png`, `docs/baseline/og-home-300w.png`

---

## A. Drift Map

| Surface / File | Hard-Coded / Drifted Value | Issue / Mismatch |
| :--- | :--- | :--- |
| `content/facts.ts` | `PERSONAL.role` | Hard-coded separately from `lib/shiki-highlight.ts`, `lib/site-config.ts`, `lib/portfolio-context.ts` |
| `lib/shiki-highlight.ts:14,24` | `role: 'Full-Stack Developer'` | Hard-coded `IDENTITY_SPEC` and `IDENTITY_CODE` template string; drifts from `Full-Stack Software Engineer` |
| `app/opengraph-image.tsx:82,96` | `Full-Stack Developer & Backend Engineer`, `"Full-stack developer in New Delhi..."` | Drifted role label + includes location in OG image |
| `lib/site-config.ts:5,8` | `"Rajendra Bist \| Full-Stack Developer, New Delhi"`, `"Full-Stack & AI Systems Engineer..."` | Title and description use two different role labels |
| `components/sections/About.tsx:55` | `"backend-focused full-stack systems engineer"` | Drifted role label (5th variant!) |
| `lib/portfolio-context.ts:12,25,107` | `"Full-Stack Developer & Backend Engineer"`, `"Full-Stack Developer"` | Hand-written prompt string instead of config-derived; repeats facts manually |
| `public/llms.txt:1,3` & `public/llms-full.txt:8` | `"Full-Stack Developer & AI Systems Engineer"`, `"Full-Stack Developer & Backend Systems Engineer"` | Drifted role labels + banned buzzwords (`Enterprise`, `Autonomous`, `Zero-Trust`, `guarantee zero-downtime`) |
| `public/manifest.json:2,4` | `"Rajendra Bist - Full-Stack Developer"` | Hand-maintained JSON instead of `app/manifest.ts` derived from config |
| `README.md:1,13,128,387` | `"Full-Stack & AI Systems Engineering"`, `"Autonomous GitHub App"`, `main` raw links | Drifted role labels, banned word `Autonomous`, and non-SHA-pinned `main` URLs in table |
| `app/docs/features/contact.docs.ts:38,103` | `"Senior Backend / Systems Engineer"` in example payload | **Policy violation:** mentions `"Senior ... Engineer"` in example copy |
| `content/projects/nexus-ai-workspace.ts` & `content/facts.ts` | `"Enterprise Multimodal AI Workspace"`, `"Nexus Reasoner"`, `"1-Click Sandbox Evaluator Access"` | Uses banned word `Enterprise`; `"Nexus Reasoner"` is not verified/explained as a plain label |
| `content/projects/devguard-ai.ts` & `content/facts.ts` | `"Autonomous"`, `"Zero-Trust"`, `"Cryptographic nonces"`, `"Eliminates"` | Multiple banned words under Truth Policy |
| `components/sections/Experience.tsx` | `"Learning · Education & Training"` lane | Duplicates the `Credentials` / Education section |
| `components/sections/Hero.tsx` + `TypedRole.tsx` | Renders `"F"` on initial paint (`docs/baseline/home-375-dark.png`, `home-1440-light.png`) | First-paint typing state starts at 1 character (`"F"`), looking broken within 5 seconds |

---

## B. Brand Assets Review

1. **OG Image (`docs/baseline/og-home-1200x630.png` & `og-home-300w.png`, `161,190 B`):**
   - Uses radial cyan glows (`radial-gradient(...)`) over `#0B1220` dark navy.
   - Displays drifted role `Full-Stack Developer & Backend Engineer` and includes location (`New Delhi`).
   - Renders 8 tiny stack pills that become illegible when scaled down to `300 px` wide (`og-home-300w.png`).
   - Lacks a vector architecture motif communicating how systems are built.
2. **Favicon & Manifest:**
   - Static files exist in `public/` (`favicon.svg`, `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `favicon-48x48.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `manifest.json`), alongside `app/icon.png` and `app/apple-icon.png` — split across `public/` and `app/` without a single App Router `app/icon.svg` + `app/manifest.ts` source.
   - `app/layout.tsx:98` sets a single `themeColor: "#0B1220"` rather than per-scheme `theme-color` (`#000000` dark / `#FFFFFF` light).

---

## C. Design System Audit

- **Current Palette (`styles/tokens.css`):**
  - Dark mode uses navy `#0B1220` canvas / `#101A2E` surface-1 / `#16233B` surface-2 with cyan accent `#38D0F0`.
  - Light mode uses `#F4F7FB` canvas / `#FFFFFF` surface-1 / `#0369A1` accent.
- **Visual Defects Observed in Baseline Screenshots:**
  1. `docs/baseline/home-375-dark.png` & `home-1440-light.png`: `TypedRole` renders a single letter `"F"` on initial paint before hydration/typing completes.
  2. `docs/baseline/home-1440-light.png`: The `New Delhi · 00:16 IST` overlay badge at the bottom-right of the portrait has dark text over a dark jacket, failing visual legibility.
  3. Generic AI-template patterns present: radial cyan glows (`Hero.tsx` / `opengraph-image.tsx`), backdrop blur on large areas, decorative `HeroSvgTrace` hydration, and `handleMouseMove` portrait tilt running `setTiltStyle` on every pointer move.

---

## D. Responsive Audit (`docs/baseline` Matrix)

| Viewport | `overflowX` | Elements `< 44×44 px` | Elements `< 14 px` |
| :--- | :--- | :--- | :--- |
| `320×568` | `false` | `47` | `338` |
| `360×640` | `false` | `48` | `338` |
| `390×844` | `false` | `54` | `338` |
| `768×1024` | `false` | `55` | `345` |
| `1024×768` | `false` | `62` | `351` |
| `1440×900` | `false` | `62` | `351` |
| `1920×1080` | `false` | `62` | `351` |
| `844×390` (landscape) | `false` | `55` | `345` |

- **Findings:** Zero horizontal overflow on `/`, **but** 47–62 interactive elements fall below the `44×44 px` tap-target minimum and 338–351 text elements render below `14 px` (body minimum should be `16 px` on mobile, labels `12 px` minimum). Architecture diagrams need an explicit vertical stacked flow on mobile so nodes and edge labels never clip.

---

## E. SEO & Performance Audit

- `www.bistrajendra.com.np` canonical and `next.config.ts` redirects are configured; `robots.ts` and `sitemap.ts` exist.
- `app/layout.tsx` JSON-LD `Person`, `WebSite`, `ProfilePage`, `FAQPage`, and `ItemList` exist, **but** currently pull from mixed sources (`SITE_DESCRIPTION`, `PERSONAL`, `PROJECTS`, hardcoded `knowsAbout` and `alumniOf`) instead of a single config.
- Mobile LCP on `/` is `2411.1 ms` (above `<= 2000 ms` target), driven in part by client hydration of `HeroSvgTrace`, `TypedRole`, and portrait preload/sizing.

---

## F. Case-Study Depth & Truth Policy Audit

| Project | Current Overclaims / Banned Terms Found | Required Honest Rewrite |
| :--- | :--- | :--- |
| **Nexus AI Workspace** | `Enterprise`, `Enterprise Multimodal AI Workspace`, `Nexus Reasoner` (unexplained label) | Plain engineering title/summary; verify what `Nexus Reasoner` maps to in the repo or use plain model names |
| **DevGuard AI** | `Autonomous`, `Zero-Trust`, `Eliminates prompt-injection bypasses`, `Cryptographic nonces`, `zero-downtime` | Describe nonce delimiting + Zod validation precisely as reducing injection risk; remove `Autonomous` and `Zero-Trust` |
| **Sovereign** | Cleanest of the three, `app_user` scoping present; `proofPoints` slightly exceeds 45-word Problem budget | Tighten to strict 45-word Problem, 20-word-per-step flow, and keep `In Development` |

---

## G. AI Assistant Audit (`app/api/chat/route.ts`, `lib/portfolio-context.ts`)

- **Context Source:** `PORTFOLIO_CONTEXT` in `lib/portfolio-context.ts` is **hand-written**, not generated from a single config (`src/config/portfolio.ts`), causing role-label drift (`Full-Stack Developer & Backend Engineer`).
- **Rate Limiting:** Enforces `checkRateLimit('chat', ip, 30, '1 h')` with Upstash Redis + in-memory fallback (`429` + `Retry-After`).
- **Guardrails:** Needs strict config-derived context generation and 10 golden-question tests verifying it never invents claims outside the config.

---

## Prioritized Fix List

### P0 — Truthfulness, Single Source of Truth, and Broken First-Paint UX
1. Create `src/config/portfolio.ts` with Zod validation as the single source of truth; enforce `Full-Stack Software Engineer` everywhere and add `scripts/check-sync.mjs` + Vitest sync + 10 AI golden-question tests.
2. Remove all banned terms (`zero-trust`, `eliminates`, `zero-downtime`, `enterprise`, `autonomous`, `cryptographic` for delimiters, `Senior ... Engineer` in OpenAPI example) and verify/replace `Nexus Reasoner`.
3. Fix `TypedRole` first-paint `"F"` bug and portrait IST badge contrast over dark clothing.

### P1 — Brand Identity, OLED Design System, and Mobile-First Responsive
4. Rebuild `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png`, `app/manifest.ts`, and `opengraph-image` / `twitter-image` (no glows, no location, no photo, vector architecture motif, readable at `300 px`).
5. Apply true OLED `#000000` dark / `#FFFFFF` light tokens with `>= 4.5:1` contrast, remove neon glows & backdrop-blur-on-large-areas, and set per-scheme `theme-color`.
6. Enforce `>= 44×44 px` tap targets, `16 px` mobile body / `12 px` min labels, and vertical stacked architecture flows on small screens.

### P2 — Case-Study Discipline, SEO & Performance Polish
7. Standardize all 3 case studies to 45-word Problem, 20-word flow steps, SHA-pinned Evidence, and Known limitations backed by `docs/CLAIMS_LEDGER.md`.
8. Drive all JSON-LD, `llms.txt`, `sitemap.ts`, and metadata from `src/config/portfolio.ts` and bring mobile LCP on `/` to `<= 2000 ms`.
