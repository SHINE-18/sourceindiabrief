import type { Metadata } from "next";
import { RfqForm } from "@/components/features/RfqForm";
import { TrackEventOnMount } from "@/components/features/TrackEventOnMount";

export const metadata: Metadata = {
  title: "Submit RFQ — Confidential Drawing Intake",
  description:
    "Submit engineering drawings, quantities, and material specs for confidential component sourcing from qualified Indian manufacturers.",
};

export default function SubmitRfqPage() {
  return (
    <main id="main-content" className="flex-1">
      <section className="rfq-opening paper-opening surface-paper relative overflow-hidden border-b border-line-paper py-12 md:py-16">
        <div className="relative site-width intake-header">
          <div className="space-y-4">
            <p className="opening-label">RFQ desk</p>
            <h1 className="max-w-3xl font-display text-4xl font-medium tracking-tight text-paper-ink sm:text-5xl">
              Request a quotation
            </h1>
            <p className="max-w-[52ch] text-base leading-relaxed text-paper-steel">
              Upload CAD models or 2D drawings, specify material standards and target quantities, or
              request a mutual NDA prior to sharing proprietary specifications.
            </p>
          </div>
          <details className="intake-note">
            <summary>How we handle your drawings</summary>
            <p>
              Your enquiry and drawings are encrypted. Only our sourcing engineers can access them
              for routing and quotation review. Distribution requires NDA sign-off.
            </p>
          </details>
        </div>
      </section>

      <section className="site-width py-12 md:py-16">
        <TrackEventOnMount event="rfq_start" />
        <RfqForm />
      </section>
    </main>
  );
}
