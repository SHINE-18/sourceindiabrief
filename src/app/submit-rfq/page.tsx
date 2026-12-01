import { Suspense } from "react";
import type { Metadata } from "next";
import { BlueprintGrid } from "@/components/blueprint/BlueprintGrid";
import { PartLabel } from "@/components/blueprint/PartLabel";
import { RfqForm } from "@/components/features/RfqForm";

export const metadata: Metadata = {
  title: "Submit RFQ — Confidential Drawing & Component Intake",
  description:
    "Submit engineering drawings, quantities, and material requirements for drawing-controlled component sourcing from qualified Indian manufacturers.",
};

export default function SubmitRfqPage() {
  return (
    <main id="main-content" className="flex-1">
      <section className="relative overflow-hidden border-b border-line-strong py-12 md:py-16">
        <BlueprintGrid variant="dark" />
        <div className="relative mx-auto max-w-[1320px] px-5 sm:px-6 space-y-4">
          <PartLabel code="SII-RFQ-INTAKE" label="PRIVATE ENCRYPTED UPLOAD" variant="accent" />
          <h1 className="max-w-3xl font-display text-3xl font-bold tracking-tight text-text sm:text-5xl">
            Submit a Request for Quotation
          </h1>
          <p className="max-w-[65ch] text-sm leading-relaxed text-steel sm:text-base">
            Upload CAD models or 2D drawings, specify material standards and target quantities, or
            request a mutual NDA prior to sharing proprietary specifications.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 sm:px-6 py-12 md:py-16">
        <Suspense
          fallback={
            <div className="rounded-[4px] border border-line-strong bg-ink-2 p-8 font-mono text-xs text-steel">
              Initializing RFQ Intake Workspace...
            </div>
          }
        >
          <RfqForm />
        </Suspense>
      </section>
    </main>
  );
}
