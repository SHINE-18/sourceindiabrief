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
      <section className="paper-opening surface-paper relative overflow-hidden border-b border-line-paper py-14 md:py-20">
        <BlueprintGrid variant="paper" />
        <div className="relative site-width space-y-4">
          <PartLabel variant="paper" code="LEGAL-01" label="DRAFT FOR LEGAL REVIEW" />
          <h1 className="font-display text-4xl font-bold text-paper-ink">Privacy Policy</h1>
          <p className="max-w-[65ch] text-sm text-paper-steel">
            Draft policy prepared for legal counsel review before commercial launch.
          </p>
        </div>
      </section>

      <section className="site-width py-14 space-y-6">
        <Card variant="paper" className="max-w-4xl space-y-5 p-7 text-sm leading-relaxed text-paper-steel">
          <div>
            <h2 className="font-display text-lg font-semibold text-paper-ink">1. Information Collected</h2>
            <p className="mt-1.5">
              When you submit a contact enquiry or Request for Quotation (RFQ), we collect business
              contact details (name, company, role, work email, country, phone/WhatsApp if
              provided), technical component descriptions and any drawings you share separately.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-paper-ink">2. Purpose &amp; Use</h2>
            <p className="mt-1.5">
              Submitted data and drawings are used solely to review technical feasibility, prepare
              quotations with qualified manufacturing partners under confidentiality obligations, and
              communicate regarding your enquiry. We never sell buyer data or engineering files.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-paper-ink">3. IP Addresses &amp; Rate Limiting</h2>
            <p className="mt-1.5">
              For abuse prevention on RFQ submissions, request IP addresses are processed solely as
              one-way cryptographic hashes (`ip_hash`) for rate limiting—raw IP addresses are not
              stored by the RFQ form.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-paper-ink">4. Cookies &amp; Analytics</h2>
            <p className="mt-1.5">
              Optional web analytics scripts only activate after you explicitly grant cookie
              consent in the site banner. Essential browser storage is used locally for your RFQ
              basket and form draft autosave (never storing file contents).
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-paper-ink">5. Deletion Requests</h2>
            <p className="mt-1.5">
              You may request deletion or export of submitted RFQ records and drawings shared separately at
              any time via the Contact page.
            </p>
          </div>
        </Card>
      </section>
    </main>
  );
}
