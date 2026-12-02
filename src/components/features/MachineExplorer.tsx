"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Cpu, Layers } from "lucide-react";
import { PartLabel } from "@/components/blueprint/PartLabel";
import { AddToRfqButton } from "@/components/features/AddToRfqButton";
import { ButtonLink } from "@/components/ui/Button";
import type { CategorySlug } from "@/content/types";
import { cn } from "@/lib/cn";

type MachineKey = "jaw-crusher" | "belt-conveyor";

interface MachineHotspot {
  id: string;
  code: string;
  name: string;
  categorySlug: CategorySlug;
  categoryLabel: string;
  whyItMatters: string;
  x: number; // percentage on 640x400 SVG viewBox (0-640)
  y: number; // (0-400)
}

interface MachineDefinition {
  id: MachineKey;
  title: string;
  code: string;
  subtitle: string;
  hotspots: MachineHotspot[];
}

const machines: MachineDefinition[] = [
  {
    id: "jaw-crusher",
    title: "Jaw Crusher",
    code: "ASM-JAW-01",
    subtitle: "Primary rock-crushing assembly · 8 sourced subsystems",
    hotspots: [
      {
        id: "jaw-plates",
        code: "01",
        name: "Fixed & Swing Jaw Plates",
        categorySlug: "wear-consumables",
        categoryLabel: "Wear & Consumable Components",
        whyItMatters:
          "Austenitic manganese steel castings (ASTM A128) require proper water quenching and flatness on mounting backs to prevent bolt shear under shock impact.",
        x: 245,
        y: 165,
      },
      {
        id: "toggle-pitman",
        code: "02",
        name: "Toggle Plate & Pitman",
        categorySlug: "castings-forgings",
        categoryLabel: "Castings & Forgings",
        whyItMatters:
          "The cast/forged pitman carries extreme cyclic compressive load while the toggle plate serves as a calibrated mechanical safety fuse against uncrushable tramp iron.",
        x: 295,
        y: 255,
      },
      {
        id: "flywheel",
        code: "03",
        name: "Counterbalanced Flywheel",
        categorySlug: "castings-forgings",
        categoryLabel: "Castings & Forgings",
        whyItMatters:
          "Heavy grey or ductile iron castings must be statically/dynamically balanced with taper-lock or keyed hub concentricity to avoid bearing vibration.",
        x: 435,
        y: 190,
      },
      {
        id: "eccentric-shaft",
        code: "04",
        name: "Eccentric Shaft",
        categorySlug: "precision-machining",
        categoryLabel: "Precision Machining",
        whyItMatters:
          "Forged alloy steel (42CrMo4) CNC-turned and ground to tight bearing journal run-out and ultrasonic soundness tolerances.",
        x: 335,
        y: 145,
      },
      {
        id: "main-frame",
        code: "05",
        name: "Heavy Welded Main Frame",
        categorySlug: "engineered-fabrications",
        categoryLabel: "Engineered Fabrications",
        whyItMatters:
          "Box-section structural plate weldment requiring full-penetration qualified welds, stress relieving, and post-weld line boring of bearing seats.",
        x: 165,
        y: 240,
      },
      {
        id: "pulleys-guard",
        code: "06",
        name: "V-Belt Pulleys & Drive Guard",
        categorySlug: "power-transmission",
        categoryLabel: "Power Transmission",
        whyItMatters:
          "Multi-groove sheaves matched to flywheel drive inertia alongside sheet-metal safety guarding built to maintenance access specs.",
        x: 505,
        y: 225,
      },
      {
        id: "hydraulic-css",
        code: "07",
        name: "Hydraulic CSS Adjustment",
        categorySlug: "hydraulics-pneumatics",
        categoryLabel: "Hydraulics & Pneumatics",
        whyItMatters:
          "High-pressure wedge cylinders and power pack maintain closed-side setting (CSS) under load with bench-tested zero-leak seals.",
        x: 375,
        y: 300,
      },
      {
        id: "control-panel",
        code: "08",
        name: "Crusher Control Panel",
        categorySlug: "electrical-automation",
        categoryLabel: "Electrical & Automation",
        whyItMatters:
          "IP-rated motor starter, interlocks, lube pressure monitoring, and emergency-stop logic tested under powered FAT before dispatch.",
        x: 560,
        y: 135,
      },
    ],
  },
  {
    id: "belt-conveyor",
    title: "Belt Conveyor",
    code: "ASM-CNV-02",
    subtitle: "Bulk material transfer line · 8 sourced subsystems",
    hotspots: [
      {
        id: "head-tail-pulleys",
        code: "01",
        name: "Head & Tail Pulleys",
        categorySlug: "engineered-fabrications",
        categoryLabel: "Engineered Fabrications",
        whyItMatters:
          "Rolled steel drums welded with heavy end-discs, stress-relieved, finish-machined for shaft locking assemblies, and diamond/ceramic lagged.",
        x: 515,
        y: 145,
      },
      {
        id: "idler-rollers",
        code: "02",
        name: "Troughing & Return Idler Rollers",
        categorySlug: "precision-machining",
        categoryLabel: "Precision Machining",
        whyItMatters:
          "Precision-bored bearing housings, concentric ERW shells, and labyrinth dust seals minimize drag power and extend bearing life.",
        x: 315,
        y: 175,
      },
      {
        id: "scrapers-skirts",
        code: "03",
        name: "Belt Scrapers & Skirt Rubber",
        categorySlug: "wear-consumables",
        categoryLabel: "Wear & Consumable Components",
        whyItMatters:
          "Cast polyurethane or tungsten-carbide blade scrapers and dual-durometer skirtboard rubber prevent fines carryback and material spillage.",
        x: 475,
        y: 205,
      },
      {
        id: "gearbox-coupling",
        code: "04",
        name: "Gearbox & Shaft Coupling",
        categorySlug: "power-transmission",
        categoryLabel: "Power Transmission",
        whyItMatters:
          "Case-hardened helical/bevel gear drives and torsionally flexible couplings deliver continuous start-up torque under loaded belt stalls.",
        x: 550,
        y: 215,
      },
      {
        id: "hydraulic-takeup",
        code: "05",
        name: "Hydraulic Belt Take-Up",
        categorySlug: "hydraulics-pneumatics",
        categoryLabel: "Hydraulics & Pneumatics",
        whyItMatters:
          "Tensioning cylinders and compact HPU maintain steady belt traction during thermal stretch and start-up surges.",
        x: 130,
        y: 265,
      },
      {
        id: "chute-liners",
        code: "06",
        name: "Transfer Chute Wear Liners",
        categorySlug: "wear-consumables",
        categoryLabel: "Wear & Consumable Components",
        whyItMatters:
          "Bolt-in AR steel, ceramic-rubber, or UHMWPE drop-in liner plates protect structural steel chutes against impact and sliding abrasion.",
        x: 145,
        y: 120,
      },
      {
        id: "mcc-panel",
        code: "07",
        name: "Conveyor MCC & Pull-Cord Panel",
        categorySlug: "electrical-automation",
        categoryLabel: "Electrical & Automation",
        whyItMatters:
          "Interlocked VFD/soft-starter panel integrating emergency pull-cord switches, belt-sway sensors, and zero-speed interlocks.",
        x: 575,
        y: 300,
      },
      {
        id: "support-gantry",
        code: "08",
        name: "Support Stringers & Gantry Frame",
        categorySlug: "engineered-fabrications",
        categoryLabel: "Engineered Fabrications",
        whyItMatters:
          "Modular truss frames, stringer channels, and trestle legs cut and jig-welded for fast bolt-up alignment in the field.",
        x: 325,
        y: 270,
      },
    ],
  },
];

