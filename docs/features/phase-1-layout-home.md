# Phase 1: Layout, Navigation & Home Page

## What Was Built

- **Global Header, Mega-Menu & Mobile Drawer (`src/components/layout/`):**
  - Sticky `Header` (`Header.tsx`) that shrinks cleanly on scroll (`h-20` -> `h-16`) with primary links in exact brief order: `What We Source`, `Services`, `Industries`, `Why India`, `How We Work`, `Insights`, plus RFQ basket count badge (`RFQ [count]`) and orange `Submit RFQ` CTA.
  - `MegaMenu.tsx`: keyboard-operable dropdown (click or hover, closes on `Escape` or outside click) covering the 8 component families, 4 services, and 6 industries.
  - `MobileNav.tsx`: full-screen mobile navigation drawer (`role="dialog" aria-modal="true"`) with collapsible accordions for categories, services, and industries.
  - `StickyRfqBar.tsx`: mobile-only sticky bottom action bar showing live RFQ basket count and `Submit RFQ` button (auto-hidden on `/submit-rfq*`).
  - `Footer.tsx`: 4-column Blueprint footer with all 8 category links, platform routes, legal links (`/privacy`, `/terms`, `/confidentiality`), confidential-by-default notice, contact visibility gated by `siteConfig.contact`, and image copyright line.

- **RFQ Basket Store (`src/lib/rfq/basket-store.ts`, `src/components/features/AddToRfqButton.tsx`):**
  - Zustand store with SSR-safe `localStorage` persistence (`sii-rfq-basket-v1`) and hydration-safe `useBasketCount()` hook.
  - `AddToRfqButton` toggles category items in the basket and triggers accessible toast notifications via `<ToastViewport />`.

- **Home Page (`src/app/page.tsx`) & Hero Schematic (`src/components/features/HeroBlueprintDrawing.tsx`):**
  - Implemented all 9 Home sections from Section 7:
    1. Hero with `<BlueprintGrid />`, `<HeroBlueprintDrawing />`, primary `Submit RFQ` CTA, and secondary `Explore What We Source` CTA.
    2. Trust Strip rendering verified metrics from `siteConfig.trust` when present, falling back to 4 process safeguards (`Drawing-first quoting`, `Supplier audit & qualification`, `Pre-shipment inspection`, `Confidential by default`).
    3. What We Source 8-category card grid using `<SmartImage />` placeholders, `<PartLabel />`, `Explore` links, and `Add to RFQ` buttons.
    4. How It Works 4-step drafting-paper section (`#F4F1EA`) with `<DimensionLine />` separator.
    5. Industries Strip covering 6 heavy sectors.
    6. Machine Anatomy Explorer static teaser preview (interactive version planned for Phase 6).
    7. Why India 3-column summary highlights (without unverified statistics).
    8. Latest Insights section (automatically hidden when 0 published MDX files exist).
    9. Final confidential RFQ CTA band.
  - Added custom Blueprint `src/app/not-found.tsx` and placeholder stubs for downstream routes (`src/components/layout/RouteStub.tsx`) so all navigation and footer links resolve cleanly.

## How to Test

1. Run `pnpm lint && pnpm typecheck && pnpm build`.
2. Start production server (`pnpm start -p 3102`) and visit `/` at `360px`, `768px`, and `1280px` — confirm zero horizontal overflow, zero broken images, and zero console/network errors.
3. Click `What We Source`, `Services`, and `Industries` in the desktop header to verify mega-menu open/close (`Escape` + outside click).
4. Click `Add to RFQ` on a category card on `/` and confirm the header `RFQ` badge increments and persists across page reloads.

## Known Gaps (Planned for Subsequent Phases)

- `/what-we-source` and `/what-we-source/[category]` currently render stubs and will be replaced by full data-driven templates in Phase 2.
- Services, Industries, Why India, How We Work, About, Contact, and Legal pages render stubs and will be built out in Phase 3.
- `/submit-rfq` form, file uploads, and API routes will be implemented in Phase 4.
- `/insights` MDX articles and interactive Phase 6 diagrams will follow in Phases 5 and 6.

