"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { CornerMarks } from "@/components/blueprint/CornerMarks";
import { PartLabel } from "@/components/blueprint/PartLabel";
import { Tag } from "@/components/ui/Tag";
import type { CategorySlug } from "@/content/types";
import { cn } from "@/lib/cn";

export interface IndiaClusterNode {
  id: string;
  region: string;
  state: string;
  x: number; // SVG 420x460 coordinates
  y: number;
  capabilities: string[];
  summary: string;
  categories: Array<{ slug: CategorySlug; label: string }>;
}

// TODO_CONFIRM: verify clusters and trade capabilities against verified supplier network
export const indiaClusters: IndiaClusterNode[] = [
  {
    id: "ludhiana",
    region: "Ludhiana",
    state: "Punjab",
    x: 155,
    y: 95,
    capabilities: ["Closed-die forgings", "CNC shafts & fasteners", "Heat treatment"],
    summary:
      "High-volume forging and machined shaft hub supplying heavy agricultural, earthmoving, and mechanical drivetrain hardware.",
    categories: [
      { slug: "castings-forgings", label: "Castings & Forgings" },
      { slug: "precision-machining", label: "Precision Machining" },
      { slug: "power-transmission", label: "Power Transmission" },
    ],
  },
  {
    id: "rajkot",
    region: "Rajkot / Gujarat Belt",
    state: "Gujarat",
    x: 90,
    y: 225,
    capabilities: ["Investment & sand castings", "CNC turning", "Hydraulic fittings"],
    summary:
      "Export-oriented foundry and precision machining corridor close to Mundra and Pipavav container ports.",
    categories: [
      { slug: "castings-forgings", label: "Castings & Forgings" },
      { slug: "precision-machining", label: "Precision Machining" },
      { slug: "hydraulics-pneumatics", label: "Hydraulics & Pneumatics" },
    ],
  },
  {
    id: "jamshedpur",
    region: "Jamshedpur",
    state: "Jharkhand",
    x: 295,
    y: 220,
    capabilities: ["Heavy plate fabrication", "Mining wear weldments", "Alloy castings"],
    summary:
      "Eastern heavy-engineering belt anchored near primary steel mills for heavy crusher frames, chutes, and bulk material handling weldments.",
    categories: [
      { slug: "engineered-fabrications", label: "Engineered Fabrications" },
      { slug: "wear-consumables", label: "Wear & Consumables" },
      { slug: "complete-equipment", label: "Complete Equipment" },
    ],
  },
  {
    id: "pune",
    region: "Pune",
    state: "Maharashtra",
    x: 132,
    y: 280,
    capabilities: ["Multi-axis CNC", "Gears & transmissions", "Hydraulic cylinders & panels"],
    summary:
      "Tier-1 precision machining, gear-grinding, hydraulic assembly, and industrial control-cabinet corridor near Nhava Sheva port.",
    categories: [
      { slug: "precision-machining", label: "Precision Machining" },
      { slug: "power-transmission", label: "Power Transmission" },
      { slug: "electrical-automation", label: "Electrical & Automation" },
    ],
  },
  {
    id: "kolhapur",
    region: "Kolhapur",
    state: "Maharashtra",
    x: 138,
    y: 315,
    capabilities: ["Grey & SG ductile iron", "Cast steel housings", "Proof machining"],
    summary:
      "Deep ferrous foundry cluster specializing in intricate ductile iron housings, axle brackets, and alloy steel industrial castings.",
    categories: [
      { slug: "castings-forgings", label: "Castings & Forgings" },
      { slug: "precision-machining", label: "Precision Machining" },
    ],
  },
  {
    id: "coimbatore",
    region: "Coimbatore",
    state: "Tamil Nadu",
    x: 175,
    y: 395,
    capabilities: ["Alloy & pump castings", "CNC machining", "Pattern & die tooling"],
    summary:
      "Southern foundry and precision engineering cluster producing corrosion/wear castings, pump components, and machined assemblies.",
    categories: [
      { slug: "castings-forgings", label: "Castings & Forgings" },
      { slug: "wear-consumables", label: "Wear & Consumables" },
      { slug: "precision-machining", label: "Precision Machining" },
    ],
  },
];

