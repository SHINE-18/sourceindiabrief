import type { CategoryItem, CategorySlug } from "./types";

/**
 * Full 8-category sourcing catalogue (DRAFT_COPY, engineer to verify).
 * Unverified commercial metrics (leadTime, moq, capabilityRange) remain `null` and are
 * conditionally hidden or replaced with a drawing-feasibility prompt per PRD section 7.
 */
export const categories: CategoryItem[] = [
  {
    slug: "castings-forgings",
    code: "SII-CF",
    title: "Castings & Forgings",
    summary:
      "Grey iron, ductile iron, cast steel, high-chrome iron, manganese steel, investment castings and engineered forgings.",
    subProducts: [
      "Sand casting (green sand & resin-bonded no-bake)",
      "Shell moulding for repeatable dimensional finish",
      "Investment (lost-wax) casting for complex profiles",
      "Open-die forging for heavy shafts, rings & blocks",
      "Closed-die forging for high-strength structural parts",
    ],
    processes: [
      "Pattern & tooling design",
      "Mould & core preparation",
      "Induction melt & pour",
      "Shakeout & fettling",
      "Heat treatment (normalising, quenching, tempering)",
      "Proof or finish CNC machining",
      "NDT, metallurgical & dimensional inspection",
    ],
    materials: [
      {
        name: "Grey Iron",
        standardRef: "ASTM A48 / EN-GJL (150–300)",
        notes: "Housings, pulleys, vibration-damping bases",
      },
      {
        name: "Ductile (SG) Iron",
        standardRef: "ASTM A536 / EN-GJS (400–700)",
        notes: "Bearing caps, brackets, gear housings, hubs",
      },
      {
        name: "Austenitic Manganese Steel",
        standardRef: "ASTM A128 (Grades A / B2 / C)",
        notes: "High-impact crusher jaw plates, concaves, mantles",
      },
      {
        name: "High-Chrome White Iron",
        standardRef: "ASTM A532 (Class II / III)",
        notes: "Slurry pump casings, blow bars, abrasion liners",
      },
      {
        name: "Carbon & Alloy Cast Steel",
        standardRef: "ASTM A27 / A216 WCB / A148",
        notes: "Structural lugs, heavy mill trunnions, weldable castings",
      },
    ],
    applications: ["mining", "construction", "asphalt", "concrete", "industrial-processing"],
    inspection: [
      "Optical emission spectrometry (OES) chemical heat analysis",
      "Tensile, yield, elongation & Charpy impact mechanical testing",
      "Brinell / Rockwell hardness mapping across critical faces",
      "Non-destructive testing (UT, MPI, DPT) witnessed on request",
      "First-article dimensional report & CMM verification",
      "EN 10204 3.1 material test certificates per melt heat",
    ],
    capabilityRange: null,
    leadTime: null,
    moq: null,
    quotationInputs: "2D/3D CAD · Alloy & ASTM/EN grade · Rough/finish weight",
    images: {
      hero: {
        src: "/images/categories/castings-forgings/specimen.webp",
        alt: "A cast bearing housing with a machined bore and two mounting feet.",
        shotBrief: "Cast bearing housing",
        width: 1536,
        height: 1024,
        aspectRatio: "3/2",
        partCode: "SII-CF-HERO",
      },
      detail: {
        title: "Machined bearing seat",
        note: "The bright surface is machined after casting. Identify its fit and the mounting datum on the drawing.",
        position: "56% 52%",
      },
      gallery: [
        {
          src: "/images/categories/castings-forgings/gallery-1.webp",
          alt: "Molten metal pouring from a ladle into a mould",
          shotBrief: "Foundry pour",
          width: 1536,
          height: 864,
          aspectRatio: "4/3",
          partCode: "SII-CF-01",
        },
        {
          src: "/images/shop-floor/housing/casting.webp",
          alt: "Illustrative rough housing casting with an unfinished bore",
          shotBrief: "Rough casting study",
          width: 1128,
          height: 752,
          aspectRatio: "3/2",
          partCode: "SII-CF-02",
        },
        {
          src: "/images/shop-floor/housing/inspection.webp",
          alt: "Illustrative bore inspection on a machined bearing housing",
          shotBrief: "Bore inspection study",
          width: 1128,
          height: 752,
          aspectRatio: "3/2",
          partCode: "SII-CF-03",
        },
      ],
    },
    faqs: [
      // DRAFT_COPY
      {
        question: "Can you supply castings both as raw/proof-machined and fully finish-machined?",
        answer:
          "Yes. Depending on your assembly workflow, foundries can ship shot-blasted and primed raw castings, proof-machined blanks with stock allowance, or finish-machined parts inspected to final drawing datums.",
      },
      {
        question: "How is pattern ownership handled if tooling is manufactured in India?",
        answer:
          "Pattern tooling is quoted as a separate line item with material type (wood, aluminium, or cast iron matchplate) noted clearly. Ownership terms and exclusive custody for your drawings are documented in the supplier agreement.",
      },
      {
        question: "Which non-destructive tests are available before export release?",
        answer:
          "Ultrasonic testing (UT), magnetic particle inspection (MPI), dye penetrant testing (DPT), and radiographic inspection on critical sections can be arranged per your drawing acceptance standard.",
      },
      {
        question: "What file formats help avoid delays when quoting castings?",
        answer:
          "A 3D STEP/IGES file paired with a 2D PDF drawing specifying alloy grade, critical machined faces, heat-treatment hardness, and unmachined draft/general tolerances allows accurate foundry quoting.",
      },
    ],
    related: ["precision-machining", "wear-consumables", "power-transmission"],
  },
  {
    slug: "precision-machining",
    code: "SII-PM",
    title: "Precision Machining",
    summary:
      "Shafts, housings, gears, flanges, rollers, CNC-machined components and machined assemblies.",
    subProducts: [
      "Multi-axis CNC turning & mill-turn shafts",
      "Vertical & horizontal CNC milling of housings and manifolds",
      "Deep-hole & line boring for bearing seats",
      "Precision cylindrical, internal & surface grinding",
      "Gear cutting, keyways & spline broaching",
      "Pre-assembled, pinned & bearing-fitted machined sub-assemblies",
    ],
    processes: [
      "Incoming bar, forging, or casting verification",
      "Rough CNC turning & milling",
      "Thermal stress relief (where specified on drawing)",
      "Finish CNC turning, boring & precision grinding",
      "Keyway slotting, threading & surface treatment",
      "CMM & gauge dimensional inspection",
      "VCI rust-preventive export packing",
    ],
    materials: [
      {
        name: "Carbon & Alloy Steels",
        standardRef: "AISI 1045 / 4140 / 4340 / EN19 / EN24",
        notes: "Drive shafts, pins, rollers, heavy couplings",
      },
      {
        name: "Stainless Steels",
        standardRef: "ASTM A276 304 / 316L / 17-4PH / Duplex",
        notes: "Corrosive processing sleeves, valve stems, pump shafts",
      },
      {
        name: "Cast Iron (Finish Machined)",
        standardRef: "EN-GJL / EN-GJS per base casting drawing",
        notes: "Gearboxes, bearing pillow blocks, flanges",
      },
      {
        name: "Engineering Aluminium & Bronze",
        standardRef: "AA 6061-T6 / 6082 / SAE 660 Bronze",
        notes: "Wear bushings, lightweight instrumentation mounts",
      },
    ],
    applications: ["mining", "construction", "industrial-processing", "recycling"],
    inspection: [
      "Coordinate Measuring Machine (CMM) GD&T positional report",
      "First-Article Inspection (FAI) sign-off prior to batch release",
      "Surface roughness verification (Ra / Rz profilometer)",
      "Calibrated bore gauge, micrometer & thread go/no-go checks",
      "Drawing-specific general & critical tolerance control (e.g. ISO 2768)",
    ],
    capabilityRange: null,
    leadTime: null,
    moq: null,
    quotationInputs: "2D GD&T print + STEP · Bar/forging stock · Annual qty",
    images: {
      hero: {
        src: "/images/categories/precision-machining/specimen.webp",
        alt: "A stepped steel shaft supported on two V-blocks.",
        shotBrief: "Stepped steel shaft",
        width: 1536,
        height: 1024,
        aspectRatio: "3/2",
        partCode: "SII-PM-HERO",
      },
      detail: {
        title: "Bearing journal and shoulder",
        note: "The journal locates the bearing. Its diameter, finish and shoulder radius belong on the drawing.",
        position: "60% 52%",
      },
      gallery: [
        {
          src: "/images/categories/precision-machining/gallery-1.webp",
          alt: "Cutting tool finishing a stepped steel shaft",
          shotBrief: "Shaft turning",
          width: 1024,
          height: 1024,
          aspectRatio: "4/3",
          partCode: "SII-PM-01",
        },
        {
          src: "/images/categories/precision-machining/gallery-2.webp",
          alt: "Coordinate Measuring Machine probe checking bore positional tolerance",
          shotBrief: "CMM inspection",
          width: 1200,
          height: 900,
          aspectRatio: "4/3",
          partCode: "SII-PM-02",
        },
        {
          src: "/images/categories/precision-machining/gallery-3.webp",
          alt: "Finished CNC-machined housings stacked cleanly for export packing",
          shotBrief: "Stacked machined housings",
          width: 1200,
          height: 900,
          aspectRatio: "4/3",
          partCode: "SII-PM-03",
        },
      ],
    },
    faqs: [
      // DRAFT_COPY
      {
        question: "Can you handle parts that start as castings or forgings before CNC machining?",
        answer:
          "Yes. We coordinate casting or forging production at a qualified primary mill and route blanks to an audited CNC partner—or an integrated plant—so one team owns dimensional accountability.",
      },
      {
        question: "How are tight bearing fits and concentricity tolerances verified?",
        answer:
          "Critical bores, journal fits, and run-out callouts are verified using calibrated air/bore gauges and CMM programs before parts leave the machining floor.",
      },
      {
        question: "What surface treatments and corrosion protection are available?",
        answer:
          "Induction hardening, nitriding, black oxide, electroless nickel, zinc passivation, and VCI vacuum/oil export packaging are arranged per drawing notes.",
      },
      {
        question: "Do you require full GD&T drawings for CNC quoting?",
        answer:
          "Yes, a 2D PDF showing critical fits, threads, surface finish (Ra), and material grade alongside a 3D STEP model lets us quote accurately without guessing unstated tolerances.",
      },
    ],
    related: ["castings-forgings", "power-transmission", "hydraulics-pneumatics"],
  },
  {
    slug: "engineered-fabrications",
    code: "SII-EF",
    title: "Engineered Fabrications",
    summary:
      "Structural assemblies, machine frames, chassis, plate work, sheet metal and welded assemblies.",
    subProducts: [
      "Heavy structural machine frames & skid bases",
      "Mobile & tracked equipment chassis weldments",
      "Aggregate chutes, hoppers & discharge ducts",
      "Laser/plasma-cut & bent heavy plate work",
      "Precision sheet-metal guards & access platforms",
      "Post-weld CNC-machined structural assemblies",
    ],
    processes: [
      "CNC plasma, oxy-fuel & fiber-laser plate cutting",
      "CNC press-brake forming & rolling",
      "Tack-up & heavy jig welding (MIG/MAG/TIG/SAW)",
      "Thermal or vibratory stress relieving (per spec)",
      "SA 2.5 abrasive shot blasting",
      "Post-weld line boring & datum machining",
      "Industrial primer/topcoat & dimensional release",
    ],
    technicalNotes: [
      "Welding Procedure Specifications (WPS) & qualified welders aligned to structural codes.",
      "Stress relieving prior to finish machining on distortion-sensitive frames.",
      "Abrasive blast preparation and controlled multi-coat industrial paint systems.",
    ],
    materials: [
      {
        name: "Structural Carbon Steel",
        standardRef: "ASTM A36 / EN S235JR / S355J2 / IS 2062",
        notes: "Machine frames, skid beams, structural gussets",
      },
      {
        name: "High-Strength Quenched Plate",
        standardRef: "S690QL / ASTM A572 Gr 50",
        notes: "High-load chassis booms, lifting structures",
      },
      {
        name: "Abrasion-Resistant Plate",
        standardRef: "400–500 HB class quenched & tempered steel",
        notes: "Chutes, dump hoppers, aggregate transfer boxes",
      },
      {
        name: "Stainless Steel Sheet & Plate",
        standardRef: "ASTM A240 304L / 316L",
        notes: "Corrosive process housings, wet separation chutes",
      },
    ],
    applications: ["mining", "construction", "asphalt", "concrete", "recycling"],
    inspection: [
      "100% layout, squareness, flatness & mounting-hole pattern check",
      "Visual weld inspection plus DPT / MPI / UT weld NDT on request",
      "Blast cleanliness check & dry-film coating thickness (DFT) readings",
      "Welder qualification & WPS documentation package",
      "Post-weld machined bore & datum verification",
    ],
    capabilityRange: null,
    leadTime: null,
    moq: null,
    quotationInputs: "Weldment assembly drawing · Plate grade · Paint/blast spec",
    images: {
      hero: {
        src: "/images/categories/engineered-fabrications/specimen.webp",
        alt: "A steel machine base with welded crossmembers and gusseted mounting plates.",
        shotBrief: "Welded machine frame",
        width: 1536,
        height: 1024,
        aspectRatio: "3/2",
        partCode: "SII-EF-HERO",
      },
      detail: {
        title: "Gusset and weld seam",
        note: "Specify the weld and the faces that need machining after fabrication.",
        position: "56% 60%",
      },
      gallery: [
        {
          src: "/images/categories/engineered-fabrications/gallery-1.webp",
          alt: "Welder joining steel members on a fabrication table",
          shotBrief: "Welding a steel frame",
          width: 1024,
          height: 1024,
          aspectRatio: "4/3",
          partCode: "SII-EF-01",
        },
        {
          src: "/images/categories/engineered-fabrications/gallery-2.webp",
          alt: "CNC laser cutting heavy carbon steel plate components",
          shotBrief: "Plate laser cutting",
          width: 1200,
          height: 900,
          aspectRatio: "4/3",
          partCode: "SII-EF-02",
        },
        {
          src: "/images/categories/engineered-fabrications/gallery-3.webp",
          alt: "Shot-blasted and industrial painted steel equipment chassis",
          shotBrief: "Painted chassis",
          width: 1200,
          height: 900,
          aspectRatio: "4/3",
          partCode: "SII-EF-03",
        },
      ],
    },
    faqs: [
      // DRAFT_COPY
      {
        question: "Can fabricated frames be stress-relieved and finish-machined after welding?",
        answer:
          "Yes. For frames carrying bearing mounts or gearbox pads, fabrication partners perform thermal stress relieving before CNC floor-boring or gantry machining critical datums.",
      },
      {
        question: "How do you prevent weld distortion on large plates and chutes?",
        answer:
          "Suppliers use dedicated tacking fixtures, balanced weld sequences, and pre-machining stock allowances verified against your drawing flatness tolerances.",
      },
      {
        question: "Can we specify our own industrial paint system or RAL shade?",
        answer:
          "Yes. Specify surface preparation (e.g. SA 2.5), primer/topcoat chemistry (zinc-rich epoxy, polyurethane), target DFT microns, and RAL code on your RFQ.",
      },
      {
        question: "Are large weldments checked for container shipping dimensions?",
        answer:
          "During feasibility review we check overall dimensions against standard, high-cube, or open-top container footprints and highlight modular bolting splits if needed.",
      },
    ],
    related: ["complete-equipment", "wear-consumables", "precision-machining"],
  },
  {
    slug: "hydraulics-pneumatics",
    code: "SII-HP",
    title: "Hydraulics & Pneumatics",
    summary:
      "Hydraulic cylinders, power packs, manifolds, pneumatic systems and associated components.",
    subProducts: [
      "Custom welded & tie-rod hydraulic cylinders",
      "Hydraulic power packs (HPU) & tank assemblies",
      "CNC-drilled hydraulic manifold blocks",
      "Cartridge & directional valve sub-assemblies",
      "Pneumatic actuators, cylinders & FRL control panels",
    ],
    processes: [
      "Precision barrel honing & skiving",
      "Induction-hardened chrome piston rod machining",
      "Manifold block cross-drilling & deburring",
      "Clean-room seal & cartridge assembly",
      "Bench hydrostatic proof-pressure & stroke cycling",
      "Cleanliness flushing, port plugging & export crating",
    ],
    materials: [
      {
        name: "Honed Seamless Cylinder Tube",
        standardRef: "DIN 2391 ST52 / EN 10305 E355",
        notes: "High-pressure hydraulic cylinder barrels",
      },
      {
        name: "Hard-Chrome Piston Rod",
        standardRef: "C45 / 42CrMo4 (induction hardened)",
        notes: "Corrosion & impact resistant cylinder rods",
      },
      {
        name: "Manifold Block Alloys",
        standardRef: "AISI 4140 / C45 / AA 6061-T6 / EN-GJS",
        notes: "High-pressure steel and medium-pressure aluminium manifolds",
      },
      {
        name: "Seal & Wiper Systems",
        standardRef: "PU / PTFE / Viton / NBR per fluid & temp",
        notes: "Matched to mineral oil, HFA/HFD, or extreme ambient zones",
      },
    ],
    applications: ["mining", "construction", "concrete", "recycling"],
    inspection: [
      "Hydrostatic proof-pressure test bench verification (per working pressure spec)",
      "Internal piston bypass & external rod-seal leak inspection",
      "Full stroke, cushion & port thread gauging",
      "Fluid cleanliness check on assembled power packs",
      "Serialized pressure-test & chrome thickness report",
    ],
    capabilityRange: null,
    leadTime: null,
    moq: null,
    quotationInputs: "Bore, stroke & rod dia · Working pressure · Mount style",
    images: {
      hero: {
        src: "/images/categories/hydraulics-pneumatics/specimen.webp",
        alt: "A hydraulic cylinder showing its barrel, polished rod and clevis.",
        shotBrief: "Hydraulic cylinder",
        width: 1536,
        height: 1024,
        aspectRatio: "3/2",
        partCode: "SII-HP-HERO",
      },
      detail: {
        title: "Rod and gland",
        note: "Rod finish and alignment affect the working seal. Include the stroke and mounting arrangement in the enquiry.",
        position: "62% 52%",
      },
      gallery: [
        {
          src: "/images/categories/hydraulics-pneumatics/gallery-1.webp",
          alt: "Custom hydraulic power pack assembly with reservoir and valve manifold",
          shotBrief: "Power pack assembly",
          width: 1200,
          height: 900,
          aspectRatio: "4/3",
          partCode: "SII-HP-01",
        },
        {
          src: "/images/categories/hydraulics-pneumatics/gallery-2.webp",
          alt: "Precision CNC-machined hydraulic manifold block with cartridge ports",
          shotBrief: "Manifold block",
          width: 1200,
          height: 900,
          aspectRatio: "4/3",
          partCode: "SII-HP-02",
        },
        {
          src: "/images/categories/hydraulics-pneumatics/gallery-3.webp",
          alt: "High-pressure crimped hydraulic hoses and machined steel fittings",
          shotBrief: "Hoses and fittings",
          width: 1200,
          height: 900,
          aspectRatio: "4/3",
          partCode: "SII-HP-03",
        },
      ],
    },
    faqs: [
      // DRAFT_COPY
      {
        question: "Can you source custom cylinders to replace discontinued OEM models?",
        answer:
          "Yes, provided you supply a controlled dimensional drawing detailing bore, rod diameter, stroke, closed/open pin centres, mounting style, port threads, and operating pressure.",
      },
      {
        question: "Are cylinders pressure-tested individually before shipment?",
        answer:
          "Every cylinder undergoes bench pressure and leak testing prior to shipping, with port plugs fitted and test records linked to serial tags.",
      },
      {
        question: "Can seal kits and valve brands match our local service inventory?",
        answer:
          "Yes. Specify preferred cartridge cavities (e.g. SAE/Sun-compatible) or seal brands on your BOM so field maintenance matches your fleet.",
      },
      {
        question: "What details are needed for hydraulic power pack (HPU) quoting?",
        answer:
          "Share your hydraulic schematic, motor voltage/frequency (e.g. 415V 50Hz or 480V 60Hz), pump flow/pressure, reservoir capacity, and target ambient environment.",
      },
    ],
    related: ["precision-machining", "complete-equipment", "power-transmission"],
  },
  {
    slug: "power-transmission",
    code: "SII-PT",
    title: "Power Transmission",
    summary:
      "Gears, sprockets, chains, pulleys, couplings, shafts and mechanical drive components.",
    subProducts: [
      "Spur, helical, bevel & worm gear sets",
      "Plate & hub sprockets (single, duplex, triplex)",
      "Heavy-duty conveyor, bush & roller chains",
      "V-belt sheaves, timing pulleys & drum pulleys",
      "Gear, jaw, pin-bush & fluid shaft couplings",
      "Splined drive shafts & complete drive assemblies",
    ],
    processes: [
      "Forged or cast blank turning",
      "Gear hobbing, shaping, or bevel cutting",
      "Carburizing, case hardening, or induction hardening",
      "Profile gear grinding & precision bore finishing",
      "Dynamic balancing (for high-RPM sheaves & couplings)",
      "Tooth contact, run-out & hardness inspection",
    ],
    materials: [
      {
        name: "Case-Hardening Gear Steel",
        standardRef: "20MnCr5 / SAE 8620 / 18CrNiMo7-6",
        notes: "High-torque spur, helical & bevel gears",
      },
      {
        name: "Through-Hardening Alloy Steel",
        standardRef: "42CrMo4 / AISI 4140 / EN24",
        notes: "Pinion shafts, splined axles, coupling hubs",
      },
      {
        name: "Induction-Hardened Carbon Steel",
        standardRef: "C45 / AISI 1045",
        notes: "Drive sprockets, conveyor chains & bushings",
      },
      {
        name: "Cast Iron Pulley Grades",
        standardRef: "EN-GJL-250 / EN-GJS-500",
        notes: "Taper-lock V-belt sheaves and drive drums",
      },
    ],
    applications: ["mining", "asphalt", "concrete", "industrial-processing", "recycling"],
    inspection: [
      "Gear tooth profile, lead & pitch run-out checks",
      "Backlash & blue-contact pattern verification on matched sets",
      "Case depth & surface HRC / HV hardness certificates",
      "Bore, keyway & spline go/no-go gauging",
      "Dynamic balance report where specified for high-speed pulleys",
    ],
    capabilityRange: null,
    leadTime: null,
    moq: null,
    quotationInputs: "Gear data / module · DIN/AGMA class · Heat-treat & HRC spec",
    images: {
      hero: {
        src: "/images/categories/power-transmission/specimen.webp",
        alt: "Two steel helical gears with ground flanks and machined bores.",
        shotBrief: "Matched helical gears",
        width: 1536,
        height: 1024,
        aspectRatio: "3/2",
        partCode: "SII-PT-HERO",
      },
      detail: {
        title: "Helical tooth flanks",
        note: "Pitch, helix angle and flank finish define how the pair meshes.",
        position: "48% 43%",
      },
      gallery: [
        {
          src: "/images/helical-gearset.jpg",
          alt: "Close-up inspection of case-hardened helical gear flanks and tooth pitch",
          shotBrief: "Ground helical gear flanks",
          width: 1983,
          height: 793,
          aspectRatio: "16/9",
          partCode: "SII-PT-01",
        },
        {
          src: "/images/categories/power-transmission/gallery-2.webp",
          alt: "Machined shaft coupling assembly staged for run-out verification",
          shotBrief: "Coupling assembly",
          width: 1200,
          height: 900,
          aspectRatio: "4/3",
          partCode: "SII-PT-02",
        },
        {
          src: "/images/open-drive-assembly.jpg",
          alt: "Industrial gearbox internals showing shaft bearings and gear mesh",
          shotBrief: "Gearbox internals",
          width: 1774,
          height: 887,
          aspectRatio: "16/9",
          partCode: "SII-PT-03",
        },
      ],
    },
    faqs: [
      // DRAFT_COPY
      {
        question: "Do you supply gears with DIN/AGMA quality grades and heat-treat certs?",
        answer:
          "Yes. Specify module/DP, pressure angle, helix angle, target DIN or AGMA accuracy class, case depth, and HRC hardness on the drawing so gear grinding and heat-treat records align.",
      },
      {
        question: "Can pulleys and sprockets be supplied bored and keyed or taper-bush ready?",
        answer:
          "Both pilot-bored and finish-bored/keyed or taper-lock machined hubs are available per your assembly drawing.",
      },
      {
        question: "Can matched gear sets be paired before shipping?",
        answer:
          "Yes. Pinions and ring/bull gears can be run-checked as matched serial pairs with contact pattern verification before dispatch.",
      },
      {
        question: "How are heavy drive drums and shafts packaged against transit corrosion?",
        answer:
          "Machined bores and teeth receive anti-corrosion oil or VCI wrap inside timber cradles braced against axial shock.",
      },
    ],
    related: ["precision-machining", "castings-forgings", "complete-equipment"],
  },
  {
    slug: "wear-consumables",
    code: "SII-WC",
    title: "Wear & Consumable Components",
    summary:
      "Rubber, polyurethane, UHMWPE, abrasion-resistant steel, liners, scrapers and specialised wear parts.",
    subProducts: [
      "Molded natural & synthetic rubber impact liners",
      "Cast polyurethane screen decks, scrapers & bushings",
      "UHMWPE low-friction chute & hopper flow liners",
      "Cut, beveled & countersunk abrasion-resistant steel plates",
      "Ball mill, apron feeder & transfer chute liners",
      "Primary & secondary conveyor belt scrapers",
    ],
    processes: [
      "Steel backing plate cutting, stud welding & blasting",
      "Elastomer compounding or polyurethane prepolymer casting",
      "Compression vulcanization or AR plate beveling",
      "CNC countersinking, slotting & trimming",
      "Hardness, bond-strength & template verification",
    ],
    wearGuide: [
      {
        wearType: "Heavy Impact & Coarse Rock Drop",
        recommendedMaterial: "Austenitic manganese steel castings or thick rubber-backed impact liners",
        typicalUse: "Primary crusher hoppers, rock boxes, feed chutes",
      },
      {
        wearType: "Sliding Abrasion & Fine Material Flow",
        recommendedMaterial: "Quenched AR steel plate (400–500 HB), high-chrome iron, or UHMWPE (anti-caking)",
        typicalUse: "Transfer chutes, mixer floors, silo cones, aggregate bins",
      },
      {
        wearType: "Corrosive Wet Slurry & High-Fine Fines",
        recommendedMaterial: "Cast polyurethane, natural wear rubber, or high-chrome alloy",
        typicalUse: "Slurry launders, cyclone linings, wet screen decks, belt scrapers",
      },
    ],
    materials: [
      {
        name: "Abrasion-Resistant Steel Plate",
        standardRef: "400 / 450 / 500 HB nominal Q&T plate",
        notes: "Chute plates, mixer blades, grizzly bars",
      },
      {
        name: "Cast Polyurethane",
        standardRef: "Shore A 65–95 / Shore D",
        notes: "Scraper blades, screen panels, hydrocyclone parts",
      },
      {
        name: "Wear-Grade Rubber Compounds",
        standardRef: "ASTM D2000 natural / SBR / EPDM grades",
        notes: "Mill liners, skirtboards, impact bars",
      },
      {
        name: "UHMWPE Engineering Polymer",
        standardRef: "Virgin UHMW-PE sheet & machined profiles",
        notes: "Low-friction bin & hopper release liners",
      },
    ],
    applications: ["mining", "construction", "asphalt", "concrete", "recycling"],
    inspection: [
      "Shore A/D durometer or Brinell hardness sampling per batch",
      "Rubber-to-metal bond adhesion peel testing (on composite liners)",
      "Bolt-pattern & countersink template check for drop-in fit",
      "Compound density & batch traceability certificate",
    ],
    capabilityRange: null,
    leadTime: null,
    moq: null,
    quotationInputs: "OEM part print / sample · Hardness or Shore spec · Bolt pattern",
    images: {
      hero: {
        src: "/images/categories/wear-consumables/specimen.webp",
        alt: "Heavy corrugated wear plates with recessed fixing holes.",
        shotBrief: "Corrugated wear liners",
        width: 1536,
        height: 1024,
        aspectRatio: "3/2",
        partCode: "SII-WC-HERO",
      },
      detail: {
        title: "Wear face and fixing",
        note: "The face profile guides the material. Specify the fixing pattern and service conditions with the part drawing.",
        position: "51% 48%",
      },
      gallery: [
        {
          src: "/images/categories/wear-consumables/gallery-1.webp",
          alt: "Polyurethane and carbide-tipped conveyor belt scraper blades",
          shotBrief: "Conveyor scrapers",
          width: 1200,
          height: 900,
          aspectRatio: "4/3",
          partCode: "SII-WC-01",
        },
        {
          src: "/images/categories/wear-consumables/gallery-2.webp",
          alt: "Molded rubber and polyurethane composite chute liner panels",
          shotBrief: "Rubber/polyurethane liners",
          width: 1200,
          height: 900,
          aspectRatio: "4/3",
          partCode: "SII-WC-02",
        },
        {
          src: "/images/categories/wear-consumables/gallery-3.webp",
          alt: "Stacked abrasion-resistant steel wear plates cut and beveled to drawing",
          shotBrief: "AR plate stack",
          width: 1200,
          height: 900,
          aspectRatio: "4/3",
          partCode: "SII-WC-03",
        },
      ],
    },
    faqs: [
      // DRAFT_COPY
      {
        question: "Can we send a worn sample liner if no CAD drawing exists?",
        answer:
          "While drawing-controlled orders are fastest, engineering support can coordinate physical dimensional capture of worn assemblies if an original drawing is missing (confirm scope via RFQ).",
      },
      {
        question: "How do you select between AR steel, rubber, and polyurethane liners?",
        answer:
          "Impact angle, particle size, moisture/slurry chemistry, and temperature determine whether kinetic rubber, cut-resistant polyurethane, or sliding AR plate delivers longer service life.",
      },
      {
        question: "Are backing plates and studs bonded cleanly during vulcanisation?",
        answer:
          "Steel backing plates are shot-blasted and primed with bonding agents prior to compression vulcanization, then checked for peel resistance and thread cleanliness.",
      },
      {
        question: "Can recurring wear kits be consolidated by plant shutdown schedule?",
        answer:
          "Yes. Liner kits, fasteners, scrapers, and skirts can be kitted and pallet-labeled by machine tag so site crews install directly at shutdown.",
      },
    ],
    related: ["castings-forgings", "engineered-fabrications", "power-transmission"],
  },
  {
    slug: "electrical-automation",
    code: "SII-EA",
    title: "Electrical & Automation",
    summary:
      "Control panels, cable assemblies, electrical enclosures and industrial automation assemblies.",
    subProducts: [
      "PLC & HMI operator control panels",
      "Motor Control Centre (MCC) & VFD drive cabinets",
      "Custom multi-core cable assemblies & field harnesses",
      "IP-rated mild steel & stainless electrical enclosures",
      "Pre-wired junction boxes & conveyor safety switches",
    ],
    processes: [
      "Sheet-metal enclosure fabrication, gasketing & powder coat",
      "DIN-rail, duct & copper busbar backplate assembly",
      "BOM switchgear installation & wire ferruling/labeling",
      "Point-to-point continuity & high-voltage insulation test",
      "Powered Factory Acceptance Test (FAT) & I/O simulation",
      "Shock-protected moisture-barrier export crating",
    ],
    technicalNotes: [
      "IP protection rating options (e.g. IP54 / IP55 / IP65) built to enclosure specification.",
      "Factory Acceptance Test (FAT) with live video or third-party witness option.",
      // TODO_CONFIRM: confirm certified destination-market compliance capabilities (IEC / UL / AS/NZS)
      "Destination-market electrical compliance (IEC / UL / AS/NZS scope confirmed per project at feasibility).",
    ],
    materials: [
      {
        name: "Enclosure Steel",
        standardRef: "CRCA 1.6–2.5 mm / SS 304 / SS 316",
        notes: "Indoor powder-coated or outdoor corrosive plant panels",
      },
      {
        name: "Busbars & Grounding",
        standardRef: "Electrolytic grade ETP copper",
        notes: "Rated to panel fault-current and thermal rise",
      },
      {
        name: "Switchgear & PLC Hardware",
        standardRef: "Buyer-specified global OEM BOM",
        notes: "Sourced through authorised channels for local spares parity",
      },
      {
        name: "Industrial Harnesses",
        standardRef: "Oil/UV-resistant shielded & tray cable",
        notes: "Numbered ferrules and industrial circular/rectangular connectors",
      },
    ],
    applications: ["asphalt", "concrete", "industrial-processing", "recycling"],
    inspection: [
      "100% point-to-point continuity & wire-tag verification against schematic",
      "Megger insulation resistance & dielectric withstand testing",
      "Powered functional Factory Acceptance Test (FAT) I/O simulation",
      "Door gasket compression, earthing continuity & terminal torque audit",
      "As-built schematic pack inside panel pocket & digital PDF",
    ],
    capabilityRange: null,
    leadTime: null,
    moq: null,
    quotationInputs: "Single-line schematic & BOM · IP/NEMA rating · Switchgear brand",
    images: {
      hero: {
        src: "/images/categories/electrical-automation/specimen.webp",
        alt: "An open steel cabinet with DIN-rail components and wiring ducts.",
        shotBrief: "Industrial control cabinet",
        width: 1536,
        height: 1024,
        aspectRatio: "3/2",
        partCode: "SII-EA-HERO",
      },
      detail: {
        title: "DIN rail and cable duct",
        note: "The schematic and terminal schedule establish how the panel is assembled and tested.",
        position: "43% 49%",
      },
      gallery: [
        {
          src: "/images/categories/electrical-automation/gallery-1.webp",
          alt: "Custom-terminated multi-core cable harness assembly",
          shotBrief: "Cable harness",
          width: 1200,
          height: 900,
          aspectRatio: "4/3",
          partCode: "SII-EA-01",
        },
        {
          src: "/images/categories/electrical-automation/gallery-2.webp",
          alt: "Powder-coated industrial steel electrical cabinet enclosure",
          shotBrief: "Enclosure",
          width: 1200,
          height: 900,
          aspectRatio: "4/3",
          partCode: "SII-EA-02",
        },
        {
          src: "/images/categories/electrical-automation/gallery-3.webp",
          alt: "PLC and HMI operator control panel undergoing functional check",
          shotBrief: "PLC/HMI panel",
          width: 1200,
          height: 900,
          aspectRatio: "4/3",
          partCode: "SII-EA-03",
        },
      ],
    },
    faqs: [
      // DRAFT_COPY
      {
        question: "Can panels be built strictly with our specified PLC and switchgear brands?",
        answer:
          "Yes. We build strictly to your approved bill of materials (BOM) and switchgear vendor list so plant electricians can maintain spares locally.",
      },
      {
        question: "Can you fabricate empty IP-rated enclosures separately from wired panels?",
        answer:
          "Yes—both bare powder-coated/stainless enclosures with mounting plates and fully wired, FAT-tested control cabinets can be sourced.",
      },
      {
        question: "How are destination country electrical standards handled?",
        // TODO_CONFIRM: confirm exact regional compliance listings with electrical partner plants
        answer:
          "Target grid voltage, frequency, wiring color codes, and destination compliance requirements must be stated in the RFQ so panel shops quote compliant assemblies.",
      },
      {
        question: "What do you verify during Factory Acceptance Testing (FAT)?",
        answer:
          "Power-up safety checks, interlock logic, emergency-stop loops, VFD parameter readiness, HMI screen mapping, and full I/O simulation are documented before crating.",
      },
    ],
    related: ["complete-equipment", "engineered-fabrications", "hydraulics-pneumatics"],
  },
  {
    slug: "complete-equipment",
    code: "SII-CE",
    title: "Complete Equipment & Assemblies",
    summary:
      "Build-to-print machines, modular equipment, mechanical assemblies and industrial processing systems.",
    subProducts: [
      "Build-to-print OEM machines & processing units",
      "Pre-piped & pre-wired modular industrial skids",
      "Heavy mechanical sub-assemblies ready for line integration",
      "Bulk material handling & screening/washing systems",
    ],
    processes: [
      "Master BOM breakdown & sub-supplier scheduling",
      "Parallel structural fabrication, casting & CNC machining",
      "Sub-assembly mechanical, hydraulic & electrical integration",
      "No-load run-in & Factory Acceptance Test (FAT)",
      "Match-marking, protective disassembly & export crating",
    ],
    technicalNotes: [
      "Single-point technical project management across multi-trade assemblies.",
      "Pre-shipment Factory Acceptance Test (FAT) and third-party inspection readiness.",
      "Complete export documentation pack: packing list, GA drawings, manuals & test certificates.",
    ],
    materials: [
      {
        name: "Mixed Machine BOM",
        standardRef: "Controlled per buyer GA & sub-assembly drawings",
        notes: "Structural frames, machined shafts, castings, hydraulics & panels",
      },
      {
        name: "Bought-Out OEM Hardware",
        standardRef: "Specified bearings, motors, gearboxes & valves",
        notes: "Installed per buyer approved vendor list (AVL)",
      },
      {
        name: "Export Surface Systems",
        standardRef: "Marine-grade epoxy/PU & VCI protection",
        notes: "Specified for ocean freight and outdoor site commissioning",
      },
    ],
    applications: ["mining", "asphalt", "concrete", "industrial-processing", "recycling"],
    inspection: [
      "Stage-wise sub-component inspection before assembly integration",
      "Shaft alignment, belt tension, hydraulic pressure & electrical checks",
      "Documented Factory Acceptance Test (FAT) dry/wet run",
      "Container loading supervision, lashing & moisture protection sign-off",
      "Consolidated quality dossier & maintenance documentation pack",
    ],
    capabilityRange: null,
    leadTime: null,
    moq: null,
    quotationInputs: "GA assembly drawings · Sub-tier BOM · FAT & crating protocol",
    images: {
      hero: {
        src: "/images/categories/complete-equipment/specimen.webp",
        alt: "A skid-mounted screen with a sloping deck and spring isolators.",
        shotBrief: "Modular screening unit",
        width: 1536,
        height: 1024,
        aspectRatio: "3/2",
        partCode: "SII-CE-HERO",
      },
      detail: {
        title: "Screen support and isolators",
        note: "The spring supports separate the vibrating assembly from its skid. Identify the mounting interfaces in the assembly brief.",
        position: "55% 70%",
      },
      gallery: [
        {
          src: "/images/categories/complete-equipment/gallery-1.webp",
          alt: "Manufacturing hall with machine tools and overhead cranes",
          shotBrief: "Assembly hall",
          width: 1536,
          height: 864,
          aspectRatio: "4/3",
          partCode: "SII-CE-01",
        },
        {
          src: "/images/categories/complete-equipment/gallery-2.webp",
          alt: "Factory Acceptance Test check on mechanical assembly before packing",
          shotBrief: "FAT in progress",
          width: 1200,
          height: 900,
          aspectRatio: "4/3",
          partCode: "SII-CE-02",
        },
        {
          src: "/images/categories/complete-equipment/gallery-3.webp",
          alt: "Export-crated industrial assembly loaded into shipping container",
          shotBrief: "Container loading",
          width: 1200,
          height: 900,
          aspectRatio: "4/3",
          partCode: "SII-CE-03",
        },
      ],
    },
    faqs: [
      // DRAFT_COPY
      {
        question: "Do you design proprietary machinery or build strictly to buyer drawings?",
        answer:
          "We operate strictly on a build-to-print / build-to-specification model under buyer IP ownership—your engineering team retains design control while we manage manufacturing and integration.",
      },
      {
        question: "Can we witness the Factory Acceptance Test remotely or on-site before dispatch?",
        answer:
          "Yes. Your engineers can attend in person, appoint an independent third-party surveyor, or review live video + signed dimensional/run-in checklists prior to packing.",
      },
      {
        question: "How is IP protected when an entire machine involves multiple vendors?",
        answer:
          "Sub-assemblies are split logically across specialist plants under NDA so no unapproved third party sees unrelated proprietary subsystems, with final integration at a qualified lead facility.",
      },
      {
        question: "How do you prepare oversized skids for sea freight?",
        answer:
          "Modules are match-marked with stainless tags, hydraulic ports capped, bright machined surfaces VCI-protected, and sub-frames designed around container or flat-rack tie-down points.",
      },
    ],
    related: ["engineered-fabrications", "electrical-automation", "power-transmission"],
  },
];

export function getCategoryBySlug(slug: string): CategoryItem | undefined {
  return categories.find((cat) => cat.slug === (slug as CategorySlug));
}
