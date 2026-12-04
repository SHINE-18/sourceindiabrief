import type { Metadata } from "next";
import Link from "next/link";
import { PageOpening } from "@/components/layout/PageOpening";
import { CapabilitiesList } from "@/components/features/CapabilitiesList";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Services — Sourcing, Engineering & QA",
  description:
    "Drawing-first procurement, engineering support, pre-shipment inspection and supplier development.",
};

export default function ServicesOverviewPage() {
  return (
    <main id="main-content">
      <PageOpening
        label="Capabilities"
        title="From engineering intent to dependable industrial supply."
        summary="We combine technical understanding, supplier access and procurement discipline to make complex sourcing simpler."
        image="/images/operations/machining.webp"
        imageAlt="Cutting tool finishing a stepped steel shaft"
      />
      <div className="site-width service-files">
        <CapabilitiesList />
        {services.map((svc) => (
          <article className="service-file" key={svc.slug}>
            <div>
              <p className="opening-label">{svc.code}</p>
              <h2>
                <Link href={`/services/${svc.slug}`}>{svc.title}</Link>
              </h2>
            </div>
            <div>
              <p>{svc.summary}</p>
              <ul>
                {svc.included.slice(0, 3).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link href={`/services/${svc.slug}`}>Explore service scope</Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
