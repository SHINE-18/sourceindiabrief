import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { BlueprintGrid } from "@/components/blueprint/BlueprintGrid";
import { DimensionLine } from "@/components/blueprint/DimensionLine";
import { PartLabel } from "@/components/blueprint/PartLabel";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Services — Procurement, Engineering, QA & Supplier Development",
  description:
    "End-to-end India industrial sourcing services: drawing-first procurement, DFM engineering support, pre-shipment inspection, and supplier development.",
};

export default function ServicesOverviewPage() {
  return (
    <main id="main-content" className="flex-1">
      <section className="relative overflow-hidden border-b border-line-strong py-16 md:py-24">
        <BlueprintGrid variant="dark" />
        <div className="relative mx-auto max-w-[1320px] px-5 sm:px-6 space-y-5">
          <PartLabel code="SII-SRV-04" label="EXECUTION DISCIPLINES" />
          <h1 className="max-w-3xl font-display text-4xl font-bold tracking-tight text-text sm:text-5xl">
            Sourcing, engineering, and inspection under one roof
          </h1>
          <p className="max-w-[65ch] text-base leading-relaxed text-steel sm:text-lg">
            Price is only half the equation when sourcing drawing-controlled industrial components.
            Our four core service tracks eliminate drawing misinterpretation, unverified foundry
            substitutions, and container-door quality surprises.
          </p>
          <DimensionLine label="FOUR INTEGRATED CONTROL DISCIPLINES" className="pt-4" />
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 sm:px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map((svc) => (
            <Card key={svc.slug} variant="dark" cornerMarks hoverable className="flex flex-col p-7">
              <div className="flex items-center justify-between gap-2">
                <PartLabel code={svc.code} />
                <span className="font-mono text-xs text-steel">
                  {svc.deliverables.length} deliverables
                </span>
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-text">
                <Link href={`/services/${svc.slug}`} className="hover:text-accent">
                  {svc.title}
                </Link>
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-steel">{svc.summary}</p>

              <ul className="mt-5 flex-1 space-y-2 border-t border-line pt-4">
                {svc.included.slice(0, 3).map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-text">
                    <CheckCircle2
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-accent-2 mt-0.5"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-4">
                <Link
                  href={`/services/${svc.slug}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-accent-2 hover:text-accent"
                >
                  <span>Inspect service scope</span>
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
                <ButtonLink href="/submit-rfq" variant="primary" size="sm">
                  Request Scope
                </ButtonLink>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