function JawCrusherSchematic() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Main Frame base & hopper */}
      <path
        d="M110 295 L110 130 L175 100 L195 250 L285 275 L395 295 L425 320 L110 320 Z"
        fill="rgba(39,42,40,0.35)"
        stroke="var(--steel)"
        strokeWidth="1.6"
      />
      {/* Fixed Jaw */}
      <path d="M180 110 L215 110 L235 235 L198 235 Z" fill="none" stroke="var(--accent)" strokeWidth="1.6" />
      {/* Swing Jaw & Pitman */}
      <path d="M260 115 L320 115 L295 245 L252 245 Z" fill="rgba(228,183,157,0.12)" stroke="var(--accent-2)" strokeWidth="1.6" />
      {/* Toggle plate & hydraulic wedge */}
      <line x1="285" y1="245" x2="365" y2="290" stroke="var(--text)" strokeWidth="2.5" />
      <rect x="355" y="280" width="52" height="28" fill="none" stroke="var(--accent-2)" strokeWidth="1.4" />
      {/* Eccentric shaft */}
      <circle cx="335" cy="145" r="24" fill="var(--ink)" stroke="var(--text)" strokeWidth="1.8" />
      {/* Flywheel */}
      <circle cx="435" cy="190" r="62" fill="rgba(25,28,27,0.6)" stroke="var(--text)" strokeWidth="1.8" />
      <circle cx="435" cy="190" r="46" fill="none" stroke="var(--accent-2)" strokeWidth="1" strokeDasharray="6 4" />
      <circle cx="435" cy="190" r="14" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
      {/* Drive pulley & guard */}
      <rect x="490" y="195" width="38" height="62" rx="4" fill="none" stroke="var(--steel)" strokeWidth="1.4" />
      {/* Control cabinet */}
      <rect x="538" y="95" width="52" height="82" fill="rgba(25,28,27,0.75)" stroke="var(--accent-2)" strokeWidth="1.4" />
      <line x1="548" y1="115" x2="580" y2="115" stroke="var(--accent)" strokeWidth="1.5" />
    </g>
  );
}

