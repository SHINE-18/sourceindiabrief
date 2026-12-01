# Phase 3: Services, Industries, Why India, How We Work, About, Contact & Legal

## What Was Built

- **Services (`src/content/services.ts`, `src/app/services/page.tsx`, `src/app/services/[slug]/page.tsx`):**
  - Overview page + 4 statically generated detail pages (`procurement`, `engineering-support`, `inspection-quality`, `supplier-development`) with `Service` and `BreadcrumbList` JSON-LD, included items, concrete deliverables, persona fit, process steps, FAQ `<Accordion />`, and RFQ CTAs.

- **Industries (`src/content/industries.ts`, `src/app/industries/page.tsx`, `src/app/industries/[slug]/page.tsx`):**
  - Overview page + 6 statically generated sector pages (`mining`, `construction`, `asphalt`, `concrete`, `industrial-processing`, `recycling`) detailing typical equipment, typical parts sourced, common field wear/failure issues, and supplied categories with direct `Add to RFQ` basket integration.

- **Why India (`src/app/why-india/page.tsx`):**
  - Covers industrial depth, engineering standards fluency, landed cost logic, export ports, honest risk-control breakdowns (quality variance, communication, logistics, IP), and indicative regional clusters (`TODO_CONFIRM` pending client confirmation; no unverified statistics published).

- **How We Work (`src/app/how-we-work/page.tsx`):**
  - 9-step vertical timeline (`RFQ` -> `After-sales`), 5-gate supplier qualification SVG funnel (`Documents -> Audit -> Sample -> Trial order -> Ongoing scorecard`), buyer communication cadence block, and conditional download slots checking `/public/downloads/` via `hasPublicDownload()`.

- **About, Contact & Legal (`src/app/about/page.tsx`, `src/app/contact/page.tsx`, `src/app/privacy/page.tsx`, `src/app/terms/page.tsx`, `src/app/confidentiality/page.tsx`):**
  - About page with mission, drawing-first principles, and hidden team slot (`TODO_CONFIRM`).
  - Contact page powered by `<ContactForm />` (`react-hook-form` + `zod`) posting to `/api/contact` using `sendEmailWithAdapter()` (`src/lib/email/resend-adapter.ts`, Resend in production / console mock fallback in dev), displaying contact details and `calendarUrl` only when non-null.
  - Draft legal pages (`Privacy Policy`, `Terms of Use`, `Drawing Confidentiality`) clearly labeled for counsel review prior to launch.
  - Consent-gating `<CookieBanner />` (`src/components/features/CookieBanner.tsx`) mounted in `src/app/layout.tsx`.

## How to Test

1. Run `pnpm lint && pnpm typecheck && pnpm build`.
2. Visit `/services/*`, `/industries/*`, `/why-india`, `/how-we-work`, `/about`, `/contact`, `/privacy`, `/terms`, and `/confidentiality`.
3. Submit invalid and valid payloads on `/contact` — confirm inline Zod validation and `200 { ok: true, mode: "mock" }` response when `RESEND_API_KEY` is omitted.
4. Confirm cookie banner persists choice (`accepted` or `essential`) in `localStorage` under `sii-cookie-consent-v1`.

## Known Gaps (Planned for Subsequent Phases)

- `/why-india` cluster list and `/industries/mining` machine breakdown will be upgraded to interactive `<ClusterMap />` and `<MachineExplorer />` components in Phase 6.
- Optional analytics scripts listening for `sii:consent-updated` will be mounted in Phase 7.

