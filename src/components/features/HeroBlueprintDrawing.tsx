"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CornerMarks } from "@/components/blueprint/CornerMarks";
import { PartLabel } from "@/components/blueprint/PartLabel";

/**
 * Technical drive-housing and stepped shaft engineering line-drawing for the Home hero.
 * Immediately legible in initial DOM; gently draws contour lines on mount when motion is allowed.
 */
export function HeroBlueprintDrawing() {
  const prefersReducedMotion = useReducedMotion();

  const drawTransition = {
    duration: prefersReducedMotion ? 0 : 1.1,
    ease: "easeOut" as const,
  };

  return (
    <div className="relative rounded-[4px] border border-line-strong bg-ink-2/90 p-5 sm:p-6">
      <CornerMarks tone="cyan" size="md" />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
        <PartLabel code="DWG-ASM-014" label="DRIVE HOUSING & SHAFT" />
        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-steel">
          TOL: ISO 2768-mK
        </span>
      </div>

      <svg
        role="img"
        aria-label="Engineering blueprint line drawing of a cast bearing housing and stepped precision shaft assembly"
        viewBox="0 0 640 410"
        className="w-full h-auto"
      >
        {/* Center datum line */}
        <line
          x1="36"
          y1="205"
          x2="604"
          y2="205"
          stroke="rgba(79,195,247,0.4)"
          strokeWidth="1"
          strokeDasharray="10 5 2 5"
        />
        <line
          x1="320"
          y1="38"
          x2="320"
          y2="370"
          stroke="rgba(79,195,247,0.28)"
          strokeWidth="1"
          strokeDasharray="6 6"
        />

        {/* Stepped precision shaft outline */}
        <motion.path
          d="M 88 182 L 154 182 L 154 164 L 240 164 L 240 144 L 400 144 L 400 164 L 486 164 L 486 182 L 552 182 L 552 228 L 486 228 L 486 246 L 400 246 L 400 266 L 240 266 L 240 246 L 154 246 L 154 228 L 88 228 Z"
          fill="rgba(26, 37, 64, 0.45)"
          stroke="#E6EDF5"
          strokeWidth="1.8"
          initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0.35 }}
          animate={{ pathLength: 1 }}
          transition={drawTransition}
        />

        {/* Cast housing flanges & ribs */}
        <motion.path
          d="M 210 108 L 430 108 L 456 144 L 456 266 L 430 302 L 210 302 L 184 266 L 184 144 Z"
          fill="none"
          stroke="#4FC3F7"
          strokeWidth="1.5"
          initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0.25 }}
          animate={{ pathLength: 1 }}
          transition={{ ...drawTransition, delay: prefersReducedMotion ? 0 : 0.15 }}
        />

        {/* Bore inner rings */}
        <circle cx="320" cy="205" r="44" fill="none" stroke="#FF6B1A" strokeWidth="1.5" />
        <circle
          cx="320"
          cy="205"
          r="28"
          fill="none"
          stroke="#E6EDF5"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />

        {/* Bolt pattern lugs */}
        <circle cx="222" cy="128" r="6" fill="none" stroke="#4FC3F7" strokeWidth="1.2" />
        <circle cx="418" cy="128" r="6" fill="none" stroke="#4FC3F7" strokeWidth="1.2" />
        <circle cx="222" cy="282" r="6" fill="none" stroke="#4FC3F7" strokeWidth="1.2" />
        <circle cx="418" cy="282" r="6" fill="none" stroke="#4FC3F7" strokeWidth="1.2" />

        {/* Dimension callout: Overall Length */}
        <line x1="88" y1="342" x2="552" y2="342" stroke="#4FC3F7" strokeWidth="1" />
        <line x1="88" y1="234" x2="88" y2="350" stroke="rgba(79,195,247,0.45)" strokeWidth="1" />
        <line x1="552" y1="234" x2="552" y2="350" stroke="rgba(79,195,247,0.45)" strokeWidth="1" />
        <rect x="242" y="331" width="156" height="22" rx="2" fill="#0B1220" stroke="rgba(120,160,220,0.35)" />
        <text
          x="320"
          y="346"
          textAnchor="middle"
          fill="#4FC3F7"
          fontSize="11"
          fontFamily="var(--font-mono), monospace"
        >
          L 464.0 ± 0.10 MM
        </text>

        {/* Callout annotations */}
        <line x1="352" y1="173" x2="466" y2="66" stroke="#FF6B1A" strokeWidth="1.1" />
        <circle cx="352" cy="173" r="3" fill="#FF6B1A" />
        <rect x="466" y="48" width="144" height="36" rx="2" fill="#0B1220" stroke="#FF6B1A" />
        <text
          x="476"
          y="64"
          fill="#E6EDF5"
          fontSize="10"
          fontFamily="var(--font-mono), monospace"
        >
          Ø 120 H7 BORE
        </text>
        <text
          x="476"
          y="77"
          fill="#9FB3C8"
          fontSize="9.5"
          fontFamily="var(--font-mono), monospace"
        >
          CMM + RA 1.6 µm
        </text>

        <line x1="194" y1="142" x2="88" y2="68" stroke="#4FC3F7" strokeWidth="1.1" />
        <circle cx="194" cy="142" r="3" fill="#4FC3F7" />
        <rect x="24" y="46" width="148" height="36" rx="2" fill="#0B1220" stroke="rgba(79,195,247,0.6)" />
        <text
          x="34"
          y="62"
          fill="#4FC3F7"
          fontSize="10"
          fontFamily="var(--font-mono), monospace"
        >
          CAST HOUSING
        </text>
        <text
          x="34"
          y="75"
          fill="#9FB3C8"
          fontSize="9.5"
          fontFamily="var(--font-mono), monospace"
        >
          ASTM A536 / NDT UT
        </text>
      </svg>

      <div className="mt-4 grid grid-cols-3 gap-2 border-t border-line pt-3 font-mono text-[11px] text-steel">
        <div>
          <span className="block text-[10px] uppercase text-accent-2">01 · Casting</span>
          <span>EN-GJS / Pattern</span>
        </div>
        <div>
          <span className="block text-[10px] uppercase text-accent-2">02 · Machining</span>
          <span>CNC Turn &amp; Bore</span>
        </div>
        <div>
          <span className="block text-[10px] uppercase text-accent-2">03 · Release</span>
          <span>FAI + Export Pack</span>
        </div>
      </div>
    </div>
  );
}

