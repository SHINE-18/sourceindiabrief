# Phase 0: Setup & Blueprint Design System

## What Was Built

- **Project Scaffold & Tooling:**
  - Next.js `16.4.6` (App Router, TypeScript strict), `pnpm`, Tailwind CSS v4, ESLint (`eslint-config-next` + `eslint-config-prettier`), and Prettier (`.prettierrc`).
  - Added `typecheck`, `format`, and `format:check` scripts to `package.json`.
  - Added `.env.example` (Section 13 environment variables) and `vercel.json` (`cleanUrls: true` + image security headers).
  - Configured `next.config.ts` with AVIF/WebP image format support, `poweredByHeader: false`, and `Cross-Origin-Resource-Policy: same-site` for `/images/*`.

- **Blueprint Design Tokens & Typography (`src/app/globals.css`, `src/app/layout.tsx`):**
  - CSS variables for dark drafting surfaces (`--ink: #0B1220`, `--ink-2: #111A2E`, `--ink-3: #1A2540`, `--text: #E6EDF5`, `--steel: #9FB3C8`) and light drafting paper surfaces (`--paper: #F4F1EA`, `--paper-2: #EAE5DA`, `--paper-ink: #101828`, `--paper-steel: #445063`).
  - Accent variables (`--accent: #FF6B1A`, `--accent-2: #4FC3F7`, plus high-contrast paper variants `--accent-paper` and `--accent-2-paper`), small technical radii (`2px–6px`), `.blueprint-grid-dark`, `.blueprint-grid-paper`, `.section-cut-hatch`, and accessible `:focus-visible` cyan rings.
  - Loaded `Space Grotesk` (500/600/700), `Inter` (400/500/600), and `JetBrains Mono` (400/500/600) via `next/font/google`.

- **Blueprint Components (`src/components/blueprint/`) & UI Primitives (`src/components/ui/`):**
  - `<BlueprintGrid />`, `<DimensionLine />` (scroll line-draw respecting `prefers-reduced-motion`), `<PartLabel />`, `<SectionCut />`, `<CornerMarks />`.
  - `<SmartImage />` + `<SmartImageView />` backed by `hasPublicAsset()` (`src/lib/media.ts`): renders `next/image` when an asset exists under `/public`, or renders an inline Blueprint SVG technical plate in the exact aspect ratio without issuing 404 requests.
  - Modular baseline image protection (`src/lib/image-protection.ts`, `src/styles/image-protection.css`, `<ImageProtectionGuard />`) controlled by `IMAGE_PROTECTION_ENABLED`.
  - `<Logo />`, `<Button />`, `<ButtonLink />`, `<Card />`, `<SpecTable />`, `<Accordion />`, `<Tabs />`, `<Tag />`, and `<ToastViewport />`.

- **Content Config, Types & Dev Showcase:**
  - `src/content/site-config.ts` with all unverified commercial/contact/trust fields set to `null` / `[]` (`TODO_CONFIRM`).
  - `src/content/types.ts` defining interfaces for Categories, Services, Industries, Process stages, Insights, RFQ, and Basket state.
  - `src/app/design-system/page.tsx` (renders in development, returns `404` via `notFound()` in production builds).
  - `docs/IMAGE_GUIDE.md` documenting all 32 category image slots (`hero.webp` 3:2 + `gallery-1..3.webp` 4:3) and zero-code-change replacement.

## Decisions & Notes

- Disabled Next.js 16 experimental `cacheComponents` flag in `next.config.ts` so standard static generation (`generateStaticParams`) and synchronous `fs.existsSync` checks inside `<SmartImage />` execute deterministically without PPR streaming boundaries.
- Added high-contrast paper-surface accent variants (`--accent-2-paper: #0369A1`, `--accent-paper: #C2410C`) so links and dimension labels on `#F4F1EA` meet WCAG AA contrast.

## How to Test

1. Run `pnpm lint && pnpm typecheck && pnpm build` — confirm zero lint/TS/build errors.
2. Run `pnpm dev` and visit `http://localhost:3000/design-system` — inspect all color swatches, dark/paper surfaces, `<SmartImage />` SVG placeholders, `<SpecTable />`, `<Accordion />`, and `<Tabs />` keyboard navigation (`ArrowLeft`/`ArrowRight`).
3. Run `pnpm start` after `pnpm build` and confirm `/design-system` returns 404 in production mode.

## Known Gaps (Planned for Subsequent Phases)

- Full site navigation (`Header`, `MegaMenu`, `MobileNav`, `Footer`, `StickyRfqBar`) and full Home page sections will be built in Phase 1.
- Category, Service, Industry, and MDX Insight seed data will be populated in Phases 2, 3, and 5.

