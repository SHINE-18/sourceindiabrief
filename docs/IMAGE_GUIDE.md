# SourceInIndia Image & Photography Guide

The homepage gearset and eight category covers currently use AI-generated industrial illustrations. The gallery slots use technical drawings until plant or product photography is supplied. The category image paths below also feed the catalogue and detail pages.

## How `<SmartImage />` Works (Zero Code Changes Needed)

Every category and editorial image slot uses `<SmartImage />`. At render/build time, the server checks whether the target file exists under `public/`:

- **File missing:** `<SmartImage />` renders a precision Blueprint SVG engineering plate at the exact aspect ratio (`3:2` or `4:3`) with part code, target dimensions, and shot brief—so the site never shows broken `<img>` tags or 404 console errors.
- **File added:** As soon as you drop the WebP (or AVIF) image into the exact path below, `<SmartImage />` automatically renders it via `next/image` with AVIF/WebP optimization, Blueprint cool-steel grading, `<CornerMarks />`, and optional watermark protection. **No code edit is needed.**

## Formats, Sizes & Originals

- **Hero images (`hero.webp`):** `2400 × 1600 px` (`3:2` ratio), compressed WebP (`~120–220 KB`).
- **Gallery images (`gallery-1.webp` .. `gallery-3.webp`):** `1200 × 900 px` (`4:3` ratio), compressed WebP (`~60–140 KB`).
- **Originals:** Keep full-resolution RAW/PNG master files outside the repository (e.g., private asset drive), never inside `public/`.
- **Image protection:** Controlled by one flag `IMAGE_PROTECTION_ENABLED` in `src/lib/image-protection.ts` (`true` by default). Note that client-side copy deterrents discourage casual saving, while screenshots and DevTools inspection can always bypass browser-side controls.

---

## Shot List by Category

Place files under `public/images/categories/<slug>/`:

### 1. Castings & Forgings (`public/images/categories/castings-forgings/`)
- `hero.webp` (`2400×1600`, 3:2): Molten metal pour in an industrial foundry bay with safety gear visible.
- `gallery-1.webp` (`1200×900`, 4:3): Rough iron/steel castings arranged in a foundry fettling yard.
- `gallery-2.webp` (`1200×900`, 4:3): Proof-machined cast housing showing clean machined faces and datum bores.
- `gallery-3.webp` (`1200×900`, 4:3): Closed-die or open-die forged alloy shaft blank prior to finish turning.

### 2. Precision Machining (`public/images/categories/precision-machining/`)
- `hero.webp` (`2400×1600`, 3:2): CNC turning/milling spindle cutting a stepped steel shaft with coolant mist.
- `gallery-1.webp` (`1200×900`, 4:3): Precision bore gauge or micrometer measuring a machined shaft journal.
- `gallery-2.webp` (`1200×900`, 4:3): Coordinate Measuring Machine (CMM) probe inspecting a cast-and-machined housing.
- `gallery-3.webp` (`1200×900`, 4:3): Export-ready machined steel housings stacked cleanly on dunnage trays.

### 3. Engineered Fabrications (`public/images/categories/engineered-fabrications/`)
- `hero.webp` (`2400×1600`, 3:2): Qualified welder fabricating a heavy structural steel assembly on a jig table.
- `gallery-1.webp` (`1200×900`, 4:3): Large welded machine frame / chassis mounted in a fabrication shop floor bay.
- `gallery-2.webp` (`1200×900`, 4:3): CNC plasma or fiber-laser cutting heavy structural steel plate.
- `gallery-3.webp` (`1200×900`, 4:3): Shot-blasted and industrial-coated chassis awaiting final dimensional sign-off.

### 4. Hydraulics & Pneumatics (`public/images/categories/hydraulics-pneumatics/`)
- `hero.webp` (`2400×1600`, 3:2): Heavy-duty hydraulic cylinder mounted on a hydrostatic pressure test bench.
- `gallery-1.webp` (`1200×900`, 4:3): Hydraulic power pack assembly showing reservoir, motor, pump, and valve stack.
- `gallery-2.webp` (`1200×900`, 4:3): CNC-drilled hydraulic manifold block with cartridge valve cavities.
- `gallery-3.webp` (`1200×900`, 4:3): Crimped high-pressure hydraulic hoses, JIC/BSP fittings, and pressure gauges.

### 5. Power Transmission (`public/images/categories/power-transmission/`)
- `hero.webp` (`2400×1600`, 3:2): Precision-hobbed and ground helical/spur industrial gear set.
- `gallery-1.webp` (`1200×900`, 4:3): Heavy-duty roller chain and induction-hardened sprocket drive assembly.
- `gallery-2.webp` (`1200×900`, 4:3): Machined jaw/gear shaft coupling assembly staged for balancing check.
- `gallery-3.webp` (`1200×900`, 4:3): Open industrial gearbox housing showing shaft alignment and gear mesh pattern.

### 6. Wear & Consumable Components (`public/images/categories/wear-consumables/`)
- `hero.webp` (`2400×1600`, 3:2): Cast manganese / high-chrome mill and crusher wear liners palletized for export.
- `gallery-1.webp` (`1200×900`, 4:3): Primary and secondary polyurethane/tungsten-carbide conveyor belt scrapers.
- `gallery-2.webp` (`1200×900`, 4:3): Molded rubber and cast polyurethane chute liners with embedded steel backing plates.
- `gallery-3.webp` (`1200×900`, 4:3): Quenched and tempered abrasion-resistant (AR) wear plate stack cleanly beveled.

### 7. Electrical & Automation (`public/images/categories/electrical-automation/`)
- `hero.webp` (`2400×1600`, 3:2): Cleanly dressed industrial MCC/control panel interior with busbars, relays, and ferrules.
- `gallery-1.webp` (`1200×900`, 4:3): Multi-core industrial wiring harness and labeled aviation/Deutsch connector assembly.
- `gallery-2.webp` (`1200×900`, 4:3): Powder-coated IP-rated steel electrical enclosure during gasket and lock check.
- `gallery-3.webp` (`1200×900`, 4:3): PLC/HMI automation panel powered on during Factory Acceptance Test (FAT).

### 8. Complete Equipment & Assemblies (`public/images/categories/complete-equipment/`)
- `hero.webp` (`2400×1600`, 3:2): Complete build-to-print processing machine staged on the final assembly bay.
- `gallery-1.webp` (`1200×900`, 4:3): Modular pre-piped and pre-wired industrial equipment skid.
- `gallery-2.webp` (`1200×900`, 4:3): Engineers conducting Factory Acceptance Test (FAT) and dimensional sign-off.
- `gallery-3.webp` (`1200×900`, 4:3): Export crating and sea-container lashing with moisture barrier packaging.
