import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Lock } from "lucide-react";
import { BlueprintGrid } from "@/components/blueprint/BlueprintGrid";
import { PartLabel } from "@/components/blueprint/PartLabel";
import { SectionCut } from "@/components/blueprint/SectionCut";
import { ComponentCatalogue } from "@/components/features/ComponentCatalogue";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { industries } from "@/content/industries";

export const metadata: Metadata = {
  title: "What We Source — 8 Component Families",
  description:
    "Explore eight engineered component families from qualified Indian plants: castings, CNC machining, fabrications, hydraulics, and wear parts.",
};

export default function WhatWeSourcePage() {
  return (
    <main id="main-content" className="flex-1">
      <div className="paper-scene surface-paper">
        <section className="site-width archive-header">
          <Link href="/">Home</Link>
          <div>
            <h1>
              Component
              <br className="hidden sm:block" /> <em className="editorial-word">catalogue</em>
            </h1>
            <p>
              Eight manufacturing families for custom parts and assemblies. Review specifications or
              add a family to your RFQ basket.
            </p>
          </div>
        </section>
        <div className="site-width archive-body">
          <ComponentCatalogue />
        </div>
      </div>

      {/* Routing Helper Banner */}
      <section className="surface-paper relative border-y border-line-paper bg-paper py-14 text-paper-ink md:py-20">
        <BlueprintGrid variant="paper" />
        <div className="relative site-width">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[4px] border border-line-paper bg-paper-2 p-8 lg:flex-row lg:items-center">
            <div className="space-y-2">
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
            </div>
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
        </div>
      </section>

      {/* Industries We Supply */}
      <section className="site-width py-16 md:py-20">
        <div className="space-y-2">
          <PartLabel variant="paper" code="SECTORS-06" label="APPLICATIONS" />
          <h2 className="font-display text-2xl font-bold text-paper-ink sm:text-3xl">
            Industries we supply
          </h2>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind) => (
            <Card key={ind.slug} variant="paper" cornerMarks hoverable className="p-5">
              <span className="font-mono text-xs text-accent-paper">{ind.code}</span>
              <h3 className="mt-1.5 font-display text-lg font-semibold text-paper-ink">
                <Link href={`/industries/${ind.slug}`} className="hover:text-accent-paper">
                  {ind.title}
                </Link>
              </h3>
              <p className="mt-1.5 text-sm text-paper-steel">{ind.summary}</p>
            </Card>
          ))}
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
