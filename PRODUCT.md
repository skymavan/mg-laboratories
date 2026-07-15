# MG Laboratories — Product Context

## What this is

The marketing website for **MG Laboratories** (`mglaboratories.com`), a pharmaceutical company. It is a statically-exported Next.js site deployed to GitHub Pages.

## Company

MG Laboratories develops scientifically formulated pharmaceutical products across three therapeutic areas:

- **Mother & Child Health** — prenatal nutrition, paediatric vitamins, iron and calcium support.
- **Respiratory Care** — allergy management, airway comfort, cough relief.
- **General Wellness** — daily multivitamins, immune support, recovery and bone health.

Founded in 2021 and headquartered in Hyderabad, Telangana, India.

## Audience

- Healthcare professionals exploring product options for patients.
- Distributors and partner organisations evaluating a pharmaceutical supplier.
- End users seeking trustworthy product and wellness information.

## Brand personality

Trustworthy, clinical, human, and honest. The visual language reads as **clean, calm, and credible** — medical green on white, generous space, clear type. Never flashy, never gimmicky.

## Anti-references

- No neon or high-saturation "tech startup" gradients.
- No fake testimonials, invented certifications, or fabricated metrics.
- No dark, cinematic themes (this is a healthcare brand — clarity wins).
- No cluttered product tables or dense medical jargon walls.

## Site structure

Multi-page App Router under a `(site)` route group with a shared header/footer:

- `/` — Home
- `/about/` — About (story, mission, vision, values, directors, partners)
- `/products/` — Product catalogue (filterable by category)
- `/products/[slug]/` — Individual product detail (statically generated)
- `/contact/` — Contact details + enquiry form (mailto, no backend)

## Content source of truth

All copy and product data live in strongly-typed TypeScript:

- `src/content/site.ts` — company config, navigation, values, directors, partners, FAQ.
- `src/content/products.ts` — the product catalogue.

Brand specifics (domain, email, phone, address) are placeholders in `siteConfig` — swap for real values before launch.

## Accessibility target

WCAG 2.2 AA. Visible focus, ≥4.5:1 text contrast, ≥44px targets, reduced-motion respected, one H1 per page, keyboard-operable navigation.
