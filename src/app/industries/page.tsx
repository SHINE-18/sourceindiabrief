import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Cog, Flame, HardHat, Layers, Pickaxe, Recycle } from "lucide-react";
import { BlueprintGrid } from "@/components/blueprint/BlueprintGrid";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { industries } from "@/content/industries";
import type { IndustrySlug } from "@/content/types";

export const metadata: Metadata = {
  title: "Industries We Supply",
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
      <section className="editorial-opening surface-paper">
        <BlueprintGrid variant="dark" className="editorial-backdrop backdrop-equipment" />
        <div className="editorial-copy space-y-5">
          <h1 className="max-w-3xl font-display text-4xl font-medium leading-[1.12] tracking-[-0.025em] text-paper-ink sm:text-5xl">
            Industries we supply
          </h1>
          <p className="max-w-[55ch] text-base leading-relaxed text-paper-steel sm:text-lg">
            We focus on demanding operating environments—high-impact crushing, bulk abrasion,
            hydraulic actuation, and continuous plant equipment—where alloy verification and weld
            discipline determine uptime.
          </p>

        </div>
      </section>

      <section className="site-width py-16 md:py-24">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind) => {
            const Icon = sectorIcons[ind.slug];
            return (
              <Card key={ind.slug} variant="paper" hoverable className="flex flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-[2px] border border-line-paper bg-white text-accent-paper">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs text-accent-paper">{ind.code}</span>
                </div>

                <h2 className="mt-4 font-display text-2xl font-semibold text-paper-ink">
                  <Link href={`/industries/${ind.slug}`} className="hover:text-accent-paper">
                    {ind.title}
                  </Link>
                </h2>

                <p className="mt-2 flex-1 text-base leading-relaxed text-paper-steel">{ind.summary}</p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {ind.typicalEquipment.slice(0, 3).map((eq) => (
                    <Tag key={eq} variant="paper">
                      {eq}
                    </Tag>
                  ))}
                </div>

                <div className="mt-5 border-t border-line-paper pt-4">
                  <Link
                    href={`/industries/${ind.slug}`}
                    className="inline-flex items-center gap-1.5 min-h-11 text-sm font-medium text-accent-paper hover:underline"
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
