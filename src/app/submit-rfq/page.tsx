import type { Metadata } from "next";
import Image from "next/image";
import { RfqForm } from "@/components/features/RfqForm";
import { TrackEventOnMount } from "@/components/features/TrackEventOnMount";
import { IMAGE_PROTECTION_ENABLED } from "@/lib/image-protection";

export const metadata: Metadata = {
  title: "Submit RFQ — Confidential Drawing Intake",
  description:
    "Submit engineering drawings, quantities, and material specs for confidential component sourcing from qualified Indian manufacturers.",
};

export default function SubmitRfqPage() {
  return (
    <main id="main-content" className="flex-1">
      <header className="page-opening rfq-opening">
        <div className="opening-image" data-protected-image={IMAGE_PROTECTION_ENABLED || undefined}>
          <Image
            src="/images/operations/rfq-hero.webp"
            alt="Engineering CAD blueprint sheet weighted by a turned steel coupling and stainless caliper"
            fill
            sizes="100vw"
            loading="eager"
          />
        </div>
        <div className="site-width opening-content">
          <p className="opening-label">RFQ desk</p>
          <h1>Request a quotation</h1>
          <p className="opening-summary">
            Upload CAD models or 2D drawings, specify material standards and target quantities, or
            request a mutual NDA prior to sharing proprietary specifications.
          </p>
          <details className="intake-note">
            <summary>How we handle your drawings</summary>
            <p>
              Your enquiry and drawings are encrypted. Only our sourcing engineers can access them
              for routing and quotation review. Distribution requires NDA sign-off.
            </p>
          </details>
        </div>
      </header>

      <section className="site-width py-12 md:py-16">
        <TrackEventOnMount event="rfq_start" />
        <RfqForm />
      </section>
    </main>
  );
}
