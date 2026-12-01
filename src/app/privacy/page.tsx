import type { Metadata } from "next";
import { BlueprintGrid } from "@/components/blueprint/BlueprintGrid";
import { PartLabel } from "@/components/blueprint/PartLabel";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Draft privacy notice covering enquiry data, RFQ files, and consent-based analytics.",
};

// DRAFT_COPY — flagged for client & legal counsel sign-off prior to launch
export default function PrivacyPage() {
  return (
    <main id="main-content" className="flex-1">
      <section className="relative overflow-hidden border-b border-line-strong py-14 md:py-20">
        <BlueprintGrid variant="dark" />
        <div className="relative mx-auto max-w-[1320px] px-5 sm:px-6 space-y-4">
          <PartLabel code="LEGAL-01" label="DRAFT FOR LEGAL REVIEW" variant="accent" />
          <h1 className="font-display text-4xl font-bold text-text">Privacy Policy</h1>
          <p className="max-w-[65ch] text-sm text-steel">
            Draft policy prepared for legal counsel review before commercial launch.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 sm:px-6 py-14 space-y-6">
        <Card variant="dark" className="max-w-4xl space-y-5 p-7 text-sm leading-relaxed text-steel">
          <div>
            <h2 className="font-display text-lg font-semibold text-text">1. Information Collected</h2>
            <p className="mt-1.5">
              When you submit a contact enquiry or Request for Quotation (RFQ), we collect business
              contact details (name, company, role, work email, country, phone/WhatsApp if
              provided), technical component descriptions, and any CAD/PDF drawings you upload.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-text">2. Purpose &amp; Use</h2>
            <p className="mt-1.5">
              Submitted data and drawings are used solely to review technical feasibility, prepare
              quotations with qualified manufacturing partners under confidentiality obligations, and
              communicate regarding your enquiry. We never sell buyer data or engineering files.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-text">3. IP Addresses &amp; Rate Limiting</h2>
            <p className="mt-1.5">
              For abuse prevention on RFQ submissions, request IP addresses are processed solely as
              one-way cryptographic hashes (`ip_hash`) for rate limiting—raw IP addresses are not
              persisted in the RFQ table.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-text">4. Cookies &amp; Analytics</h2>
            <p className="mt-1.5">
              Optional web analytics scripts only activate after you explicitly grant cookie
              consent in the site banner. Essential browser storage is used locally for your RFQ
              basket and form draft autosave (never storing file contents).
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-text">5. Deletion Requests</h2>
            <p className="mt-1.5">
              You may request deletion or export of submitted RFQ records and uploaded drawings at
              any time via the Contact page.
            </p>
          </div>
        </Card>
      </section>
    </main>
  );
}
