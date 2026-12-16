import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PageOpening } from "@/components/layout/PageOpening";
import { DynamicClusterMap } from "@/components/features/DynamicFeatures";
import { ButtonLink } from "@/components/ui/Button";
import "./why-india.css";

export const metadata: Metadata = {
  title: "Why India — Manufacturing regions and sourcing risks",
  description:
    "Explore India’s manufacturing regions and compare the quality, logistics and drawing controls involved in sourcing industrial components.",
};

const advantages = [
  [
    "Specialist manufacturing regions",
    "Regional clusters bring foundries, machine shops and testing labs closer together.",
  ],
  [
    "Engineering and testing",
    "Check whether a supplier can verify the alloy composition and critical dimensions on your drawing.",
  ],
  [
    "Cost at your destination",
    "Compare the full cost per part, including tooling, machining, inspection, packing and freight.",
  ],
  [
    "Export routes",
    "Ports on both coasts give you shipping options for container loads and oversized equipment.",
  ],
];

const controls = [
  [
    "Material quality",
    "Heat treatment or dimensions can vary between the first sample and later batches.",
    "Agree on the inspection plan before ordering. Check the first article, material certificates and finished parts before shipment.",
  ],
  [
    "Drawing revisions",
    "An unclear tolerance or missing surface finish can prevent two parts from fitting.",
    "Resolve drawing queries and record approval of the current revision before tooling begins.",
  ],
  [
    "Packing and delivery",
    "Moisture, poor bracing or separate dispatches can damage parts or delay loading.",
    "Specify corrosion protection and bracing, consolidate shipments and check loading and export documents.",
  ],
  [
    "Confidentiality",
    "Sharing drawings too widely makes it harder to control access and revisions.",
    "Limit access to the suppliers needed for the quotation. Agree on an NDA when required and track the revisions shared.",
  ],
];

export default function WhyIndiaPage() {
  return (
    <main id="main-content" className="why-india flex-1">
      <PageOpening
        label="Why India"
        title="From foundry to finishing shop."
        summary="Explore where India’s manufacturers cast, forge, fabricate and machine industrial parts, and how to assess suppliers for low and medium production volumes."
        image="/images/editorial/why-india.webp"
        imageAlt="Forklift carrying a timber crate beside a shipping container"
      >
        <a className="region-link" href="#regions">
          Explore manufacturing regions <ArrowDown size={18} aria-hidden />
        </a>
      </PageOpening>

      <section className="site-width india-section" aria-labelledby="advantages-title">
        <p className="opening-label">Sourcing advantages</p>
        <h2 id="advantages-title">Why source from India?</h2>
        <div className="india-benefits">
          <div className="foundry-photo">
            <Image
              src="/images/editorial/housing-inspection.webp"
              alt="Engineer inspecting the machined flange of a cast housing"
              style={{ objectPosition: "70% 35%" }}
              fill
              sizes="(max-width: 1023px) 90vw, (min-width: 1740px) 748px, 44vw"
            />
          </div>
          <ol>
            {advantages.map(([title, detail]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="india-controls india-section" aria-labelledby="controls-title">
        <div className="site-width">
          <p className="opening-label">Risk management</p>
          <h2 id="controls-title">From drawing review to dispatch</h2>
          <table aria-labelledby="controls-title">
            <thead>
              <tr>
                <th scope="col">Area</th>
                <th scope="col">What can go wrong</th>
                <th scope="col">How to manage it</th>
              </tr>
            </thead>
            <tbody>
              {controls.map(([title, risk, control]) => (
                <tr key={title}>
                  <th scope="row">{title}</th>
                  <td>
                    <span aria-hidden>Risk</span>
                    {risk}
                  </td>
                  <td>
                    <span aria-hidden>Control</span>
                    {control}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="regions" className="site-width india-section" aria-labelledby="regions-title">
        <p className="opening-label">Regional capabilities</p>
        <h2 id="regions-title">Manufacturing regions</h2>
        <p className="region-guide">
          Select a city to explore typical processes and component families. These examples are
          indicative. Supplier suitability depends on your drawings and volumes.
        </p>
        <DynamicClusterMap />
      </section>
      <section className="india-enquiry">
        <div className="site-width">
          <div>
            <h2>Where could your part be made?</h2>
            <p>Share your drawing, order quantity and destination for a sourcing review.</p>
          </div>
          <ButtonLink href="/submit-rfq" size="lg">
            Submit RFQ <ArrowUpRight size={18} aria-hidden />
          </ButtonLink>
        </div>
      </section>
    </main>
  );
}