function BeltConveyorSchematic() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* Feed Chute */}
      <path d="M95 75 L195 75 L180 155 L110 155 Z" fill="rgba(39,42,40,0.4)" stroke="var(--accent)" strokeWidth="1.5" />
      {/* Tail & Head Pulleys */}
      <circle cx="145" cy="195" r="26" fill="var(--ink)" stroke="var(--text)" strokeWidth="1.8" />
      <circle cx="515" cy="145" r="30" fill="var(--ink)" stroke="var(--text)" strokeWidth="1.8" />
      {/* Conveyor belt upper & lower run */}
      <line x1="145" y1="169" x2="515" y2="115" stroke="var(--accent-2)" strokeWidth="2.2" />
      <line x1="145" y1="221" x2="515" y2="175" stroke="var(--steel)" strokeWidth="1.6" strokeDasharray="6 4" />
      {/* Idler roller frames */}
      {[215, 285, 355, 425].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy={166 - i * 8} r="7" fill="none" stroke="var(--accent)" strokeWidth="1.4" />
          <line x1={x} y1={174 - i * 8} x2={x} y2={235 - i * 8} stroke="var(--steel)" strokeWidth="1.2" />
        </g>
      ))}
      {/* Support Gantry Truss */}
      <path d="M135 235 L525 182 L525 290 L135 290 Z" fill="none" stroke="var(--steel)" strokeWidth="1.4" />
      <line x1="210" y1="225" x2="210" y2="335" stroke="var(--steel)" strokeWidth="1.8" />
      <line x1="440" y1="194" x2="440" y2="335" stroke="var(--steel)" strokeWidth="1.8" />
      {/* Take-up Hydraulic Cylinder */}
      <rect x="85" y="252" width="75" height="22" fill="none" stroke="var(--accent-2)" strokeWidth="1.4" />
      {/* Gearbox + Scraper */}
      <rect x="528" y="195" width="44" height="44" fill="rgba(39,42,40,0.5)" stroke="var(--text)" strokeWidth="1.5" />
      <line x1="472" y1="185" x2="485" y2="215" stroke="var(--accent)" strokeWidth="2" />
      {/* MCC Panel */}
      <rect x="550" y="265" width="52" height="70" fill="rgba(25,28,27,0.75)" stroke="var(--accent-2)" strokeWidth="1.4" />
    </g>
  );
}

