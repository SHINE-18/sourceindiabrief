import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Cog, Flame, HardHat, Layers, Pickaxe, Recycle } from "lucide-react";
import { BlueprintGrid } from "@/components/blueprint/BlueprintGrid";
import { DimensionLine } from "@/components/blueprint/DimensionLine";
import { PartLabel } from "@/components/blueprint/PartLabel";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { industries } from "@/content/industries";
import type { IndustrySlug } from "@/content/types";

export const metadata: Metadata = {
  title: "Industries — Mining, Construction, Asphalt, Concrete & Recycling",
  description:
    "Sourced wear parts, castings, CNC components, hydraulics, and structural fabrications built to drawing for heavy industrial sectors.",
};

const sectorIcons: Record<IndustrySlug, typeof Pickaxe> = {
  mining: Pickaxe,
  construction: HardHat,
  asphalt: Flame,
  concrete: Layers,
  "industrial-processing": Cog,
  recycling: Recycle,
};

export default function IndustriesOverviewPage() {
  return (
    <main id="main-content" className="flex-1">
      <section className="relative overflow-hidden border-b border-line-strong py-16 md:py-24">
        <BlueprintGrid variant="dark" />
        <div className="relative mx-auto max-w-[1320px] px-5 sm:px-6 space-y-5">
          <PartLabel code="SII-IND-06" label="OPERATING SECTORS" />
          <h1 className="max-w-3xl font-display text-4xl font-bold tracking-tight text-text sm:text-5xl">
            Industries We Supply
          </h1>
          <p className="max-w-[65ch] text-base leading-relaxed text-steel sm:text-lg">
            We focus on demanding operating environments—high-impact crushing, bulk abrasion,
            hydraulic actuation, and continuous plant equipment—where alloy verification and weld
            discipline determine uptime.
          </p>
          <DimensionLine label="06 HEAVY INDUSTRIAL VERTICALS" className="pt-4" />
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 sm:px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind) => {
            const Icon = sectorIcons[ind.slug];
            return (
              <Card key={ind.slug} variant="dark" cornerMarks hoverable className="flex flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-[2px] border border-line-strong bg-ink text-accent">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs text-accent-2">{ind.code}</span>
                </div>

                <h2 className="mt-4 font-display text-2xl font-bold text-text">
                  <Link href={`/industries/${ind.slug}`} className="hover:text-accent">
                    {ind.title}
                  </Link>
                </h2>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-steel">{ind.summary}</p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {ind.typicalEquipment.slice(0, 3).map((eq) => (
                    <Tag key={eq} variant="dark">
                      {eq}
                    </Tag>
                  ))}
                </div>

                <div className="mt-5 border-t border-line pt-4">
                  <Link
                    href={`/industries/${ind.slug}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-accent-2 hover:text-accent"
                  >
                    <span>View parts &amp; failure issues</span>
                    <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </section>
    </main>
  );
}
