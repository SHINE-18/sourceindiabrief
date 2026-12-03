import { ViewTransition } from "react";
import Link from "next/link";
import { AddToRfqButton } from "@/components/features/AddToRfqButton";
import { SmartImage } from "@/components/blueprint/SmartImage";
import { getCategoryBySlug } from "@/content/categories";
import type { CategorySlug } from "@/content/types";

const disciplines: { label: string; slug: string; families: CategorySlug[] }[] = [
  {
    label: "Metals & fabrication",
    slug: "metals",
    families: ["castings-forgings", "precision-machining", "engineered-fabrications"],
  },
  {
    label: "Motion & wear",
    slug: "motion",
    families: ["hydraulics-pneumatics", "power-transmission", "wear-consumables"],
  },
  {
    label: "Controls & assemblies",
    slug: "assemblies",
    families: ["electrical-automation", "complete-equipment"],
  },
];

export function ComponentCatalogue() {
  return (
    <div className="catalogue surface-paper">
      {disciplines.map(({ label, slug, families }) => (
        <section className="archive-group" key={slug} aria-labelledby={slug}>
          <h2 id={slug}>{label}</h2>
          <div className="archive-cards">
            {families.map((family) => {
              const cat = getCategoryBySlug(family);
              if (!cat) return null;
              const href = `/what-we-source/${cat.slug}`;
              return (
                <article className="family-card" key={cat.slug}>
                  <ViewTransition
                    name={`specimen-${cat.slug}`}
                    default="none"
                    share="specimen-transfer"
                  >
                    <Link href={href} className="family-cover" aria-label={`Explore ${cat.title}`}>
                      <SmartImage
                        {...cat.images.hero}
                        src={`/images/categories/${cat.slug}/preview.webp`}
                        width={720}
                        height={480}
                        categorySlug={cat.slug}
                        showCornerMarks={false}
                        sizes="(max-width: 600px) 92vw, (max-width: 960px) 45vw, 30vw"
                      />
                    </Link>
                  </ViewTransition>
                  <small>{cat.code}</small>
                  <h3>
                    <Link href={href}>{cat.title}</Link>
                  </h3>
                  <p>{cat.summary}</p>
                  {cat.quotationInputs && (
                    <p className="family-inputs">
                      <strong>For quotation</strong> {cat.quotationInputs}
                    </p>
                  )}
                  <div className="family-actions">
                    <Link href={href}>Specs</Link>
                    <Link href={`/submit-rfq?category=${cat.slug}`}>Quote</Link>
                    <AddToRfqButton
                      id={`cat-${cat.slug}`}
                      type="category"
                      label={cat.title}
                      categorySlug={cat.slug}
                      variant="paper"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
