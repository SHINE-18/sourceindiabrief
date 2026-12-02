import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { BlueprintGrid } from "@/components/blueprint/BlueprintGrid";
import { PartLabel } from "@/components/blueprint/PartLabel";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Services — Sourcing, Engineering & QA",
  description:
    "End-to-end India industrial sourcing services: drawing-first procurement, DFM engineering support, pre-shipment inspection, and supplier development.",
};

export default function ServicesOverviewPage() {
  return (
    <main id="main-content" className="flex-1">
      <section className="editorial-opening surface-paper">
        <BlueprintGrid variant="dark" className="editorial-backdrop backdrop-machining" />
        <div className="editorial-copy space-y-5">
          <h1 className="max-w-3xl font-display text-4xl font-medium leading-[1.12] tracking-[-0.025em] text-paper-ink sm:text-5xl">
            Sourcing, engineering, and inspection under one roof
          </h1>
          <p className="max-w-[55ch] text-base leading-relaxed text-paper-steel sm:text-lg">
            Price is only half the equation when sourcing drawing-controlled industrial components.
            Our four core service tracks eliminate drawing misinterpretation, unverified foundry
            substitutions, and container-door quality surprises.
          </p>

        </div>
      </section>

      <section className="site-width py-16 md:py-24">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {services.map((svc) => (
            <Card key={svc.slug} variant="paper" hoverable className="flex flex-col p-7">
              <div className="flex items-center justify-between gap-2">
                <PartLabel variant="paper" code={svc.code} />
                <span className="text-sm text-paper-steel">
                  {svc.deliverables.length} deliverables
                </span>
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold text-paper-ink">
                <Link href={`/services/${svc.slug}`} className="hover:text-accent-paper">
                  {svc.title}
                </Link>
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-paper-steel">{svc.summary}</p>

              <ul className="mt-5 flex-1 space-y-2 border-t border-line-paper pt-4">
                {svc.included.slice(0, 3).map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-paper-ink">
                    <CheckCircle2
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-accent-paper mt-0.5"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line-paper pt-4">
                <Link
                  href={`/services/${svc.slug}`}
                  className="inline-flex items-center gap-1.5 min-h-11 text-sm font-medium text-accent-paper hover:underline"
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
