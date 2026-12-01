# Phase 2: What We Source (8 Category Pages & Directory)

## What Was Built

- **Full Category Seed Data (`src/content/categories.ts`):**
  - Seeded all 8 manufacturing categories (`castings-forgings`, `precision-machining`, `engineered-fabrications`, `hydraulics-pneumatics`, `power-transmission`, `wear-consumables`, `electrical-automation`, `complete-equipment`) with `DRAFT_COPY` engineering copy.
  - Added sub-products, manufacturing process steps, indicative material & standard tables, industry cross-links, inspection checklists, 4 FAQs per category (32 total), and 3:2 / 4:3 image briefs (`hero` + 3 `gallery` items each).
  - Included the neutral 3-way wear-selection guide (`impact` vs `sliding abrasion` vs `corrosive slurry`) on `wear-consumables`, plus process/compliance notes on fabrications, electrical, and complete equipment.
  - Preserved `capabilityRange: null`, `leadTime: null`, and `moq: null` for unverified ranges; electrical destination compliance notes marked `TODO_CONFIRM`.

- **What We Source Index (`src/app/what-we-source/page.tsx`):**
  - Renders the 8-category Blueprint grid with `<SmartImage />` placeholders, `<PartLabel />`, sub-line counts, `Inspect specs` links, `Add to RFQ` basket controls, a drawing-routing helper band (`Not sure which category?`), and an industries cross-link directory.

- **Data-Driven Category Page Template (`src/app/what-we-source/[category]/page.tsx`):**
  - Statically generated via `generateStaticParams()` across all 8 categories with SEO metadata (`"<Title> Sourcing from India | SourceInIndia"`).
  - Implements all 12 Section 7 blocks:
    1. Hero with `<SmartImage />`, `<PartLabel />`, pre-filled `Submit RFQ for <Category>` (`/submit-rfq?category=<slug>`), and `Add to RFQ`.
    2. Ruled sub-product list.
    3. Materials & standards `<SpecTable />` on drafting paper with explicit note: `"Indicative references. Final specifications confirmed per drawing."`
    4. Typical industry application chips linking to `/industries/[slug]`.
    5. Conditional capability range (renders `"Share your drawing for a feasibility check"` card when null).
    6. Numbered manufacturing process sequence.
    7. Quality & inspection checklist + technical notes / wear guide.
    8. Conditional lead time & MOQ block (hidden when null).
    9. Interactive `<GalleryLightbox />` (`src/components/features/GalleryLightbox.tsx`) supporting keyboard `Escape` / `ArrowLeft` / `ArrowRight`.
    10. Accessible `<Accordion />` FAQs + valid `FAQPage` and `BreadcrumbList` JSON-LD.
    11. Related categories + related published Insights (shown when published posts exist).
    12. Desktop `<CategoryStickyBar />` (`src/components/features/CategoryStickyBar.tsx`) revealed via `IntersectionObserver` once the hero scrolls out of view.

## How to Test

1. Run `pnpm lint && pnpm typecheck && pnpm build`.
2. Visit `/what-we-source` and all 8 `/what-we-source/<slug>` routes; verify `FAQPage` JSON-LD and `3:2` / `4:3` Blueprint SVG aspect ratios.
3. On `/what-we-source/wear-consumables`, verify the 3-way wear guide renders and click any gallery tile to open, navigate, and close the Lightbox modal via keyboard.
4. Scroll past the hero on desktop (`1280px`) to verify `<CategoryStickyBar />` appears and `Add to RFQ` updates the basket count.

## Known Gaps (Planned for Subsequent Phases)

- Castings & Forgings process steps currently render as static stages; the interactive scroll-driven `<ProcessVisualiser />` replaces this in Phase 6.
- Real factory photography files are not yet supplied; `<SmartImage />` serves Blueprint placeholders until `.webp` assets are placed under `/public/images/categories/<slug>/`.

