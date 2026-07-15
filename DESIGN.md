# MG Laboratories — Design System

Direction: **"Clean Clinical"** — calm, credible, medical-green-on-white. The brand should feel like a trustworthy healthcare partner: generous space, clear typography, and quiet confidence.

## Color (light-only)

All tokens are HSL channel triplets in `src/app/globals.css`.

| Role | Token | HSL | Hex | Usage |
| --- | --- | --- | --- | --- |
| Background | `--background` | `150 40% 99%` | `#f7fbf9` | Page background |
| Foreground | `--foreground` | `195 30% 12%` | `#15252b` | Body text |
| Surface | `--surface` | `150 34% 97%` | `#eef6f1` | Alternating sections |
| Card | `--card` | `0 0% 100%` | `#ffffff` | Cards, inputs |
| Primary / Brand | `--primary` | `156 58% 38%` | `#1f9d6b` | Buttons, links, accents |
| Brand Deep | `--brand-deep` | `168 64% 26%` | `#185e4d` | Headlines on brand, focus |
| Teal | `--teal` | `186 64% 40%` | `#1d9fae` | Secondary accent / gradients |
| Muted | `--muted` | `150 20% 96%` | `#f1f5f3` | Hover surfaces |
| Muted FG | `--muted-foreground` | `195 12% 42%` | `#5b6b72` | Secondary text |
| Border | `--border` | `150 18% 90%` | `#dfe9e3` | Dividers, card outlines |
| Ring | `--ring` | `156 58% 38%` | `#1f9d6b` | Focus rings |

- Brand green = primary actions, links, icon accents, focus.
- Teal = gradient pairing (hero visual, CTA band).
- Brand Deep = on-brand text and eyebrows.
- Destructive (red) reserved for form errors only.
- **WCAG 2.2 AA target** — body text ≥ 4.5:1, large text ≥ 3:1.

## Typography

- **Headings:** Plus Jakarta Sans (`--font-display` → `--font-heading`), weights 600–800, tight tracking (`-0.025em` to `-0.04em`).
- **Body:** Inter (`--font-body` → `--font-sans`), weights 400–600.
- Hero headline: `clamp(2.6rem, 6vw, 4.4rem)`. Page H1: `clamp(2rem, 4.5vw, 3.2rem)`. Section H2: `clamp(1.7rem, 3.2vw, 2.5rem)`.
- Headings use `text-wrap: balance`; body uses `text-wrap: pretty`.

## Layout

- Max content width `--shell: min(76rem, calc(100vw - 2.5rem))`.
- Section rhythm via `.section-pad` (`clamp(3.5rem, 8vw, 7rem)` block padding).
- Alternate surfaces: default background and `.surface-section` (mint).
- Product grid: 1 col mobile → 2 col ≥560px → 3 col ≥920px.
- Value grid: 1 → 2 (≥640px) → 3 (≥980px).
- Header is sticky, `4.5rem`, with backdrop blur.

## Components

- `.product-card` / `.value-card` lift on hover (`translateY` + soft shadow), border shifts to brand.
- `.product-mark` — white pill with brand-deep wordmark inside gradient product imagery.
- `.cta-section` — full-width brand→teal gradient band, white text.
- `.stat-card` — large brand-green value + muted label.
- `.director-avatar` — initials in a brand→teal gradient circle.

## Motion

- Easing: `cubic-bezier(0.16, 1, 0.3, 1)` (`--ease-out`).
- Entrance reveals via `Reveal` / `StaggerGroup` / `StaggerItem`, viewport-triggered once.
- Hover transforms are subtle (≤4px). No parallax.
- `prefers-reduced-motion: reduce` → all animations/transitions neutralized; motion wrappers render static content.

## Imagery

- Product imagery is generated CSS-gradient panels with a wordmark pill (no external photos yet). Swap in real product photography into `public/media/` when available.
- Logo is an inline SVG mark (rounded tile + medical cross). Brand wordmark: "MG **Laboratories**" with green "Laboratories".

## Responsive / a11y

- Validate at 320 / 768 / 1024 / 1440.
- One H1 per page. Skip-link to `#main-content`.
- Visible focus rings. ≥44px touch targets. No horizontal overflow.
