import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckSquare, FileCheck2, ShieldAlert } from "lucide-react";
import { BlueprintGrid } from "@/components/blueprint/BlueprintGrid";
import { CornerMarks } from "@/components/blueprint/CornerMarks";
import { DimensionLine } from "@/components/blueprint/DimensionLine";
import { PartLabel } from "@/components/blueprint/PartLabel";
import { SectionCut } from "@/components/blueprint/SectionCut";
import { SmartImage } from "@/components/blueprint/SmartImage";
import { AddToRfqButton } from "@/components/features/AddToRfqButton";
import { CategoryStickyBar } from "@/components/features/CategoryStickyBar";
import { DynamicProcessVisualiser } from "@/components/features/DynamicFeatures";
import { GalleryLightbox, type ResolvedGalleryItem } from "@/components/features/GalleryLightbox";
import { TrackEventOnMount } from "@/components/features/TrackEventOnMount";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SpecTable } from "@/components/ui/SpecTable";
import { Tag } from "@/components/ui/Tag";
import { categories, getCategoryBySlug } from "@/content/categories";
import { getIndustryBySlug } from "@/content/industries";
import { siteConfig } from "@/content/site-config";
import { getAllInsights } from "@/lib/insights";
import { hasPublicAsset } from "@/lib/media";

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

  const resolvedGallery: ResolvedGalleryItem[] = cat.images.gallery.map((img) => ({
    ...img,
    hasAsset: hasPublicAsset(img.src),
  }));

  const relatedCategories = cat.related
    .map((relSlug) => getCategoryBySlug(relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const relatedIndustries = cat.applications
    .map((indSlug) => getIndustryBySlug(indSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const relatedInsights = getAllInsights(false)
    .filter(
      (post) =>
        post.tags.some((t) => cat.title.toLowerCase().includes(t.toLowerCase())) ||
        post.title.toLowerCase().includes(cat.title.split(" ")[0].toLowerCase())
    )
    .slice(0, 3);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: cat.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* 1. HERO */}
      <section
        id="category-hero-sentinel"
        className="paper-opening surface-paper relative overflow-hidden border-b border-line-paper py-14 md:py-20"
      >
        <BlueprintGrid variant="paper" />
        <div className="relative site-width">
          <nav aria-label="Breadcrumb" className="mb-6 font-mono text-xs text-paper-steel">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-accent-paper">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/what-we-source" className="hover:text-accent-paper">
                  What We Source
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-accent-paper">{cat.title}</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <PartLabel variant="paper" code={cat.code} label="CATEGORY SPECIFICATION" />
              <h1 className="font-display text-4xl font-bold tracking-tight text-paper-ink sm:text-5xl">
                {cat.title}
              </h1>
              <p className="max-w-[60ch] text-base leading-relaxed text-paper-steel sm:text-lg">
                {cat.summary}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <ButtonLink href={`/submit-rfq?category=${cat.slug}`} variant="primary" surface="paper" size="lg" className="max-w-full whitespace-normal">
                  Submit RFQ for {cat.title}
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </ButtonLink>
                <AddToRfqButton
                  variant="paper"
                  id={`cat-${cat.slug}`}
                  type="category"
                  label={cat.title}
                  categorySlug={cat.slug}
                  size="md"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <SmartImage
                src={cat.images.hero.src}
                alt={cat.images.hero.alt}
                width={cat.images.hero.width}
                height={cat.images.hero.height}
                aspectRatio="3/2"
                partCode={cat.images.hero.partCode}
                categorySlug={cat.slug}
                shotBrief={cat.images.hero.shotBrief}
                priority
                showSectionCut
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHAT WE SOURCE + 4. TYPICAL APPLICATIONS + 5. CAPABILITY RANGE */}
      <section className="site-width py-16 md:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Sub-products ruled list */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <PartLabel variant="paper" code={`${cat.code}-SUB`} label="COMPONENT SCOPE" />
              <h2 className="font-display text-2xl font-bold text-paper-ink sm:text-3xl">
                What we source in this family
              </h2>
            </div>

            <ul className="divide-y divide-line-paper rounded-[4px] border border-line-paper bg-paper">
              {cat.subProducts.map((item, idx) => (
                <li key={item} className="flex items-start gap-4 px-5 py-3.5 text-sm sm:text-base">
                  <span className="font-mono text-xs text-accent-paper pt-0.5 shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="text-paper-ink">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right rail: Applications & Capability Range */}
          <div className="lg:col-span-5 space-y-6">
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
            <PartLabel code={`${cat.code}-MAT`} label="INDICATIVE STANDARDS" variant="paper" />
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

      {/* 6. MANUFACTURING PROCESS + 7. QUALITY & INSPECTION */}
      <section className="site-width py-16 md:py-20">
        <div className="space-y-3">
          <PartLabel variant="paper" code={`${cat.code}-PROC`} label="PRODUCTION SEQUENCE" />
          <h2 className="font-display text-2xl font-bold text-paper-ink sm:text-3xl">
            Manufacturing Process &amp; Quality Gates
          </h2>
        </div>

        <DimensionLine variant="paper" label={`${cat.processes.length} CONTROLLED PRODUCTION STAGES`} className="my-8" />

        {cat.slug === "castings-forgings" ? (
          <DynamicProcessVisualiser />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cat.processes.map((step, idx) => (
              <div
                key={step}
                className="relative rounded-[4px] border border-line-paper bg-paper p-5"
              >
                <span className="font-mono text-xs text-accent-paper">
                  STAGE {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="mt-2 font-display text-base font-semibold text-paper-ink">{step}</p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            <h3 className="font-display text-xl font-bold text-paper-ink">
              Quality &amp; Inspection Checklist
            </h3>
            <ul className="space-y-3">
              {cat.inspection.map((check) => (
                <li
                  key={check}
                  className="flex items-start gap-3 rounded-[4px] border border-line-paper bg-paper p-4 text-sm text-paper-ink"
                >
                  <CheckSquare aria-hidden="true" className="h-4 w-4 shrink-0 text-accent-paper mt-0.5" />
                  <span>{check}</span>
                </li>
              ))}
            </ul>
          </div>

          {cat.technicalNotes && cat.technicalNotes.length > 0 ? (
            <div className="lg:col-span-5">
              <Card variant="paper" cornerMarks>
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-accent-paper">
                  <ShieldAlert aria-hidden="true" className="h-4 w-4" />
                  <span>Engineering &amp; Compliance Notes</span>
                </div>
                <ul className="mt-4 space-y-3 text-sm text-paper-steel">
                  {cat.technicalNotes.map((note) => (
                    <li key={note} className="border-l-2 border-accent pl-3">
                      {note}
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          ) : null}
        </div>
      </section>

      <SectionCut />

      {/* 9. GALLERY WITH LIGHTBOX */}
      <section className="site-width py-16 md:py-20">
        <div className="mb-8 space-y-2">
          <PartLabel variant="paper" code={`${cat.code}-MEDIA`} label="INSPECTION & SHOP FLOOR GALLERY" />
          <h2 className="font-display text-2xl font-bold text-paper-ink sm:text-3xl">
            Production &amp; Inspection Views
          </h2>
        </div>

        <GalleryLightbox
          items={resolvedGallery}
          categorySlug={cat.slug}
          categoryTitle={cat.title}
        />
      </section>

      {/* 10. FAQs */}
      <section className="border-t border-line-paper bg-paper/50 py-16 md:py-20">
        <div className="site-width space-y-8">
          <div className="space-y-2">
            <PartLabel variant="paper" code={`${cat.code}-FAQ`} label="PROCUREMENT & ENGINEERING FAQ" />
            <h2 className="font-display text-2xl font-bold text-paper-ink sm:text-3xl">
              Frequently Asked Questions
            </h2>
          </div>

          <Accordion variant="paper"
            items={cat.faqs.map((faq, idx) => ({
              code: `Q${String(idx + 1).padStart(2, "0")}`,
              question: faq.question,
              answer: faq.answer,
            }))}
          />
        </div>
      </section>

      {/* 11. RELATED CATEGORIES + RELATED INSIGHTS */}
      <section className="site-width py-16 md:py-20 space-y-12">
        <div>
          <h2 className="font-display text-2xl font-bold text-paper-ink">Related Categories</h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {relatedCategories.map((rel) => (
              <Card key={rel.slug} variant="paper" cornerMarks hoverable>
                <span className="font-mono text-xs text-accent-paper">{rel.code}</span>
                <h3 className="mt-2 font-display text-lg font-semibold text-paper-ink">
                  <Link href={`/what-we-source/${rel.slug}`} className="hover:text-accent-paper">
                    {rel.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm text-paper-steel">{rel.summary}</p>
              </Card>
            ))}
          </div>
        </div>

        {relatedInsights.length > 0 ? (
          <div>
            <h2 className="font-display text-2xl font-bold text-paper-ink">Related Insights</h2>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {relatedInsights.map((post) => (
                <Card key={post.slug} variant="paper" cornerMarks hoverable>
                  <span className="font-mono text-[11px] uppercase text-accent-paper">
                    {post.category}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-paper-ink">
                    <Link href={`/insights/${post.slug}`} className="hover:text-accent-paper">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm text-paper-steel">{post.excerpt}</p>
                </Card>
              ))}
            </div>
          </div>
        ) : null}
      </section>

      {/* 12. STICKY CATEGORY CTA BAR */}
      <CategoryStickyBar
        sentinelId="category-hero-sentinel"
        categorySlug={cat.slug}
        categoryCode={cat.code}
        categoryTitle={cat.title}
      />
    </main>
  );
}
