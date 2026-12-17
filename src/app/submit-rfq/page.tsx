import type { Metadata } from "next";
import Image from "next/image";
import { RfqForm } from "@/components/features/RfqForm";
import { TrackEventOnMount } from "@/components/features/TrackEventOnMount";
import { IMAGE_PROTECTION_ENABLED } from "@/lib/image-protection";

export const metadata: Metadata = {
  title: "Submit RFQ — Confidential Drawing Intake",
  description:
    "Submit quantities and material specifications for confidential component sourcing from qualified Indian manufacturers.",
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
            Describe your component, material and quantities. We?ll arrange drawing transfer separately. You can request a mutual NDA in the form.
          </p>
          <details className="intake-note">
            <summary>How we handle your drawings</summary>
            <p>
              Tell us if you need an NDA before sharing drawings. Our team will follow up to arrange the transfer.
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
