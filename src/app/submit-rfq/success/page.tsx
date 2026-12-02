import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { BlueprintGrid } from "@/components/blueprint/BlueprintGrid";
import { PartLabel } from "@/components/blueprint/PartLabel";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { siteConfig } from "@/content/site-config";

export const metadata: Metadata = {
  title: "RFQ Submitted — Confirmation",
  robots: { index: false, follow: false },
};

const nextSteps = [
  {
    code: "STEP 01",
    title: "Drawing & Tolerance Audit",
    detail:
      "Our sourcing engineers verify file readability, material standard references, and any DFM or tolerance clarifications needed before quoting.",
  },
  {
    code: "STEP 02",
    title: "NDA / Supplier Shortlist",
    detail:
      "If you requested an NDA first, we issue it before collecting files. Otherwise, drawings are routed strictly to audited category specialists.",
  },
  {
    code: "STEP 03",
    title: "Itemized Quotation & Feasibility",
    detail:
      "You receive a clear breakdown separating piece pricing, pattern or die tooling, inspection scope, and target Incoterms.",
  },
];

export default async function SubmitRfqSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const { ref } = await searchParams;
  const reference = ref || "SII-RFQ-PENDING";

  return (
    <main id="main-content" className="relative flex-1 overflow-hidden py-16 md:py-24">
      <BlueprintGrid variant="paper" />
      <div className="relative site-width space-y-10">
        <Card variant="paper" cornerMarks className="max-w-3xl p-8 sm:p-10 space-y-5">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-emerald-700">
            <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
            <span>Enquiry Logged</span>
          </div>

          <h1 className="font-display text-3xl font-bold text-paper-ink sm:text-4xl">
            Your RFQ has been received
          </h1>

          <div className="inline-flex flex-wrap items-center gap-3 rounded-[4px] border border-accent/50 bg-white px-4 py-3">
            <PartLabel variant="paper" code="REF" />
            <span className="font-mono text-base font-semibold text-accent-paper">{reference}</span>
          </div>

          {siteConfig.rfqSlaText ? (
            <div className="flex items-center gap-2 font-mono text-xs text-accent-paper">
              <Clock aria-hidden="true" className="h-4 w-4" />
              <span>{siteConfig.rfqSlaText}</span>
            </div>
          ) : null}

          <p className="text-sm leading-relaxed text-paper-steel sm:text-base">
            A confirmation copy with your reference number has been dispatched to your work email.
            Keep this reference handy if you send revised drawings.
          </p>
        </Card>

        <div className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-paper-ink">What happens next</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {nextSteps.map((step) => (
              <Card key={step.code} variant="paper" cornerMarks className="p-6">
                <span className="font-mono text-xs text-accent-paper">{step.code}</span>
                <h3 className="mt-2 font-display text-lg font-semibold text-paper-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper-steel">{step.detail}</p>
              </Card>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/how-we-work" variant="secondary" surface="paper" size="lg">
            Review Our 9-Step Workflow
          </ButtonLink>
          <ButtonLink href="/what-we-source" variant="ghost" surface="paper" size="lg">
            Browse More Categories
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </ButtonLink>
        </div>
      </div>
    </main>
  );
}
