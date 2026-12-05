import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, FileCheck2 } from "lucide-react";
import { BlueprintGrid } from "@/components/blueprint/BlueprintGrid";
import { CornerMarks } from "@/components/blueprint/CornerMarks";
import { FamilySpecimen } from "@/components/features/FamilySpecimen";
import { AddToRfqButton } from "@/components/features/AddToRfqButton";
import { TrackEventOnMount } from "@/components/features/TrackEventOnMount";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SpecTable } from "@/components/ui/SpecTable";
import { Tag } from "@/components/ui/Tag";
import { categories, getCategoryBySlug } from "@/content/categories";
import { getIndustryBySlug } from "@/content/industries";
import { siteConfig } from "@/content/site-config";

export function generateStaticParams() {
  return categories.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) {
    return { title: "Category Not Found" };
  }

  return {
    title: `${cat.title} Sourcing from India`,
    description: cat.summary.slice(0, 155),
    alternates: {
      canonical: `/what-we-source/${cat.slug}`,
    },
  };
}

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) notFound();

  const relatedIndustries = cat.applications
    .map((indSlug) => getIndustryBySlug(indSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.domain },
      {
        "@type": "ListItem",
        position: 2,
        name: "What We Source",
        item: `${siteConfig.domain}/what-we-source`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: cat.title,
        item: `${siteConfig.domain}/what-we-source/${cat.slug}`,
      },
    ],
  };

  return (
    <main id="main-content" className="flex-1">
      <TrackEventOnMount event="category_view" props={{ category: cat.slug }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section id="category-hero-sentinel" className="family-opening">
        <div className="site-width">
          <Link href="/what-we-source" className="family-back">
            <ArrowLeft size={18} aria-hidden="true" />
            <span>Back to component index</span>
          </Link>
          <header className="family-heading">
            <div>
              <p className="opening-label">What we source</p>
              <h1>{cat.title}</h1>
            </div>
            <div>
              <p>{cat.summary}</p>
              <div className="family-quote">
                <ButtonLink href={`/submit-rfq?category=${cat.slug}`}>Request a quotation</ButtonLink>
                <AddToRfqButton variant="paper" id={`cat-${cat.slug}`} type="category" label={cat.title} categorySlug={cat.slug} />
              </div>
            </div>
          </header>
          <FamilySpecimen slug={cat.slug} image={cat.images.hero} detail={cat.images.detail} products={cat.subProducts} />

        </div>
      </section>

      {/* 2. WHAT WE SOURCE + 4. TYPICAL APPLICATIONS + 5. CAPABILITY RANGE */}
      <section className="site-width py-16 md:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Right rail: Applications & Capability Range */}
          <div className="lg:col-span-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            <Card variant="paper" cornerMarks>
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-accent-paper">
                Typical Applications
              </span>
              <h2 className="mt-2 font-display text-xl font-semibold text-paper-ink">
                Industries supplied
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {relatedIndustries.map((ind) => (
                  <Tag key={ind.slug} href={`/industries/${ind.slug}`} variant="paper">
                    {ind.title}
                  </Tag>
                ))}
              </div>
            </Card>

            {/* 5. Capability Range (only render metrics if non-null; else feasibility check card) */}
            {cat.capabilityRange &&
            (cat.capabilityRange.weightRange ||
              cat.capabilityRange.sizeEnvelope ||
              cat.capabilityRange.toleranceRange) ? (
              <Card variant="paper" cornerMarks>
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-accent-paper">
                  Envelope
                </span>
                <h2 className="mt-2 font-display text-xl font-semibold text-paper-ink">
                  Capability Range
                </h2>
                <dl className="mt-4 space-y-2 text-sm">
                  {cat.capabilityRange.weightRange ? (
                    <div className="flex justify-between gap-4 border-b border-line-paper pb-2">
                      <dt className="text-paper-steel">Weight</dt>
                      <dd className="font-mono text-paper-ink">{cat.capabilityRange.weightRange}</dd>
                    </div>
                  ) : null}
                  {cat.capabilityRange.sizeEnvelope ? (
                    <div className="flex justify-between gap-4 border-b border-line-paper pb-2">
                      <dt className="text-paper-steel">Envelope</dt>
                      <dd className="font-mono text-paper-ink">{cat.capabilityRange.sizeEnvelope}</dd>
                    </div>
                  ) : null}
                  {cat.capabilityRange.toleranceRange ? (
                    <div className="flex justify-between gap-4">
                      <dt className="text-paper-steel">Tolerance</dt>
                      <dd className="font-mono text-paper-ink">{cat.capabilityRange.toleranceRange}</dd>
                    </div>
                  ) : null}
                </dl>
              </Card>
            ) : (
              <Card variant="paper" cornerMarks>
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-accent-paper">
                  <FileCheck2 aria-hidden="true" className="h-4 w-4" />
                  <span>Drawing Feasibility</span>
                </div>
                <h2 className="mt-2 font-display text-xl font-semibold text-paper-ink">
                  Share your drawing for a feasibility check
                </h2>
                <p className="mt-2 text-sm text-paper-steel">
                  Part weight, envelope dimensions, alloy grade, and critical GD&amp;T tolerances
                  determine which qualified plant is matched. Send a STEP or PDF drawing for a
                  route confirmation.
                </p>
                <div className="mt-4">
                  <ButtonLink
                    href={`/submit-rfq?category=${cat.slug}`}
                    variant="secondary" surface="paper"
                    size="sm"
                  >
                    Check Feasibility via RFQ
                  </ButtonLink>
                </div>
              </Card>
            )}

            {/* 8. Lead Time & MOQ Guidance (hidden automatically if both null) */}
            {cat.leadTime || cat.moq ? (
              <Card variant="paper">
                <h2 className="font-display text-lg font-semibold text-paper-ink">
                  Lead Time &amp; Order Guidance
                </h2>
                <dl className="mt-3 space-y-2 text-sm">
                  {cat.leadTime ? (
                    <div>
                      <dt className="font-mono text-xs text-accent-paper">Typical Lead Time</dt>
                      <dd className="text-paper-ink">{cat.leadTime}</dd>
                    </div>
                  ) : null}
                  {cat.moq ? (
                    <div>
                      <dt className="font-mono text-xs text-accent-paper">MOQ Guidance</dt>
                      <dd className="text-paper-ink">{cat.moq}</dd>
                    </div>
                  ) : null}
                </dl>
              </Card>
            ) : null}
          </div>
        </div>
      </section>

      {/* 3. MATERIALS & STANDARDS ON DRAFTING PAPER */}
      <section className="surface-paper relative border-y border-line-paper bg-paper py-16 text-paper-ink md:py-20">
        <BlueprintGrid variant="paper" />
        <div className="relative site-width space-y-8">
          <div className="space-y-2">
            <h2 className="font-display text-2xl font-bold text-paper-ink sm:text-3xl">
              Materials &amp; Standards
            </h2>
          </div>

          <SpecTable
            variant="paper"
            caption={`${cat.title} — Reference Alloys & Specifications`}
            columns={["Material Group", "Indicative Standard", "Typical Component Role"]}
            rows={cat.materials.map((m) => ({
              label: m.name,
              spec: m.standardRef,
              notes: m.notes,
            }))}
            footnote="Indicative references. Final specifications confirmed per drawing."
          />

          {/* Wear Guide (Wear & Consumables specific) */}
          {cat.wearGuide && cat.wearGuide.length > 0 ? (
            <div className="space-y-4 pt-4">
              <h3 className="font-display text-xl font-bold text-paper-ink">
                Choose by wear type: impact vs sliding abrasion vs corrosive slurry
              </h3>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {cat.wearGuide.map((item) => (
                  <div
                    key={item.wearType}
                    className="relative rounded-[4px] border border-line-paper bg-paper-2 p-5"
                  >
                    <CornerMarks tone="paper" size="sm" />
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-accent-paper">
                      {item.wearType}
                    </p>
                    <p className="mt-2 text-sm font-medium text-paper-ink">
                      {item.recommendedMaterial}
                    </p>
                    <p className="mt-2 text-xs text-paper-steel">Typical: {item.typicalUse}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <section className="site-width family-more" aria-labelledby="family-more-title">
        <h2 id="family-more-title">Explore other component families</h2>
        <nav aria-label="Other component families">
          {cat.related.map((slug) => getCategoryBySlug(slug)).filter((family): family is NonNullable<typeof family> => family != null && family.slug !== cat.slug).slice(0, 3).map((family) => (
            <Link href={`/what-we-source/${family.slug}`} key={family.slug}>
              <Image src={`/images/categories/${family.slug}/preview.webp`} alt="" width={480} height={320} sizes="(max-width: 600px) 75vw, 30vw" />
              <span className="family-more-title">{family.title}<span aria-hidden="true">↗</span></span>
            </Link>
          ))}
        </nav>
      </section>

    </main>
  );
}
