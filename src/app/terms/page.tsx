import type { Metadata } from "next";
import { BlueprintGrid } from "@/components/blueprint/BlueprintGrid";
import { PartLabel } from "@/components/blueprint/PartLabel";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Draft terms of use governing SourceInIndia.com technical specifications and enquiries.",
};

// DRAFT_COPY — flagged for client & legal counsel sign-off prior to launch
export default function TermsPage() {
  return (
    <main id="main-content" className="flex-1">
      <section className="paper-opening surface-paper relative overflow-hidden border-b border-line-paper py-14 md:py-20">
        <BlueprintGrid variant="paper" />
        <div className="relative site-width space-y-4">
          <PartLabel variant="paper" code="LEGAL-02" label="DRAFT FOR LEGAL REVIEW" />
          <h1 className="font-display text-4xl font-bold text-paper-ink">Terms of Use</h1>
          <p className="max-w-[65ch] text-sm text-paper-steel">
            Draft terms prepared for legal review before commercial launch.
          </p>
        </div>
      </section>

      <section className="site-width py-14">
        <Card variant="paper" className="max-w-4xl space-y-5 p-7 text-sm leading-relaxed text-paper-steel">
          <div>
            <h2 className="font-display text-lg font-semibold text-paper-ink">
              1. Informational Specifications
            </h2>
            <p className="mt-1.5">
              Material grades, ASTM/EN references, and manufacturing sequences shown on
              SourceInIndia.com are indicative engineering guidance only. Final specifications,
              tolerances, testing standards, and Incoterms are governed strictly by signed
              quotations, purchase orders, and approved buyer drawings.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-paper-ink">
              2. Non-E-Commerce RFQ Platform
            </h2>
            <p className="mt-1.5">
              Submitting an RFQ or adding component families to the RFQ basket initiates a
              technical quoting enquiry and does not constitute a binding purchase order or price
              commitment.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-paper-ink">
              3. Intellectual Property
            </h2>
            <p className="mt-1.5">
              Buyers retain full intellectual property ownership over all submitted drawings, CAD
              models, and proprietary designs. Site design, technical schematics, and visual media
              on SourceInIndia.com may not be scraped or redistributed without written consent.
            </p>
          </div>
        </Card>
      </section>
    </main>
  );
}
