import { PageOpening } from "@/components/layout/PageOpening";
import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Compass, Lock } from "lucide-react";
import { BlueprintGrid } from "@/components/blueprint/BlueprintGrid";
import { SectionCut } from "@/components/blueprint/SectionCut";
import { ComponentCatalogue } from "@/components/features/ComponentCatalogue";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "What We Source — 8 Component Families",
  description:
    "Explore eight engineered component families from qualified Indian plants: castings, CNC machining, fabrications, hydraulics, and wear parts.",
};

export default function WhatWeSourcePage() {
  return (
    <main id="main-content" className="flex-1">
      <div className="paper-scene surface-paper catalogue-opening">
        <PageOpening
          label="What we source"
          title="Component catalogue."
          summary="Eight manufacturing families for custom parts and assemblies. Review the specifications or add a family to your RFQ basket."
          image="/images/editorial/catalogue-hero.webp"
          imageAlt="Machined shaft, gear, cast housing and fabricated bracket on a workshop bench"
        />
        <div className="catalogue-sheet">
          <div className="site-width archive-body">
            <ComponentCatalogue />
          </div>
        </div>
      </div>

      {/* Routing Helper Banner */}
      <section className="catalogue-routing py-14 md:py-20">
        <BlueprintGrid variant="paper" />
        <div className="relative site-width">
          <div className="catalogue-routing-inner">
            <div className="catalogue-routing-copy space-y-2">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-accent-paper">
                <Compass aria-hidden="true" className="h-4 w-4" />
                <span>Multi-process routing</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-paper-ink sm:text-3xl">
                Not sure which category? Send us your drawing and we&apos;ll route it.
              </h2>
              <p className="max-w-[60ch] text-sm text-paper-steel">
                Many industrial parts cross disciplines—for example a steel casting that requires
                5-axis CNC finish machining and heat treatment. Our engineers map the full process
                route from one drawing set.
              </p>
              <ButtonLink
                href="/submit-rfq"
                variant="primary"
                surface="paper"
                size="lg"
                className="max-w-full whitespace-normal text-center"
              >
                Upload Drawing for Routing
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </ButtonLink>
            </div>
            <div className="catalogue-routing-image">
              <Image src="/images/editorial/drawing-routing.webp" alt="Engineering drawing, machined component and caliper on a workbench" width={1672} height={941} />
            </div>
          </div>
        </div>
      </section>

      <SectionCut />

      {/* Final CTA */}
      <section className="site-width py-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[4px] border border-line-paper bg-paper p-8 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-accent-paper">
              <Lock aria-hidden="true" className="h-3.5 w-3.5 text-accent-paper" />
              Confidentiality guaranteed
            </span>
            <h2 className="font-display text-2xl font-bold text-paper-ink sm:text-3xl">
              Ready to benchmark Indian manufacturing for your BOM?
            </h2>
          </div>
          <ButtonLink href="/submit-rfq" variant="primary" size="lg">
            Submit RFQ
          </ButtonLink>
        </div>
      </section>
    </main>
  );
}
