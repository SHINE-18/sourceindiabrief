# Phase 7: SEO, Security Headers, QA & Launch Readiness

## What Was Built

- **SEO, Metadata & Structured Data:**
  - `src/app/sitemap.ts`: dynamically generates `/sitemap.xml` covering all core routes, 8 categories, 4 services, 6 industries, and published insights.
  - `src/app/robots.ts`: serves `/robots.txt` allowing public pages and disallowing `/api/`, `/submit-rfq/success`, and `/design-system`.
  - `src/app/opengraph-image.tsx`: generates a Blueprint-styled `1200×630` OpenGraph PNG card (`SII-DWG-01`).
  - `src/app/layout.tsx`: tightened page `<title>` defaults and per-route titles (28–59 chars) and meta descriptions (83–149 chars), added canonical alternates, Twitter/OG cards, and root `Organization` JSON-LD.

- **Consent-Gated Analytics (`src/lib/analytics/events.ts`, `src/components/features/AnalyticsProvider.tsx`, `src/components/features/TrackEventOnMount.tsx`, `src/components/features/TrackedDownloadLink.tsx`):**
  - Loads Plausible Analytics strictly when `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` is configured and the visitor selected `Accept Analytics` (`sii-cookie-consent-v1 === "accepted"`).
  - Wired all 7 tracking events (`rfq_start`, `rfq_step_complete`, `rfq_submit`, `basket_add`, `category_view`, `download_click`, `newsletter_signup`).

- **Security Headers & Error Boundaries (`next.config.ts`, `src/app/error.tsx`, `src/app/global-error.tsx`):**
  - Added `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and `Strict-Transport-Security` headers.
  - Added Blueprint `error.tsx` and `global-error.tsx` fallback error boundaries alongside `not-found.tsx`.
  - Configured Zod v4 (`z.config({ jitless: true })`) in `src/lib/rfq/schema.ts` and `ContactForm.tsx` to avoid CSP `new Function` eval probes.

- **Performance & Accessibility Tuning:**
  - Converted `HeroBlueprintDrawing` and `DimensionLine` to zero-JS CSS stroke-draw Server Components (`@keyframes blueprint-line-draw` with `prefers-reduced-motion` support), bringing Home mobile Lighthouse Performance to `100`.
  - Removed `<Suspense>` layout shift on `/submit-rfq` by hydrating `?category=` inside `RfqForm` mount effect, eliminating CLS (`0.35 -> 0.000`).
  - Separated `<GalleryLightbox />` accessible button overlay from SVG placeholder label text to satisfy `label-content-name-mismatch`.

- **Launch Readiness (`docs/LAUNCH_CHECKLIST.md`):**
  - Documented domain/DNS setup, `.env.example` production variables, `supabase/schema.sql` execution, Resend domain verification, image placeholder replacement, `DRAFT_COPY` sign-off items, and complete `TODO_CONFIRM` grep audit.

## Verified Checks (Production Build `pnpm build` + `pnpm start`)

- `pnpm lint` (`eslint`): passed with 0 errors and 0 warnings.
- `pnpm typecheck` (`tsc --noEmit`): passed with 0 errors.
- `pnpm build`: generated all 44 routes cleanly.
- **Broken-link crawl & headers (`qa_phase7.mjs`):** 33 unique internal links verified HTTP `200`; CSP, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `HSTS`, `/sitemap.xml`, `/robots.txt`, and `/opengraph-image` verified; zero horizontal overflow or console errors at `360px`, `768px`, `1280px`, and `1920px`.
- **Mobile Lighthouse scores (`lighthouse` CLI v13.6.0 against local `next start`):**
  - Home (`/`): Performance `100`, Accessibility `100`, Best Practices `100`, SEO `100`
  - Category (`/what-we-source/castings-forgings`): Performance `100`, Accessibility `100`, Best Practices `100`, SEO `100`
  - Submit RFQ (`/submit-rfq`): Performance `99`, Accessibility `100`, Best Practices `100`, SEO `100`
  - Insights (`/insights`): Performance `99`, Accessibility `100`, Best Practices `100`, SEO `100`

## Known Gaps Before Live Production Cutover

- Vercel preview/production deployment and custom domain DNS cutover remain pending user Vercel project connection and `.env` credentials (`SUPABASE_*`, `RESEND_API_KEY`, `TURNSTILE_*`).
- `src/content/site-config.ts` `TODO_CONFIRM` contact/trust values remain `null` until supplied by the client.

