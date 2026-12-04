import type { Metadata } from "next";
import Link from "next/link";
import { PageOpening } from "@/components/layout/PageOpening";
import { industries } from "@/content/industries";

export const metadata: Metadata = {
  title: "Industries We Supply",
  description:
    "Explore industrial sectors, the equipment they operate, and the component families we source for them.",
};

export default function IndustriesOverviewPage() {
  return (
    <main id="main-content">
      <PageOpening
        label="Industries"
        title="Industrial capability for demanding sectors."
        summary="We support global businesses that value technical precision, dependable supply and long-term manufacturing relationships."
        image="/images/editorial/industries.webp"
        imageAlt="Conveyor belts above a crushed stone stockpile"
      />
      <div className="site-width industry-files">
        {industries.map((ind) => (
          <article key={ind.slug}>
            <p className="opening-label">{ind.code}</p>
            <h2>
              <Link href={`/industries/${ind.slug}`}>{ind.title}</Link>
            </h2>
            <p>{ind.summary}</p>
            <details>
              <summary>Typical equipment</summary>
              <ul>
                {ind.typicalEquipment.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </details>
            <Link href={`/industries/${ind.slug}`}>Parts and failure modes</Link>
          </article>
        ))}
      </div>
    </main>
  );
}
