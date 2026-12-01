import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Lock } from "lucide-react";
import { BlueprintGrid } from "@/components/blueprint/BlueprintGrid";
import { DimensionLine } from "@/components/blueprint/DimensionLine";
import { PartLabel } from "@/components/blueprint/PartLabel";
import { SectionCut } from "@/components/blueprint/SectionCut";
import { SmartImage } from "@/components/blueprint/SmartImage";
import { AddToRfqButton } from "@/components/features/AddToRfqButton";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { categories } from "@/content/categories";
import { industries } from "@/content/industries";

export const metadata: Metadata = {
  title: "What We Source — Engineered Components from India",
  description:
    "Explore eight industrial component families sourced from qualified Indian manufacturers: castings, CNC machining, fabrications, hydraulics, wear parts, and equipment.",
};

export default function WhatWeSourcePage() {
  return (
    <main id="main-content" className="flex-1">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line-strong py-16 md:py-24">
        <BlueprintGrid variant="dark" />
        <div className="relative mx-auto max-w-[1320px] px-5 sm:px-6">
          <nav aria-label="Breadcrumb" className="mb-6 font-mono text-xs text-steel">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-accent-2">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-accent-2">What We Source</li>
            </ol>
          </nav>

          <div className="max-w-3xl space-y-4">
            <PartLabel code="SII-INDEX-08" label="COMPONENT CATALOGUE" />
            <h1 className="font-display text-4xl font-bold tracking-tight text-text sm:text-5xl">
              What We Source
            </h1>
            <p className="max-w-[65ch] text-base leading-relaxed text-steel sm:text-lg">
              Build-to-print parts and complete sub-assemblies across eight core manufacturing
              disciplines. Select any family to review typical processes, indicative material
              standards, and inspection checks—or queue multiple families into your RFQ basket.
            </p>
          </div>
          <DimensionLine label="08 MANUFACTURING DISCIPLINES · DRAWING-CONTROLLED" className="mt-10" />
        </div>
      </section>

      {/* 8 Category Grid */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <article
              key={cat.slug}
              className="flex flex-col rounded-[4px] border border-line bg-ink-2 transition-colors hover:border-accent-2/60"
            >
              <div className="p-3 pb-0">
                <SmartImage
                  src={cat.images.hero.src}
                  alt={cat.images.hero.alt}
                  width={cat.images.hero.width}
                  height={cat.images.hero.height}
                  aspectRatio="3/2"
                  partCode={cat.code}
                  categorySlug={cat.slug}
                  shotBrief={cat.images.hero.shotBrief}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-accent-2">{cat.code}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-steel">
                    {cat.subProducts.length} sub-lines
                  </span>
                </div>

                <h2 className="mt-2 font-display text-xl font-semibold text-text">
                  <Link
                    href={`/what-we-source/${cat.slug}`}
                    className="hover:text-accent transition-colors"
                  >
                    {cat.title}
                  </Link>
                </h2>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-steel">{cat.summary}</p>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-line pt-4">
                  <Link
                    href={`/what-we-source/${cat.slug}`}
                    className="inline-flex min-h-9 items-center gap-1.5 font-mono text-xs uppercase tracking-[0.06em] text-accent-2 hover:text-accent"
                  >
                    <span>Inspect specs</span>
                    <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </Link>
                  <AddToRfqButton
                    id={`cat-${cat.slug}`}
                    type="category"
                    label={cat.title}
                    categorySlug={cat.slug}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Routing Helper Banner */}
      <section className="surface-paper relative border-y border-line-paper bg-paper py-14 text-paper-ink md:py-20">
        <BlueprintGrid variant="paper" />
        <div className="relative mx-auto max-w-[1320px] px-5 sm:px-6">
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
            <ButtonLink href="/submit-rfq" variant="primary" surface="paper" size="lg">
              Upload Drawing for Routing
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Industries We Supply */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-6 py-16 md:py-20">
        <div className="space-y-2">
          <PartLabel code="SECTORS-06" label="APPLICATIONS" />
          <h2 className="font-display text-2xl font-bold text-text sm:text-3xl">
            Industries we supply
          </h2>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind) => (
            <Card key={ind.slug} variant="dark" cornerMarks hoverable className="p-5">
              <span className="font-mono text-xs text-accent-2">{ind.code}</span>
              <h3 className="mt-1.5 font-display text-lg font-semibold text-text">
                <Link href={`/industries/${ind.slug}`} className="hover:text-accent">
                  {ind.title}
                </Link>
              </h3>
              <p className="mt-1.5 text-sm text-steel">{ind.summary}</p>
            </Card>
          ))}
        </div>
      </section>

      <SectionCut />

      {/* Final CTA */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-6 py-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[4px] border border-line-strong bg-ink-2 p-8 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-accent-2">
              <Lock aria-hidden="true" className="h-3.5 w-3.5 text-accent" />
              Confidentiality guaranteed
            </span>
            <h2 className="font-display text-2xl font-bold text-text sm:text-3xl">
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
