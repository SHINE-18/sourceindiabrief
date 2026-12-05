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
        title="From engineering intent to dependable industrial supply."
        summary="We combine technical understanding, supplier access and procurement discipline to make complex sourcing simpler."
        image="/images/operations/services-hero.webp"
        imageAlt="A ruby-tipped CMM probe touching down on a machined steel bearing housing beside a bevel gear and vernier caliper on a granite inspection plate"
      />
      <section className="site-width service-files" aria-labelledby="service-scope-heading">
        <header className="service-files-heading">
          <h2 id="service-scope-heading" className="opening-label">
            Our services
          </h2>
        </header>
        {services.map((svc, idx) => (
          <article className="service-file" key={svc.slug}>
            <div>
              <h2>
                <Link href={`/services/${svc.slug}`}>{svc.title}</Link>
                <span className="service-number" aria-hidden="true">
                  {String(idx + 1).padStart(2, "0")}.
                </span>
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
      </section>
      <section className="site-width service-contact" aria-label="Contact">
        <h2>Let’s discuss what you need to build, source or manufacture.</h2>
        <Link href="/contact">Start a conversation →</Link>
      </section>
    </main>
  );
}
