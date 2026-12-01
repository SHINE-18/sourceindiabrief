import type { ServiceItem, ServiceSlug } from "./types";

/**
 * Full 4-service directory (DRAFT_COPY, engineer to verify).
 */
export const services: ServiceItem[] = [
  {
    slug: "procurement",
    code: "SRV-01",
    title: "Procurement",
    summary:
      "Drawing-first supplier matching, commercial benchmarking, contract follow-through, and consolidated export dispatch.",
    included: [
      "Technical RFQ packaging across vetted Indian plants",
      "Normalized commercial comparisons (ex-works / FOB / CIF)",
      "Tooling ownership, IP & confidentiality terms alignment",
      "Production milestone scheduling & container consolidation",
      "Export documentation pack (commercial invoice, packing list, certs)",
    ],
    deliverables: [
      "Normalized supplier quotation breakdown with tooling transparency",
      "Confirmed production schedule & milestone inspection plan",
      "Pre-shipment quality & material certificate release dossier",
      "Export shipping documents aligned with Incoterms",
    ],
    whoItIsFor: [
      "OEM procurement managers diversifying single-region supply chains",
      "Aftermarket wear & spares distributors expanding SKU coverage",
      "Equipment builders consolidating multi-part assemblies from separate shops",
    ],
    processSteps: [
      {
        step: "01 · Drawing & BOM Intake",
        detail:
          "Collect controlled 2D/3D drawings, material specs, first-order quantities, and destination Incoterms.",
      },
      {
        step: "02 · Technical Plant Shortlist",
        detail:
          "Match part envelope, metallurgy, and tolerances to audited Indian manufacturers with export history.",
      },
      {
        step: "03 · Sample & Batch Control",
        detail:
          "Track first-article approval before unlocking batch manufacturing and scheduled witness checks.",
      },
      {
        step: "04 · Inspection & Export",
        detail:
          "Release batches only after dimensional, NDT, and packing verification against purchase order specs.",
      },
    ],
    faqs: [
      {
        question: "Do we contract directly with factories or through SourceInIndia?",
        answer:
          "Commercial structure can align with your procurement compliance—whether direct plant contracting with managed sourcing/QA oversight or single-desk consolidated procurement.",
      },
      {
        question: "Can multiple small categories be consolidated into one container?",
        answer:
          "Yes. We coordinate factory readiness windows so castings, machined hardware, and fabricated frames consolidate at port onto one bill of lading.",
      },
      {
        question: "Are tooling and pattern costs kept separate from piece prices?",
        answer:
          "Yes. Pattern, die, or fixture tooling is broken out cleanly from piece pricing with clear ownership terms documented upfront.",
      },
      {
        question: "Which Incoterms do you support?",
        answer:
          "Quotations can be structured for FOB Indian port, CIF destination port, or DDP warehouse delivery depending on your customs broker setup.",
      },
    ],
  },
  {
    slug: "engineering-support",
    code: "SRV-02",
    title: "Engineering Support",
    summary:
      "DFM review, drawing clean-up, tolerance rationalisation, and material or process guidance before tooling is cut.",
    included: [
      "Design for Manufacturability (DFM) review for casting, forging & CNC routes",
      "Drafting cleanup: missing datums, general tolerances, surface roughness & weld callouts",
      "Cross-reference mapping of EN, DIN, JIS, and ASTM alloy equivalents",
      "Pattern allowance, parting-line & machining-stock review with foundries",
    ],
    deliverables: [
      "Redline DFM & tolerance clarification sheet for buyer engineer sign-off",
      "Recommended process route (e.g. sand casting vs fabrication vs forging)",
      "Material equivalence cross-reference note (subject to buyer engineering approval)",
    ],
    whoItIsFor: [
      "Maintenance teams sourcing replacement parts from legacy or incomplete drawings",
      "Design engineers transitioning weldments to castings or cost-optimizing CNC parts",
      "Buyers harmonising European/Australian standards with local mill stock",
    ],
    processSteps: [
      {
        step: "01 · Drawing Audit",
        detail:
          "Review tolerances, GD&T callouts, wall thicknesses, and material designations for quoting clarity.",
      },
      {
        step: "02 · Process Feasibility Check",
        detail:
          "Consult pattern makers, metallurgists, and CNC programmers on draft angles, machining datums, and tooling risk.",
      },
      {
        step: "03 · DFM Feedback Memo",
        detail:
          "Deliver practical suggestions that lower scrap or cycle time without altering functional fit.",
      },
      {
        step: "04 · Controlled Revision Lock",
        detail:
          "Ensure only buyer-approved revision drawings reach the production shop floor.",
      },
    ],
    faqs: [
      {
        question: "Will you alter our tolerances without engineering sign-off?",
        answer:
          "Never. Any DFM or material suggestion is presented as an engineering query for your team to approve or decline in writing.",
      },
      {
        question: "Can you help when legacy drawings lack surface finish or general tolerance notes?",
        answer:
          "Yes. We flag missing callouts (such as ISO 2768 class, Ra finish, or weld leg size) before suppliers guess and build in unnecessary cost or rework risk.",
      },
      {
        question: "When does switching from fabrication to casting make sense?",
        answer:
          "When repeatable volumes justify pattern tooling and multi-part weldments show distortion or high weld-hour costs, we compare both routes side by side.",
      },
    ],
  },
  {
    slug: "inspection-quality",
    code: "SRV-03",
    title: "Inspection & Quality",
    summary:
      "On-site supplier audits, first-article checks, in-process witness points, and documented pre-shipment release.",
    included: [
      "Pre-award technical capability & quality-system supplier audit",
      "First-Article Inspection (FAI) dimension & material witness verification",
      "In-process hold-point inspection (weld NDT, heat treat, balancing)",
      "Pre-shipment final dimensional, visual, coating DFT & packing audit",
    ],
    deliverables: [
      "Photographic & measured First-Article Inspection report",
      "Compiled chemical, mechanical & NDT test certificates (EN 10204 3.1 where applicable)",
      "Pre-shipment release checklist & container loading confirmation",
    ],
    whoItIsFor: [
      "Overseas buyers who cannot fly engineers to India for every batch",
      "Quality leaders requiring verifiable dimensional & metallurgical traceability",
      "Projects with tight bearing fits, pressure testing, or heavy wear-life specs",
    ],
    processSteps: [
      {
        step: "01 · Quality Plan Alignment",
        detail:
          "Define critical-to-quality (CTQ) dimensions, sampling level, and test certs before production starts.",
      },
      {
        step: "02 · First-Article Sign-Off",
        detail:
          "Verify first off-tool samples against every drawing callout before authorizing batch output.",
      },
      {
        step: "03 · In-Process Witness",
        detail:
          "Monitor key intermediate stages—melt chemistry, heat treatment, weld NDT, or hydrostatic pressure tests.",
      },
      {
        step: "04 · Pre-Shipment Release",
        detail:
          "Confirm packaging, VCI rust protection, crate markings, and certificate packs prior to port dispatch.",
      },
    ],
    faqs: [
      {
        question: "What happens if a batch shows non-conformance before dispatch?",
        answer:
          "Non-conforming batches are quarantined at the factory before leaving India. A root-cause and rework/replacement plan is shared with your team—nothing ships unapproved.",
      },
      {
        question: "Can independent third-party inspectors (e.g. SGS / TUV / Bureau Veritas) be coordinated?",
        answer:
          "Yes. If your project requires named third-party witness sign-off, we coordinate scheduling and test-bench readiness at the plant.",
      },
      {
        question: "Do inspection reports include actual measured values rather than pass/fail ticks?",
        answer:
          "Yes. Critical features list nominal, tolerance band, and actual measured readings alongside gauge IDs and photographs.",
      },
    ],
  },
  {
    slug: "supplier-development",
    code: "SRV-04",
    title: "Supplier Development",
    summary:
      "Structured vendor qualification, corrective-action coaching, and recurring delivery/quality scorecards.",
    included: [
      "Multi-gate vendor qualification across capability, quality & export readiness",
      "Tooling, fixture & gauge standardization support on the shop floor",
      "Corrective & Preventive Action (CAPA) follow-through on trial orders",
      "Quarterly on-time delivery & PPM defect scorecard tracking",
    ],
    deliverables: [
      "Facility capability & equipment audit summary before onboarding",
      "Trial-order performance review & process gap closure log",
      "Ongoing supplier scorecard for repeat orders",
    ],
    whoItIsFor: [
      "Industrial OEMs building a multi-year Indian manufacturing base",
      "Companies upgrading Tier-2 domestic shops to export documentation standards",
      "Procurement teams dual-sourcing critical high-volume SKUs",
    ],
    processSteps: [
      {
        step: "01 · Documentation & Desk Screening",
        detail:
          "Verify registrations, machinery lists, calibration logs, and existing export track record.",
      },
      {
        step: "02 · Physical Floor Audit",
        detail:
          "Inspect melting/machining maintenance, gauge control, raw material traceability, and housekeeping.",
      },
      {
        step: "03 · Pilot & Trial Qualification",
        detail:
          "Qualify process repeatability over initial sample and trial batch runs with tight feedback loops.",
      },
      {
        step: "04 · Continuous Scorecard",
        detail:
          "Track batch defect trends, schedule adherence, and response discipline across repeat orders.",
      },
    ],
    faqs: [
      {
        question: "Why use structured supplier development instead of picking the cheapest quote?",
        answer:
          "Low initial quotes often hide weak gauge calibration, inconsistent heat-treatment logs, or sub-contracting surprises. Development builds repeatable export discipline.",
      },
      {
        question: "Can you qualify backup suppliers for high-risk single-source parts?",
        answer:
          "Yes. Dual-sourcing critical components across separate Indian industrial clusters mitigates capacity bottlenecks and regional disruptions.",
      },
      {
        question: "How do you manage IP when developing multiple plants?",
        answer:
          "Drawings are released strictly on a need-to-quote basis under confidentiality obligations, with watermarked revision tracking.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((svc) => svc.slug === (slug as ServiceSlug));
}
