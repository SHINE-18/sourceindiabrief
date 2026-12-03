import type { Metadata } from "next";
import Link from "next/link";
import { PageOpening } from "@/components/layout/PageOpening";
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
        label="Services"
        title="Engineering and sourcing capabilities."
        summary="We turn specifications into manufacturing briefs, qualify Indian suppliers and coordinate production. Procurement tracks cost and delivery, while quality assurance checks the finished parts against your requirements."
        image="/images/operations/machining.webp"
        imageAlt="Cutting tool finishing a stepped steel shaft"
      />
      <div className="site-width service-files">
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
