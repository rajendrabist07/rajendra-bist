# Design System Tokens & WCAG 2.2 Contrast Specification

- **Token Source:** [`styles/tokens.css`](../styles/tokens.css)
- **Tailwind v4 Theme Mapping:** [`styles/globals.css`](../styles/globals.css) (`@theme` maps CSS variables once; zero duplicate color definitions)
- **Verification Script:** `npm run check:contrast` (`58/58` checks passed, `0` failures)

## 1. Surface & Ink Tokens

| Token | Dark Theme | Light Theme | Purpose |
|---|---|---|---|
| `--bg-page` | `#0A0D12` | `#F8FAFC` | Root page canvas |
| `--bg-surface-1` | `#111622` | `#FFFFFF` | Primary cards & panels |
| `--bg-surface-2` | `#161D2B` | `#F1F5F9` | Elevated controls & nested blocks |
| `--bg-surface-3` | `#1E2738` | `#E2E8F0` | Active pills & subtle hover fills |
| `--text-primary` | `#F4F7FA` | `#0F172A` | Headings & primary body copy |
| `--text-secondary` | `#B4C0D4` | `#334155` | Supporting copy & descriptions |
| `--text-tertiary` | `#93A3BD` | `#475569` | Mono metadata & secondary labels |
| `--accent` | `#38BDF8` | `#0369A1` | Interactive links, badges & active borders |
| `--accent-ink` | `#041523` | `#FFFFFF` | Text on solid `--accent` buttons |
| `--status-live` | `#34D399` | `#065F46` | Live deployment indicators |
| `--border-ui` | `#64748B` | `#64748B` | UI control boundaries (>= 3.0:1) |
| `--focus-ring` | `#38BDF8` | `#0369A1` | `:focus-visible` 2px outline |

## 2. Typography, Motion & Theme Persistence
- **Fonts:** Self-hosted `Space Grotesk` (`displayFont`) and `JetBrains Mono` (`monoFont`) via `next/font/local` with `display: "swap"` in `app/layout.tsx` (zero external Google Fonts requests).
- **Motion:** Global `@media (prefers-reduced-motion: reduce)` rule in `styles/globals.css` collapses animations/transitions and disables smooth scroll; `TypedRole` was replaced with static SSR HTML.
- **No-Flash Theme Persistence:** Theme cookie (`rb-theme`) and `localStorage` are applied cleanly before paint via `data-theme` on `<html>`.
- **Clean Surfaces:** Removed unused `.terminal-noise-overlay` and `.ambient-orb-*` glow classes from `styles/globals.css`; no gradient text or particle effects.

## 3. Programmatic Contrast Verification (`npm run check:contrast`)

### Dark Theme (`29/29` passed)
- `text-primary` (`#F4F7FA`) on `bg-page` (`#0A0D12`): **18.10:1** (req >= 4.5:1)
- `text-primary` on `bg-surface-1` / `2` / `3`: **16.81:1** / **15.69:1** / **13.93:1**
- `text-secondary` (`#B4C0D4`) on `bg-page` / `surface-1` / `2` / `3`: **10.59:1** / **9.84:1** / **9.18:1** / **8.15:1**
- `text-tertiary` (`#93A3BD`) on `bg-page` / `surface-1` / `2` / `3`: **7.61:1** / **7.07:1** / **6.60:1** / **5.86:1**
- `accent` (`#38BDF8`) on `bg-page` / `surface-1` / `2` / `3`: **9.08:1** / **8.44:1** / **7.88:1** / **6.99:1**
- `accent-ink` (`#041523`) on `accent` (`#38BDF8`): **8.62:1**
- `status-live` (`#34D399`) on `bg-page` / `surface-1` / `2` / `3`: **10.12:1** / **9.40:1** / **8.78:1** / **7.79:1**
- `border-ui` (`#64748B`) on `bg-page` / `surface-1` / `2` / `3`: **4.09:1** / **3.80:1** / **3.55:1** / **3.15:1** (req >= 3.0:1)

### Light Theme (`29/29` passed)
- `text-primary` (`#0F172A`) on `bg-page` / `surface-1` / `2` / `3`: **17.06:1** / **17.85:1** / **16.30:1** / **14.48:1**
- `text-secondary` (`#334155`) on `bg-page` / `surface-1` / `2` / `3`: **9.90:1** / **10.35:1** / **9.45:1** / **8.40:1**
- `text-tertiary` (`#475569`) on `bg-page` / `surface-1` / `2` / `3`: **7.24:1** / **7.58:1** / **6.92:1** / **6.15:1**
- `accent` (`#0369A1`) on `bg-page` / `surface-1` / `2` / `3`: **5.67:1** / **5.93:1** / **5.42:1** / **4.81:1**
- `accent-ink` (`#FFFFFF`) on `accent` (`#0369A1`): **5.93:1**
- `status-live` (`#065F46`) on `bg-page` / `surface-1` / `2` / `3`: **7.34:1** / **7.68:1** / **7.01:1** / **6.23:1**
- `border-ui` (`#64748B`) on `bg-page` / `surface-1` / `2` / `3`: **4.55:1** / **4.76:1** / **4.34:1** / **3.86:1** (req >= 3.0:1)
