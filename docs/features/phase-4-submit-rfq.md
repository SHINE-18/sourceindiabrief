# Phase 4: Submit RFQ & Basket Integration

## What Was Built

- **Validation Schemas & Limits (`src/lib/rfq/schema.ts`):**
  - Enforces accepted extensions (`pdf`, `dwg`, `dxf`, `step`, `stp`, `iges`, `igs`, `zip`, `png`, `jpg`), `50 MB` max per file, `10` max files, `100 MB` max total size, plus required buyer, requirement, and consent fields across UI and server routes.

- **Database & Storage Schema (`supabase/schema.sql`):**
  - Defines `public.rfq_submissions` matching the Section 8 column specification (`reference`, `basket`, `files`, `nda_requested`, `consent`, `status`, `ip_hash`).
  - Enables Row Level Security and revokes `anon`/`authenticated` table permissions so only service-role server routes write RFQ records.
  - Creates private `rfq-files` storage bucket (`public: false`, 50 MB limit).

- **API Routes & Adapters (`src/app/api/rfq/`, `src/lib/rfq/`):**
  - `POST /api/rfq/upload-url`: validates file metadata and returns signed private Supabase Storage upload URLs (or mock upload descriptors when `SUPABASE_*` env vars are omitted).
  - `POST /api/rfq`: validates form data with Zod, verifies Cloudflare Turnstile via `verifyTurnstileToken()` when `TURNSTILE_SECRET_KEY` is set, hashes client IP via SHA-256 (`hashIpAddress`) and enforces 5 submissions/hour rate limit, generates unique reference `SII-RFQ-YYYYMMDD-XXXX`, persists to Supabase (or mock adapter), generates 7-day signed download links for attached files, and sends internal + buyer confirmation emails via `sendEmailWithAdapter()`.

- **3-Step RFQ UI & Quality Meter (`src/components/features/RfqForm.tsx`, `src/components/features/RfqQualityMeter.tsx`, `src/components/features/TurnstileWidget.tsx`):**
  - Step 1 (`About You`), Step 2 (`Requirement` with `?category=` pre-selection and editable `Items from RFQ Basket`), and Step 3 (`Drawings, NDA & Confirmation` with per-file upload progress, remove/retry, confidentiality notice, NDA checkbox, consent checkbox, and Turnstile).
  - Automatic text-field draft autosave in `localStorage` (`sii-rfq-draft-v1`, excluding file contents).
  - Informational right-rail `<RfqQualityMeter />` (`Complete RFQs are quoted faster`).
  - Success route `/submit-rfq/success?ref=...` displaying reference, 3 next steps, `/how-we-work` link, and conditional `siteConfig.rfqSlaText`.

## How to Test

1. Run `pnpm lint && pnpm typecheck && pnpm build`.
2. Verify `/api/rfq/upload-url` rejects `.exe` files, files > 50 MB, and combined batches > 100 MB with HTTP `400`, while accepting `.step`/`.pdf`.
3. Queue a category via `Add to RFQ` (e.g. on `/what-we-source/castings-forgings`), navigate to `/submit-rfq?category=precision-machining`, complete all 3 steps, and verify redirect to `/submit-rfq/success?ref=SII-RFQ-...` with the basket cleared.
4. Confirm `/api/rfq` returns HTTP `429` once 5 submissions/hour from the same IP hash are reached.

## Known Gaps (Planned for Subsequent Phases)

- Production environments require setting `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `RFQ_NOTIFY_EMAIL`, `RFQ_FROM_EMAIL`, and Turnstile keys; until set, server routes run cleanly in mock adapter mode.

