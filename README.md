# MG Laboratories

Marketing website for **MG Laboratories** — a pharmaceutical company developing scientifically formulated products across mother & child health, respiratory care, and general wellness.

## Stack

- **Next.js 16** (App Router, static export) · **React 19** · **TypeScript**
- **Tailwind CSS v4** (CSS-first config) · **shadcn/ui** (radix-nova) · **Radix UI**
- **motion** (Framer) for animation · **react-hook-form** + **zod** for the contact form
- **pnpm** package manager
- **Vitest** + Testing Library (unit) · **Playwright** + axe-core (e2e) · **Lighthouse CI**
- Deployed as a static export to **GitHub Pages**

## Local development

```bash
pnpm install
pnpm generate:assets   # generate icons + OG image (sharp)
pnpm dev
```

Open http://localhost:3000 (or the basePath shown in the console).

## Verification

```bash
pnpm lint        # ESLint (flat config)
pnpm typecheck   # tsc --noEmit
pnpm test        # Vitest unit tests
pnpm test:e2e    # Playwright (mobile/tablet/desktop) — starts dev server automatically
pnpm build       # static export to ./out (regenerates assets via prebuild)
```

## Project structure

```
src/
├── app/
│   ├── (site)/            # route group: shared header/footer
│   │   ├── page.tsx       # Home
│   │   ├── about/
│   │   ├── products/      # catalogue + [slug] detail (statically generated)
│   │   └── contact/
│   ├── layout.tsx         # root: fonts, metadata, MotionConfig
│   ├── globals.css        # Tailwind v4 + design system
│   ├── not-found.tsx · manifest.ts · robots.ts · sitemap.ts
├── components/            # feature sections + ui/ (shadcn) + motion/
├── content/               # site.ts + products.ts (source of truth for copy/data)
├── lib/                   # utils, base-path, contact, motion, structured-data, seo
└── test/                  # vitest setup
```

## Content

All copy and product data are strongly-typed TypeScript in `src/content/`:

- `site.ts` — `siteConfig` (name, domain, email, phone, address), navigation, values, directors, partners, FAQ.
- `products.ts` — the product catalogue.

Brand specifics are placeholders — update `siteConfig` in `src/content/site.ts` before launch.

## SEO

- Hand-rolled Next.js Metadata API (`src/lib/seo.ts`) per page.
- `sitemap.ts` (all routes + products) and `robots.ts` (with AI-crawler allowlist).
- JSON-LD structured data (`src/lib/structured-data.ts`): Organization, WebSite, BreadcrumbList, Product, ItemList, FAQPage.
- `public/llms.txt` for LLM readability.
- Static `public/opengraph-image.png`.

## Deployment (GitHub Pages)

1. In repo **Settings → Pages**, set the source to **GitHub Actions**.
2. Push to `main`. The `deploy-pages.yml` workflow runs lint → typecheck → test → build → deploy.
3. For a custom apex domain, set the repo variable `PAGES_CUSTOM_DOMAIN=true`.
   Leave it unset to deploy under `/<repo-name>/` (basePath is derived automatically).
4. `NEXT_PUBLIC_BASE_PATH` can override the basePath explicitly if needed.

## Authoritative context

- [`PRODUCT.md`](./PRODUCT.md) — positioning, audience, brand personality.
- [`DESIGN.md`](./DESIGN.md) — the design system.
- [`AGENTS.md`](./AGENTS.md) — notes for AI coding agents (Next.js 16 caveats).
