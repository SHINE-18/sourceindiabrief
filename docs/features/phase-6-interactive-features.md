# Phase 6: Interactive Blueprint Components

## What Was Built

- **Machine Anatomy Explorer (`src/components/features/MachineExplorer.tsx`):**
  - Dual-machine interactive SVG schematic (`Jaw Crusher` and `Belt Conveyor`) with 8 keyboard-focusable hotspots per machine mapping directly to SourceInIndia component families.
  - Clicking or keyboard-activating any pin updates the inspection detail rail with engineering rationale (`whyItMatters`), category badge, `View Category` link, `Add to RFQ` part action (`type: "part"`), and direct `/submit-rfq?category=...` shortcut.
  - Clearly labeled `"Illustrative schematic, not to scale"`; renders a clean tappable list beneath the schematic on `< 768px` mobile viewports.
  - Dynamically loaded via `DynamicMachineExplorer` on `/` (Home) and `/industries/mining`.

- **Process Visualiser (`src/components/features/ProcessVisualiser.tsx`):**
  - Reusable 7-stage process visualiser (`defaultCastingStages`: Pattern & Corebox -> Mould -> Melt & Pour -> Fettling -> Heat Treatment -> CNC Machining -> Final Inspection) featuring an SVG progress connector, bespoke technical stage illustration, and QA hold-point callouts.
  - Respects `prefers-reduced-motion` via Framer Motion `useReducedMotion()`.
  - Embedded dynamically on `/what-we-source/castings-forgings`.

- **India Cluster Map (`src/components/features/ClusterMap.tsx`):**
  - Interactive dot-grid schematic map of India with 6 clickable regional manufacturing hubs (`Ludhiana`, `Rajkot / Gujarat Belt`, `Jamshedpur`, `Pune`, `Kolhapur`, `Coimbatore` — marked `TODO_CONFIRM` in source data against the verified supplier network) and visible `"Indicative manufacturing regions"` caption.
  - Displays regional trade capabilities and links to related component categories; falls back cleanly to a stacked interactive list on mobile viewports.
  - Embedded dynamically on `/why-india`.

- **Dynamic Import Wrapper (`src/components/features/DynamicFeatures.tsx`):**
  - Uses `next/dynamic` with fixed `min-h` Blueprint skeleton containers (`min-h-[540px]`, `min-h-[380px]`, `min-h-[460px]`) to prevent Cumulative Layout Shift (CLS) while splitting interactive client bundles cleanly.

## How to Test

1. Run `pnpm lint && pnpm typecheck && pnpm build`.
2. On `/` and `/industries/mining`, toggle between `Jaw Crusher` and `Belt Conveyor`, focus/click different hotspot pins, and click `Add to RFQ` to verify part-level additions appear in the header basket count and on `/submit-rfq`.
3. On `/what-we-source/castings-forgings`, click through stages `01`–`07` of `<ProcessVisualiser />` and verify hold points and illustrations update.
4. On `/why-india`, click each cluster marker on desktop (or cluster list items at `360px` mobile) and verify capabilities and category links update with zero horizontal overflow.