export function ClusterMap() {
  const [selectedId, setSelectedId] = useState<string>(indiaClusters[1].id);
  const active = indiaClusters.find((c) => c.id === selectedId) ?? indiaClusters[0];

  return (
    <div className="relative rounded-[4px] border border-line-paper bg-paper p-6 sm:p-8">
      <CornerMarks tone="cyan" size="md" />

      <div className="flex flex-col gap-2 border-b border-line-paper pb-5 md:flex-row md:items-end md:justify-between">
        <div className="space-y-1.5">
          <PartLabel variant="paper" code="CLUSTER-MAP" label="INDICATIVE MANUFACTURING REGIONS" />
          <h3 className="font-display text-2xl font-bold text-paper-ink sm:text-3xl">
            India Industrial Capability Map
          </h3>
        </div>
        <p className="font-mono text-xs text-paper-steel">
          Indicative manufacturing regions · Click a cluster to inspect capabilities
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Desktop Interactive SVG Schematic Map */}
        <div className="hidden md:block lg:col-span-6">
          <div className="relative rounded-[4px] border border-line-paper bg-white p-4">
            <svg
              role="img"
              aria-label="Simplified schematic map of indicative Indian industrial clusters"
              viewBox="0 0 420 460"
              className="w-full h-auto max-h-[420px]"
            >
              <defs>
                <pattern id="india-dot-grid" width="16" height="16" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="1" fill="rgba(120,160,220,0.16)" />
                </pattern>
              </defs>
              <rect width="420" height="460" fill="url(#india-dot-grid)" />

              {/* Simplified geometric silhouette of India mainland */}
              <path
                d="M155 32 L195 55 L215 95 L260 120 L335 135 L385 128 L372 180 L325 190 L315 235 L265 280 L220 345 L190 425 L165 425 L138 355 L118 285 L68 250 L60 205 L105 170 L125 110 Z"
                fill="rgba(26,37,64,0.42)"
                stroke="rgba(79,195,247,0.45)"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />

              {/* Port connection axis lines */}
              <line x1="90" y1="225" x2="132" y2="280" stroke="rgba(120,160,220,0.22)" strokeDasharray="3 3" />
              <line x1="132" y1="280" x2="175" y2="395" stroke="rgba(120,160,220,0.22)" strokeDasharray="3 3" />
            </svg>

            {/* Accessible interactive markers */}
            <div className="absolute inset-4">
              {indiaClusters.map((cluster) => {
                const isSelected = cluster.id === active.id;
                return (
                  <button
                    key={cluster.id}
                    type="button"
                    onClick={() => setSelectedId(cluster.id)}
                    aria-pressed={isSelected}
                    aria-label={`Select ${cluster.region} cluster`}
                    style={{
                      left: `${(cluster.x / 420) * 100}%`,
                      top: `${(cluster.y / 460) * 100}%`,
                    }}
                    className={cn(
                      "absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 rounded-[2px] border px-2 py-1 font-mono text-[10px] transition-all cursor-pointer",
                      isSelected
                        ? "z-10 border-ink bg-accent text-ink font-bold shadow-md scale-105"
                        : "border-accent/70 bg-white/90 text-paper-ink hover:border-accent"
                    )}
                  >
                    <MapPin aria-hidden="true" className="h-3 w-3 shrink-0" />
                    <span className="whitespace-nowrap">{cluster.region.split(" /")[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile List Selector */}
        <div className="grid grid-cols-1 gap-2 md:hidden" aria-label="Manufacturing cluster list">
          {indiaClusters.map((cluster) => {
            const isSelected = cluster.id === active.id;
            return (
              <button
                key={cluster.id}
                type="button"
                onClick={() => setSelectedId(cluster.id)}
                aria-pressed={isSelected}
                className={cn(
                  "flex items-center justify-between rounded-[4px] border px-4 py-3 text-left cursor-pointer",
                  isSelected
                    ? "border-accent bg-accent/15 text-paper-ink"
                    : "border-line-paper bg-white text-paper-steel"
                )}
              >
                <div>
                  <p className="font-display text-sm font-semibold">{cluster.region}</p>
                  <p className="font-mono text-[11px] text-accent-paper">{cluster.state}</p>
                </div>
                <MapPin aria-hidden="true" className="h-4 w-4 text-accent-paper" />
              </button>
            );
          })}
        </div>

        {/* Cluster Details Panel */}
        <div className="lg:col-span-6 flex flex-col justify-between rounded-[4px] border border-line-paper bg-white p-6 space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-line-paper pb-3">
              <span className="font-mono text-xs uppercase text-accent-paper">{active.state}</span>
              <span className="font-mono text-[11px] text-paper-steel">Indicative Cluster</span>
            </div>

            <h4 className="font-display text-2xl font-bold text-paper-ink">{active.region}</h4>
            <p className="text-sm leading-relaxed text-paper-steel">{active.summary}</p>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent-paper mb-2">
                Typical Cluster Capabilities
              </p>
              <div className="flex flex-wrap gap-2">
                {active.capabilities.map((cap) => (
                  <Tag key={cap} variant="paper">
                    {cap}
                  </Tag>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-paper-steel mb-2">
                Related Component Families
              </p>
              <div className="flex flex-wrap gap-2">
                {active.categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/what-we-source/${cat.slug}`}
                    className="inline-flex items-center gap-1 rounded-[2px] border border-line-paper bg-paper px-3 py-1.5 font-mono text-xs text-accent-paper hover:border-accent hover:text-accent-paper"
                  >
                    <span>{cat.label}</span>
                    <ArrowRight aria-hidden="true" className="h-3 w-3" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-line-paper pt-4 flex items-center justify-between gap-4">
            <span className="text-xs text-paper-steel">
              Need multi-cluster routing?
            </span>
            <Link
              href="/submit-rfq"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase text-accent-paper hover:underline"
            >
              Submit RFQ <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

