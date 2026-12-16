"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CategorySlug } from "@/content/types";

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
    <div className="region-browser">
      <div className="region-locator">
        <div className="region-chart" role="group" aria-label="Select a manufacturing region">
          <svg viewBox="0 0 420 460" aria-hidden="true">
            <defs>
              <pattern id="cluster-dots" width="6" height="6" patternUnits="userSpaceOnUse">
                <circle cx="3" cy="3" r="1.45" fill="currentColor" />
              </pattern>
            </defs>
            <path
              d="M155 32 L195 55 L215 95 L260 120 L335 135 L385 128 L372 180 L325 190 L315 235 L265 280 L220 345 L190 425 L165 425 L138 355 L118 285 L68 250 L60 205 L105 170 L125 110 Z"
              fill="url(#cluster-dots)"
            />
          </svg>
          {indiaClusters.map((cluster) => (
            <button
              key={cluster.id}
              type="button"
              aria-pressed={cluster.id === active.id}
              aria-controls="region-detail"
              onClick={() => setSelectedId(cluster.id)}
              style={{ left: (cluster.x / 420) * 100 + "%", top: (cluster.y / 460) * 100 + "%" }}
            >
              {cluster.region.split(" /")[0]}
            </button>
          ))}
        </div>
        <small>Indicative locations · Not to scale</small>
      </div>
      <div id="region-detail" aria-live="polite" aria-atomic="true">
        <p className="region-state">{active.state}</p>
        <h3>{active.region}</h3>
        <p>{active.summary}</p>
        <h4>Typical capabilities</h4>
        <ul>
          {active.capabilities.map((cap) => (
            <li key={cap}>{cap}</li>
          ))}
        </ul>
        <h4>Related components</h4>
        {active.categories.map((cat) => (
          <Link key={cat.slug} href={"/what-we-source/" + cat.slug}>
            {cat.label}
            <ArrowUpRight size={18} aria-hidden />
          </Link>
        ))}
      </div>
    </div>
  );
}
