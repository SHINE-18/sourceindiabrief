import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowRight, Cpu, Wrench } from "lucide-react";
import { BlueprintGrid } from "@/components/blueprint/BlueprintGrid";
import { PartLabel } from "@/components/blueprint/PartLabel";
import { SmartImage } from "@/components/blueprint/SmartImage";
import { AddToRfqButton } from "@/components/features/AddToRfqButton";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { getCategoryBySlug } from "@/content/categories";
import { getIndustryBySlug, industries } from "@/content/industries";
import { siteConfig } from "@/content/site-config";

export function generateStaticParams() {
  return industries.map((ind) => ({ slug: ind.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ind = getIndustryBySlug(slug);
  if (!ind) return { title: "Industry Not Found" };

  return {
    title: `${ind.title} Equipment & Component Sourcing from India`,
    description: ind.summary.slice(0, 155),
    alternates: { canonical: `/industries/${ind.slug}` },
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ind = getIndustryBySlug(slug);
  if (!ind) notFound();

  const suppliedCategories = ind.categoriesSupplied
    .map((cSlug) => getCategoryBySlug(cSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.domain },
      {
        "@type": "ListItem",
        position: 2,
        name: "Industries",
        item: `${siteConfig.domain}/industries`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: ind.title,
        item: `${siteConfig.domain}/industries/${ind.slug}`,
      },
    ],
  };

  return (
    <main id="main-content" className="flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="relative overflow-hidden border-b border-line-strong py-16 md:py-24">
        <BlueprintGrid variant="dark" />
        <div className="relative mx-auto max-w-[1320px] px-5 sm:px-6 space-y-5">
          <nav aria-label="Breadcrumb" className="font-mono text-xs text-steel">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-accent-2">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/industries" className="hover:text-accent-2">
                  Industries
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-accent-2">{ind.title}</li>
            </ol>
          </nav>

          <PartLabel code={ind.code} label="INDUSTRY SCOPE" />
          <h1 className="max-w-3xl font-display text-4xl font-bold tracking-tight text-text sm:text-5xl">
            {ind.title}
          </h1>
          <p className="max-w-[65ch] text-base leading-relaxed text-steel sm:text-lg">
            {ind.summary}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <ButtonLink href="/submit-rfq" variant="primary" size="lg">
              Submit {ind.title} RFQ
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/what-we-source" variant="secondary" size="lg">
              Browse Component Families
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Typical Equipment + Parts + Failure Modes */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card variant="dark" cornerMarks>
            <span className="font-mono text-xs uppercase tracking-[0.1em] text-accent-2">
              01 · Machinery
            </span>
            <h2 className="mt-2 font-display text-xl font-bold text-text">Typical Equipment</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-steel">
              {ind.typicalEquipment.map((item) => (
                <li key={item} className="border-b border-line pb-2 last:border-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </Card>

          <Card variant="dark" cornerMarks>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-accent-2">
              <Wrench aria-hidden="true" className="h-3.5 w-3.5 text-accent" />
              <span>02 · Sourced Spares &amp; OEM Parts</span>
            </div>
            <h2 className="mt-2 font-display text-xl font-bold text-text">
              Typical Parts We Source
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-text">
              {ind.typicalParts.map((item) => (
                <li key={item} className="border-b border-line pb-2 last:border-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </Card>

          <Card variant="raised" cornerMarks>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-accent">
              <AlertTriangle aria-hidden="true" className="h-3.5 w-3.5" />
              <span>03 · Field Reality</span>
            </div>
            <h2 className="mt-2 font-display text-xl font-bold text-text">
              Common Wear &amp; Failure Issues
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-steel">
              {ind.failureModes.map((item) => (
                <li key={item} className="border-l-2 border-accent pl-3">
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>

      {/* Mining Interactive Machine Explorer Slot (completed in Phase 6) */}
      {ind.slug === "mining" ? (
        <section className="mx-auto max-w-[1320px] px-5 sm:px-6 pb-8">
          <Card variant="raised" cornerMarks className="p-6 sm:p-8">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-accent">
                  <Cpu aria-hidden="true" className="h-4 w-4" />
                  <span>Machine Anatomy Breakdown</span>
                </div>
                <h2 className="font-display text-2xl font-bold text-text">
                  Jaw Crusher &amp; Belt Conveyor Component Map
                </h2>
                <p className="max-w-[60ch] text-sm text-steel">
                  Interactive schematic breakdown for Jaw Crushers and Belt Conveyors (Phase 6)
                  lets maintenance and procurement engineers click assembly zones directly to queue
                  wear parts, shafts, pulleys, and hydraulic assemblies.
                </p>
              </div>
              <ButtonLink href="/submit-rfq" variant="secondary">
                Quote Mining Spares
              </ButtonLink>
            </div>
          </Card>
        </section>
      ) : null}

      {/* Categories We Supply */}
      <section className="surface-paper relative border-y border-line-paper bg-paper py-16 text-paper-ink md:py-20">
        <BlueprintGrid variant="paper" />
        <div className="relative mx-auto max-w-[1320px] px-5 sm:px-6 space-y-8">
          <div className="space-y-2">
            <PartLabel code={`${ind.code}-CAT`} label="CATEGORIES SUPPLIED" variant="paper" />
            <h2 className="font-display text-2xl font-bold text-paper-ink sm:text-3xl">
              Categories We Supply for {ind.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {suppliedCategories.map((cat) => (
              <div
                key={cat.slug}
                className="flex flex-col rounded-[4px] border border-line-paper bg-paper-2 p-5"
              >
                <SmartImage
                  src={cat.images.hero.src}
                  alt={cat.images.hero.alt}
                  width={cat.images.hero.width}
                  height={cat.images.hero.height}
                  aspectRatio="3/2"
                  partCode={cat.code}
                  categorySlug={cat.slug}
                  shotBrief={cat.images.hero.shotBrief}
                  tone="paper"
                />
                <h3 className="mt-4 font-display text-xl font-bold text-paper-ink">
                  <Link href={`/what-we-source/${cat.slug}`} className="hover:text-accent-paper">
                    {cat.title}
                  </Link>
                </h3>
                <p className="mt-1.5 flex-1 text-sm text-paper-steel">{cat.summary}</p>
                <div className="mt-4 flex items-center justify-between gap-2 border-t border-line-paper pt-4">
                  <Link
                    href={`/what-we-source/${cat.slug}`}
                    className="inline-flex items-center gap-1 font-mono text-xs uppercase text-accent-2-paper hover:underline"
                  >
                    Explore <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </Link>
                  <AddToRfqButton
                    id={`cat-${cat.slug}`}
                    type="category"
                    label={cat.title}
                    categorySlug={cat.slug}
                    variant="paper"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-6 py-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[4px] border border-line-strong bg-ink-2 p-8 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold text-text">
              Sourcing replacement wear parts or OEM assemblies for {ind.title.toLowerCase()}?
            </h2>
            <p className="mt-1.5 text-sm text-steel">
              Upload your drawings or part list to start feasibility and supplier matching.
            </p>
          </div>
          <ButtonLink href="/submit-rfq" variant="primary" size="lg">
            Submit RFQ
          </ButtonLink>
        </div>
      </section>
    </main>
  );
}
