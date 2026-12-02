"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CornerMarks } from "@/components/blueprint/CornerMarks";
import { PartLabel } from "@/components/blueprint/PartLabel";
import { cn } from "@/lib/cn";

export interface ProcessStageVisual {
  id: string;
  stepNumber: string;
  title: string;
  summary: string;
  controlPoint: string;
}

export const defaultCastingStages: ProcessStageVisual[] = [
  {
    id: "pattern",
    stepNumber: "01",
    title: "Pattern & Corebox",
    summary:
      "Shrinkage-compensated aluminium, resin, or CNC-cut patterns verify parting lines, draft angles, and core prints.",
    controlPoint: "3D solid match check & pattern dimensional verify",
  },
  {
    id: "mould",
    stepNumber: "02",
    title: "Mould & Core Assembly",
    summary:
      "Green sand, shell mould, or furan no-bake sand compacted around resin cores and feeder risers.",
    controlPoint: "Sand compression, permeability & mould wash check",
  },
  {
    id: "melt-pour",
    stepNumber: "03",
    title: "Melt & Pour",
    summary:
      "Controlled induction furnace charge melted, verified by OES spectrometer, and tapped at calibrated temperature.",
    controlPoint: "Heat chemistry cert + pyrometer pour temperature log",
  },
  {
    id: "fettling",
    stepNumber: "04",
    title: "Shakeout & Fettling",
    summary:
      "Gating, risers, and flash removed cleanly; surfaces shot-blasted to expose clean base metal without gouging datums.",
    controlPoint: "Visual surface soundness & runner cut check",
  },
  {
    id: "heat-treatment",
    stepNumber: "05",
    title: "Heat Treatment",
    summary:
      "Normalising, quenching/tempering, or solution-annealing furnace cycles develop required toughness or wear hardness.",
    controlPoint: "Time-temperature furnace chart & quench BHN/HRC test",
  },
  {
    id: "machining",
    stepNumber: "06",
    title: "CNC Proof / Finish Machining",
    summary:
      "Critical bearing seats, bolt patterns, and mating flanges turned or milled relative to controlled datum pads.",
    controlPoint: "First-article layout & critical bore gauging",
  },
  {
    id: "inspection",
    stepNumber: "07",
    title: "Final Inspection & Release",
    summary:
      "Dimensional CMM report, NDT checks (UT/MPI/DPT on request), and EN 10204 3.1 certs signed prior to export packing.",
    controlPoint: "Pre-shipment dossier & VCI crating release",
  },
];

function StageIllustration({ stageId }: { stageId: string }) {
  switch (stageId) {
    case "pattern":
      return (
        <svg viewBox="0 0 220 120" className="w-full h-28" aria-hidden="true">
          <rect x="25" y="25" width="170" height="70" fill="none" stroke="#4FC3F7" strokeWidth="1.4" />
          <path d="M55 75 L75 40 L145 40 L165 75 Z" fill="rgba(255,107,26,0.18)" stroke="#FF6B1A" strokeWidth="1.6" />
          <line x1="20" y1="75" x2="200" y2="75" stroke="#9FB3C8" strokeDasharray="4 3" />
        </svg>
      );
    case "mould":
      return (
        <svg viewBox="0 0 220 120" className="w-full h-28" aria-hidden="true">
          <rect x="30" y="20" width="160" height="38" fill="rgba(120,160,220,0.12)" stroke="#9FB3C8" strokeWidth="1.4" />
          <rect x="30" y="62" width="160" height="38" fill="rgba(120,160,220,0.12)" stroke="#9FB3C8" strokeWidth="1.4" />
          <rect x="82" y="42" width="56" height="36" fill="#0B1220" stroke="#4FC3F7" strokeWidth="1.5" />
          <line x1="110" y1="20" x2="110" y2="42" stroke="#FF6B1A" strokeWidth="2" />
        </svg>
      );
    case "melt-pour":
      return (
        <svg viewBox="0 0 220 120" className="w-full h-28" aria-hidden="true">
          <path d="M55 24 L105 24 L95 62 L65 62 Z" fill="none" stroke="#E6EDF5" strokeWidth="1.5" />
          <path d="M98 48 Q120 55 120 92" fill="none" stroke="#FF6B1A" strokeWidth="2.5" />
          <rect x="85" y="88" width="70" height="20" fill="rgba(255,107,26,0.22)" stroke="#4FC3F7" strokeWidth="1.4" />
        </svg>
      );
    case "fettling":
      return (
        <svg viewBox="0 0 220 120" className="w-full h-28" aria-hidden="true">
          <path d="M60 85 L80 42 L140 42 L160 85 Z" fill="none" stroke="#E6EDF5" strokeWidth="1.6" />
          <line x1="145" y1="25" x2="175" y2="55" stroke="#FF6B1A" strokeWidth="1.6" strokeDasharray="3 3" />
          <circle cx="110" cy="64" r="14" fill="none" stroke="#4FC3F7" strokeWidth="1.4" />
        </svg>
      );
    case "heat-treatment":
      return (
        <svg viewBox="0 0 220 120" className="w-full h-28" aria-hidden="true">
          <polyline points="25,95 65,30 135,30 155,88 195,88" fill="none" stroke="#FF6B1A" strokeWidth="2" />
          <line x1="25" y1="95" x2="195" y2="95" stroke="#9FB3C8" strokeWidth="1" />
        </svg>
      );
    case "machining":
      return (
        <svg viewBox="0 0 220 120" className="w-full h-28" aria-hidden="true">
          <rect x="55" y="45" width="110" height="40" fill="none" stroke="#E6EDF5" strokeWidth="1.6" />
          <polygon points="110,45 102,22 118,22" fill="rgba(79,195,247,0.35)" stroke="#4FC3F7" strokeWidth="1.4" />
          <line x1="40" y1="65" x2="180" y2="65" stroke="#4FC3F7" strokeDasharray="6 3" />
        </svg>
      );
    case "inspection":
    default:
      return (
        <svg viewBox="0 0 220 120" className="w-full h-28" aria-hidden="true">
          <circle cx="110" cy="60" r="34" fill="none" stroke="#4FC3F7" strokeWidth="1.5" />
          <polyline points="94,60 105,71 128,48" fill="none" stroke="#FF6B1A" strokeWidth="2.4" />
        </svg>
      );
  }
}