export function MachineExplorer() {
  const [machineId, setMachineId] = useState<MachineKey>("jaw-crusher");
  const activeMachine = machines.find((m) => m.id === machineId) ?? machines[0];
  const [selectedHotspotId, setSelectedHotspotId] = useState<string>(
    activeMachine.hotspots[0].id
  );

  const selectedHotspot =
    activeMachine.hotspots.find((h) => h.id === selectedHotspotId) ?? activeMachine.hotspots[0];

  const handleSelectMachine = (nextId: MachineKey) => {
    setMachineId(nextId);
    const nextMachine = machines.find((m) => m.id === nextId) ?? machines[0];
    setSelectedHotspotId(nextMachine.hotspots[0].id);
  };

  return (
    <div className="assembly-explorer">

      {/* Header + Machine Tabs */}
      <div className="flex flex-col gap-4 border-b border-line-paper pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="eyebrow"><span className="datum" />Machine anatomy</p>
            <span className="font-mono text-[11px] text-paper-steel">
              Illustrative schematic, not to scale
            </span>
          </div>
          <h2 className="assembly-heading">Inside the assembly<span>.</span></h2>
        </div>

        <div role="tablist" aria-label="Select machine schematic" className="flex flex-wrap gap-2">
          {machines.map((machine) => {
            const active = machine.id === activeMachine.id;
            return (
              <button
                key={machine.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => handleSelectMachine(machine.id)}
                className={cn(
                  "min-h-11 rounded-[4px] border px-4 py-2 font-mono text-xs uppercase tracking-[0.08em] transition-colors cursor-pointer",
                  active
                    ? "border-accent bg-accent text-ink font-semibold"
                    : "border-line-paper bg-white text-paper-steel hover:border-accent hover:text-paper-ink"
                )}
              >
                {machine.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: Interactive Schematic + Side Inspection Panel */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Schematic Canvas */}
        <div className="min-w-0 lg:col-span-7 space-y-4">
          <div className="relative overflow-hidden rounded-[4px] border border-line-paper bg-white">
            <div className="flex items-center justify-between border-b border-line-paper px-4 py-2 font-mono text-[11px] text-paper-steel">
              <span className="text-accent-paper">{activeMachine.code}</span>
              <span>{activeMachine.subtitle}</span>
            </div>

            <div className="relative aspect-[16/10] w-full bg-ink">
              <svg
                role="img"
                aria-label={`${activeMachine.title} component schematic`}
                viewBox="0 0 640 400"
                className="h-full w-full block"
              >
                <defs>
                  <pattern id="explorer-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                    <path
                      d="M 24 0 L 0 0 0 24"
                      fill="none"
                      stroke="rgba(196,205,191,0.12)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="640" height="400" fill="url(#explorer-grid)" />
                {activeMachine.id === "jaw-crusher" ? (
                  <JawCrusherSchematic />
                ) : (
                  <BeltConveyorSchematic />
                )}
                <g className="inspection-reticle" style={{ transform: `translate(${selectedHotspot.x}px, ${selectedHotspot.y}px)` }}>
                  <circle r="29" fill="none" stroke="var(--accent)" strokeWidth="1" strokeDasharray="3 5" />
                  <path d="M-38 0h12m52 0h12M0-38v12m0 52v12" stroke="var(--accent)" strokeWidth="1.5" />
                </g>
              </svg>

              {/* Desktop / Tablet Keyboard-Focusable Hotspot Pins */}
              <div className="hidden md:block absolute inset-0">
                {activeMachine.hotspots.map((spot) => {
                  const isSelected = spot.id === selectedHotspot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setSelectedHotspotId(spot.id)}
                      aria-label={`Inspect ${spot.name} (${spot.categoryLabel})`}
                      aria-pressed={isSelected}
                      style={{
                        left: `${(spot.x / 640) * 100}%`,
                        top: `${(spot.y / 400) * 100}%`,
                      }}
                      className={cn(
                        "group -translate-x-1/2 -translate-y-1/2 absolute flex h-7 w-7 items-center justify-center rounded-full border font-mono text-[11px] font-bold transition-transform cursor-pointer",
                        isSelected
                          ? "scale-110 border-ink bg-accent text-ink shadow-md ring-2 ring-accent/50"
                          : "border-accent bg-white/90 text-accent-paper hover:scale-110 hover:border-accent hover:text-accent-paper"
                      )}
                    >
                      {spot.code}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile Tappable Hotspot List (visible < 768px) */}
          <div className="grid grid-cols-1 gap-2 md:hidden" aria-label="Machine sub-components list">
            {activeMachine.hotspots.map((spot) => {
              const isSelected = spot.id === selectedHotspot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setSelectedHotspotId(spot.id)}
                  aria-pressed={isSelected}
                  className={cn(
                    "flex items-center justify-between gap-3 rounded-[4px] border px-3.5 py-2.5 text-left text-sm cursor-pointer",
                    isSelected
                      ? "border-accent bg-accent/15 text-paper-ink"
                      : "border-line-paper bg-white text-paper-steel"
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="font-mono text-xs text-accent-paper">{spot.code}</span>
                    <span className="font-medium">{spot.name}</span>
                  </span>
                  <span className="font-mono text-[10px] uppercase text-paper-steel">Inspect</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Side Inspection Panel */}
        <div className="min-w-0 lg:col-span-5 flex flex-col justify-between rounded-[4px] border border-line-paper bg-white p-6 space-y-5">
          <div key={selectedHotspot.id} className="inspection-detail space-y-4" aria-live="polite" aria-atomic="true">
            <div className="flex items-center justify-between gap-2 border-b border-line-paper pb-3">
              <div className="flex items-center gap-2 font-mono text-xs text-accent-paper">
                <Cpu aria-hidden="true" className="h-4 w-4 text-accent-paper" />
                <span>
                  SUBSYSTEM {selectedHotspot.code} / 08
                </span>
              </div>
              <span className="font-mono text-[11px] text-paper-steel">{activeMachine.title}</span>
            </div>

            <div>
              <PartLabel variant="paper" code={selectedHotspot.categoryLabel} />
              <h4 className="mt-3 font-display text-2xl font-bold text-paper-ink">
                {selectedHotspot.name}
              </h4>
            </div>

            <div className="space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent-paper">
                Why specification control matters
              </p>
              <p className="text-sm leading-relaxed text-paper-steel">{selectedHotspot.whyItMatters}</p>
            </div>
          </div>

          <div className="space-y-3 border-t border-line-paper pt-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <ButtonLink
                href={`/what-we-source/${selectedHotspot.categorySlug}`}
                variant="secondary" surface="paper"
                size="md"
              >
                <Layers aria-hidden="true" className="h-4 w-4" />
                View Category
              </ButtonLink>

              <AddToRfqButton variant="paper"
                id={`part-${activeMachine.id}-${selectedHotspot.id}`}
                type="part"
                label={`${selectedHotspot.name} (${activeMachine.title})`}
                categorySlug={selectedHotspot.categorySlug}
                size="md"
              />
            </div>

            <Link
              href={`/submit-rfq?category=${selectedHotspot.categorySlug}`}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-accent-paper hover:underline"
            >
              <span>Submit drawing for {selectedHotspot.name}</span>
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
