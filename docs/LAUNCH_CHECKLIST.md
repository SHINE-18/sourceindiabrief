      # sourceinindia.in Launch Checklist

Complete every item below before pointing production DNS and advertising the live site.

---

## 1. Domain, DNS & Hosting (Vercel)

- [ ] Connect this repository to a Vercel project (`Framework Preset: Next.js`, `Install Command: pnpm install`, `Build Command: pnpm build`).
- [ ] Add custom domain (`sourceinindia.in` + `www.sourceinindia.in` redirect) under **Vercel → Settings → Domains**.
- [ ] Configure apex `A` record (`76.76.21.21` or Vercel-assigned anycast) and `www` `CNAME` (`cname.vercel-dns.com`).
- [ ] Verify HTTPS TLS certificate issuance and test HSTS (`Strict-Transport-Security`) header on live domain.
- [ ] Set `NEXT_PUBLIC_SITE_URL=https://sourceinindia.in` in Vercel Production Environment Variables.
- [ ] Confirm `/design-system` returns `404`, `/sitemap.xml` and `/robots.txt` return `200`, and `/opengraph-image` renders cleanly.

---

## 2. Environment Variables (`.env.example`)

Configure all secrets in Vercel Production & Preview Environments (never commit `.env.local` or secrets to git):

| Variable | Purpose | Required for Prod |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical base URL (`https://sourceinindia.in`) | Yes |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Plausible site domain (only loads after cookie consent) | Optional |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile public site key | Yes |
| `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile server secret key | Yes |
| `SUPABASE_URL` | Supabase project URL (`https://<ref>.supabase.co`) | Yes |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only service role key (bypasses RLS strictly in API routes) | Yes |
| `RESEND_API_KEY` | Resend transactional email API key | Yes |
| `RFQ_NOTIFY_EMAIL` | Internal sourcing inbox receiving RFQ & contact alerts | Yes |
| `RFQ_FROM_EMAIL` | Verified sender address on Resend domain (`noreply@sourceinindia.in`) | Yes |
| `RESEND_AUDIENCE_ID` | Optional Resend Audience ID for Insights newsletter signups | Optional |

---

Set RFQ_NOTIFY_EMAIL privately on the hosting server. Configure hello@sourceinindia.in as a forwarding alias to that inbox at the mail provider. Send replies through the public alias to keep the destination private. Test direct mail, buyer replies and form notifications separately.

## 3. Supabase & Resend Setup

1. Create a dedicated Supabase project.
2. Open **Supabase SQL Editor** and execute `supabase/schema.sql`:
   - Creates `public.rfq_submissions` with Row Level Security enabled and `anon`/`authenticated` access revoked.
   - Creates the private `rfq-files` Storage bucket (`public = false`, `50 MB` file cap).
3. Verify `next.config.ts` CSP `connect-src` matches your Supabase project URL (`https://*.supabase.co`).
4. In **Resend**, verify DKIM/SPF/DMARC DNS records for your sending domain (`sourceinindia.in`) before setting `RFQ_FROM_EMAIL`.
5. Run an end-to-end live preview submission on `/submit-rfq` with a real `.step` or `.pdf` file and verify:
   - File uploads directly to private `rfq-files` bucket.
   - Record appears in `rfq_submissions` with `ip_hash` (not raw IP).
   - Internal notification email arrives with 7-day signed download URL.
   - Buyer auto-confirmation email arrives with `SII-RFQ-YYYYMMDD-XXXX` reference.

---

## 4. Replacing Blueprint Placeholders with Real Assets

- Follow `docs/IMAGE_GUIDE.md` for all **32 category photographs** (`8 × hero.webp` at `2400×1600`, `24 × gallery-1..3.webp` at `1200×900`).
- Place WebP/AVIF files into `public/images/categories/<slug>/` — `<SmartImage />` detects them automatically with zero code changes.
- Optionally add downloadable PDFs if verified:
  - `public/downloads/sample-inspection-report.pdf`
  - `public/downloads/supplier-audit-checklist.pdf`
  (Buttons on `/how-we-work` automatically appear once files exist.)
- Update `<Logo />` in `src/components/ui/Logo.tsx` when an official vector brand mark is finalised.
- Review `IMAGE_PROTECTION_ENABLED` in `src/lib/image-protection.ts` (`true` by default; deterrents discourage casual saving while screenshots/DevTools remain inherently possible).

---

## 5. Content & Legal Sign-Off Checklist (`DRAFT_COPY`)

- [ ] **Categories (`src/content/categories.ts`):** Engineer review of sub-products, indicative ASTM/EN material references, inspection steps, and all 32 category FAQs.
- [ ] **Services (`src/content/services.ts`):** Commercial and QA review of all 4 service tracks, deliverables, and FAQs.
- [ ] **Industries (`src/content/industries.ts`):** Engineering review of equipment lists, wear parts, and failure modes across all 6 sectors.
- [ ] **Process & Why India (`src/app/how-we-work/page.tsx`, `src/app/why-india/page.tsx`):** Sign off on 9-step sequence, 5-gate funnel, communication cadence, and honest risk mitigations.
- [ ] **Legal Pages (`src/app/privacy/page.tsx`, `src/app/terms/page.tsx`, `src/app/confidentiality/page.tsx`):** Legal counsel review and approval of privacy, terms, IP/drawing retention, and NDA workflows.
- [ ] **Insights (`content/insights/*.mdx`):** Technical review of the 8 seeded `.mdx` drafts; flip `status: "draft"` to `status: "published"` per article as approved.

---

## 6. `TODO_CONFIRM` Report (Generated via Grep)

Run `Select-String` / `rg -n "TODO_CONFIRM" src content` before launch to confirm zero unresolved placeholders remain:

- `src/content/site-config.ts:6` — Config contract docblock (`TODO_CONFIRM` items hidden when `null` / `[]`)
- `src/content/site-config.ts:13` — `contact.email: hello@sourceinindia.in` (`TODO_CONFIRM`)
- `src/content/site-config.ts:14` — `contact.phone: null` (`TODO_CONFIRM`)
- `src/content/site-config.ts:15` — `contact.whatsapp: null` (`TODO_CONFIRM`)
- `src/content/site-config.ts:16` — `contact.address: null` (`TODO_CONFIRM`)
- `src/content/site-config.ts:17` — `contact.calendarUrl: null` (`TODO_CONFIRM`)
- `src/content/site-config.ts:20` — `trust.yearsExperience: null` (`TODO_CONFIRM`)
- `src/content/site-config.ts:21` — `trust.qualifiedSuppliers: null` (`TODO_CONFIRM`)
- `src/content/site-config.ts:22` — `trust.countriesServed: null` (`TODO_CONFIRM`)
- `src/content/site-config.ts:23` — `trust.certifications: []` (`TODO_CONFIRM`)
- `src/content/site-config.ts:26` — `social.linkedin: null` (`TODO_CONFIRM`)
- `src/content/site-config.ts:28` — `rfqSlaText: null` (`TODO_CONFIRM`)
- `src/app/about/page.tsx:20` — `teamMembers` slot hidden until client supplies verified bios (`TODO_CONFIRM`)
- `src/components/features/ClusterMap.tsx:23` — `indiaClusters` regional nodes & capabilities (`TODO_CONFIRM` against real supplier network)
- `src/app/why-india/page.tsx:16` — Indicative regional cluster copy note (`TODO_CONFIRM`)
- `src/content/categories.ts:780` — Electrical & Automation destination-market compliance capabilities (`TODO_CONFIRM`)
- `src/content/categories.ts:870` — Electrical & Automation regional grid/compliance FAQ note (`TODO_CONFIRM`)