export interface ProcessVisualiserProps {
  steps?: ProcessStageVisual[];
  title?: string;
}

export function ProcessVisualiser({
  steps = defaultCastingStages,
  title = "7-Stage Casting & Finishing Visualiser",
}: ProcessVisualiserProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="relative rounded-[4px] border border-line-paper bg-paper p-6 sm:p-8 space-y-6">
      <CornerMarks tone="cyan" size="md" />

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-paper pb-4">
        <div className="space-y-1">
          <PartLabel variant="paper" code="PROC-TRACE" label="INTERACTIVE PROCESS LINE" />
          <h3 className="font-display text-2xl font-bold text-paper-ink">{title}</h3>
        </div>
        <span className="font-mono text-xs text-accent-paper">
          Stage {steps[activeIndex]?.stepNumber} / {String(steps.length).padStart(2, "0")}
        </span>
      </div>

      {/* SVG Progress Connector */}
      <div className="hidden md:block relative pt-2" aria-hidden="true">
        <svg viewBox="0 0 700 20" className="w-full h-5">
          <line x1="20" y1="10" x2="680" y2="10" stroke="rgba(120,160,220,0.2)" strokeWidth="2" />
          <motion.line
            x1="20"
            y1="10"
            x2="680"
            y2="10"
            stroke="#FF6B1A"
            strokeWidth="2"
            initial={{ pathLength: prefersReducedMotion ? 1 : 0.15 }}
            whileInView={{ pathLength: (activeIndex + 1) / steps.length }}
            animate={{ pathLength: (activeIndex + 1) / steps.length }}
            viewport={{ once: true }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
          />
        </svg>
      </div>

      {/* Interactive / Stacked Steps */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-7">
        {steps.map((stage, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-pressed={isActive}
              className={cn(
                "rounded-[4px] border p-3.5 text-left transition-colors cursor-pointer",
                isActive
                  ? "border-accent bg-paper-2 text-paper-ink"
                  : "border-line-paper bg-white text-paper-steel hover:border-accent/50 hover:text-paper-ink"
              )}
            >
              <span className="block font-mono text-[11px] text-accent-paper">
                {stage.stepNumber}
              </span>
              <span className="mt-1 block font-display text-sm font-semibold leading-snug">
                {stage.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Stage Detail Card */}
      {steps[activeIndex] ? (
        <div className="grid grid-cols-1 items-center gap-6 rounded-[4px] border border-line-paper bg-white p-5 sm:grid-cols-12">
          <div className="sm:col-span-4 rounded-[2px] border border-line-paper bg-ink p-3">
            <StageIllustration stageId={steps[activeIndex].id} />
          </div>
          <div className="sm:col-span-8 space-y-2.5">
            <span className="font-mono text-xs text-accent-paper">
              STAGE {steps[activeIndex].stepNumber} · PROCESS CONTROL
            </span>
            <h4 className="font-display text-xl font-bold text-paper-ink">
              {steps[activeIndex].title}
            </h4>
            <p className="text-sm leading-relaxed text-paper-steel">{steps[activeIndex].summary}</p>
            <p className="border-l-2 border-accent pl-3 font-mono text-xs text-paper-ink">
              Hold Point: {steps[activeIndex].controlPoint}
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}

