# Phase 5: Insights MDX Pipeline, Articles & Newsletter

## What Was Built

- **MDX Loader & Heading Extractor (`src/lib/insights.ts`):**
  - Parses `content/insights/*.mdx` using `gray-matter`, computes estimated reading time, extracts `h2`/`h3` headings for automatic Table of Contents links (`extractHeadings()`), and enforces `status === "published"` in production while surfacing drafts (`DEV DRAFT`) in development mode only.

- **8 Technical & Sourcing Seed Articles (`content/insights/*.mdx`):**
  - Seeded all 8 articles as `status: "draft"` (`~700` words each, `DRAFT_COPY`):
    1. *High-Chrome Iron vs Manganese Steel for Crusher Wear Parts* (`Technical`)
    2. *Rubber vs Polyurethane vs UHMWPE Liners: Where Each Wins* (`Technical`)
    3. *How to Prepare a Casting Drawing for Accurate Supplier Quotes* (`Technical`)
    4. *How to Audit an Indian Foundry Before Your First Order* (`Sourcing Guides`)
    5. *Incoterms for Machined Parts: FOB, CIF, DDP in Practice* (`Sourcing Guides`)
    6. *Build-to-Print from India: Protecting Your IP* (`Sourcing Guides`)
    7. *Pre-Shipment Inspection Checklist for Castings and Fabrications* (`Sourcing Guides`)
    8. *Reading Steel and Scrap Price Moves in Casting Quotes* (`Market Intelligence`)

- **Insights Listing, Article Template & RSS Feed:**
  - `/insights` (`src/app/insights/page.tsx` + `InsightsListingClient.tsx`): category filter (`All`, `Technical`, `Sourcing Guides`, `Market Intelligence`), live title search, reading times, and clean production fallback when 0 posts are published yet.
  - `/insights/[slug]` (`src/app/insights/[slug]/page.tsx`): server-rendered MDX via `next-mdx-remote/rsc`, anchored Table of Contents sidebar, tags, author/date metadata, related RFQ CTA, footer `<NewsletterForm />`, and valid `Article` + `BreadcrumbList` JSON-LD.
  - `/insights/feed.xml` (`src/app/insights/feed.xml/route.ts`): valid RSS 2.0 XML feed serving published articles only.

- **Newsletter Endpoint (`src/app/api/newsletter/route.ts`, `src/components/features/NewsletterForm.tsx`):**
  - Validates subscriber email with Zod and records subscribers via Resend Audiences API (or notification email) when `RESEND_API_KEY` is configured, falling back cleanly to mock mode in development.

## How to Test

1. Run `pnpm lint && pnpm typecheck && pnpm build`.
2. Start production server (`pnpm start`) and confirm `/insights` hides all `status: "draft"` posts, draft article URLs return `404`, `/insights/feed.xml` returns HTTP `200` XML, and `POST /api/newsletter` validates emails cleanly.
3. Start development server (`pnpm dev`), open `/insights`, verify all 8 draft articles appear with `DEV DRAFT` badges, test category filtering and title search, and open an article to inspect MDX formatting, Table of Contents anchor links, and `Article` JSON-LD.
4. Change `status: "draft"` to `status: "published"` in any `.mdx` frontmatter to publish an article to Home, Category pages, `/insights`, and RSS.

