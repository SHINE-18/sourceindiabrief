import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, FileText, Users } from "lucide-react";
import { BlueprintGrid } from "@/components/blueprint/BlueprintGrid";
import { DimensionLine } from "@/components/blueprint/DimensionLine";
import { PartLabel } from "@/components/blueprint/PartLabel";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { getServiceBySlug, services } from "@/content/services";
import { siteConfig } from "@/content/site-config";

export function generateStaticParams() {
  return services.map((svc) => ({ slug: svc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const svc = getServiceBySlug(slug);
  if (!svc) return { title: "Service Not Found" };

  return {
    title: `${svc.title} — Industrial Sourcing Service`,
    description: svc.summary.slice(0, 155),
    alternates: { canonical: `/services/${svc.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const svc = getServiceBySlug(slug);
  if (!svc) notFound();

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: svc.title,
    description: svc.summary,
    provider: {
      "@type": "Organization",
      name: siteConfig.siteName,
      url: siteConfig.domain,
    },
    areaServed: "Worldwide",
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.domain },
      { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.domain}/services` },
      {
        "@type": "ListItem",
        position: 3,
        name: svc.title,
        item: `${siteConfig.domain}/services/${svc.slug}`,
      },
    ],
  };

  return (
    <main id="main-content" className="flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="paper-opening surface-paper relative overflow-hidden border-b border-line-paper py-16 md:py-24">
        <BlueprintGrid variant="paper" />
        <div className="relative site-width space-y-5">
          <nav aria-label="Breadcrumb" className="font-mono text-xs text-paper-steel">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-accent-paper">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/services" className="hover:text-accent-paper">
                  Services
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-accent-paper">{svc.title}</li>
            </ol>
          </nav>

          <PartLabel variant="paper" code={svc.code} label="SERVICE SPECIFICATION" />
          <h1 className="max-w-3xl font-display text-4xl font-bold tracking-tight text-paper-ink sm:text-5xl">
            {svc.title}
          </h1>
          <p className="max-w-[65ch] text-base leading-relaxed text-paper-steel sm:text-lg">
            {svc.summary}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <ButtonLink href="/submit-rfq" variant="primary" surface="paper" size="lg" className="max-w-full whitespace-normal">
              Submit RFQ
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/how-we-work" variant="secondary" surface="paper" size="lg">
              See Full Workflow
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Included & Deliverables */}
      <section className="site-width py-16 md:py-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <Card variant="paper" cornerMarks className="lg:col-span-6 p-7">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-accent-paper">
              <CheckCircle2 aria-hidden="true" className="h-4 w-4 text-accent-paper" />
              <span>What Is Included</span>
            </div>
            <ul className="mt-5 space-y-3 text-sm sm:text-base text-paper-ink">
              {svc.included.map((item) => (
                <li key={item} className="flex items-start gap-3 border-b border-line-paper pb-3 last:border-0 last:pb-0">
                  <span className="h-1.5 w-1.5 bg-accent mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <div className="lg:col-span-6 space-y-6">
            <Card variant="paper" cornerMarks className="p-7">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-accent-paper">
                <FileText aria-hidden="true" className="h-4 w-4 text-accent-paper" />
                <span>Concrete Deliverables</span>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-paper-steel">
                {svc.deliverables.map((deliv) => (
                  <li key={deliv} className="flex items-start gap-2.5">
                    <span className="font-mono text-accent-paper">→</span>
                    <span className="text-paper-ink">{deliv}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card variant="paper" className="p-7">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-accent-paper">
                <Users aria-hidden="true" className="h-4 w-4" />
                <span>Who It&apos;s For</span>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-paper-steel">
                {svc.whoItIsFor.map((persona) => (
                  <li key={persona} className="border-l-2 border-accent/60 pl-3">
                    {persona}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Process Steps on Paper */}
      <section className="surface-paper relative border-y border-line-paper bg-paper py-16 text-paper-ink md:py-20">
        <BlueprintGrid variant="paper" />
        <div className="relative site-width space-y-8">
          <div className="space-y-2">
            <PartLabel code={`${svc.code}-EXEC`} label="EXECUTION STEPS" variant="paper" />
            <h2 className="font-display text-2xl font-bold text-paper-ink sm:text-3xl">
              How {svc.title} Works
            </h2>
          </div>

          <DimensionLine label="MILESTONE SEQUENCE" variant="paper" />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {svc.processSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-[4px] border border-line-paper bg-paper-2 p-5"
              >
                <p className="font-mono text-xs font-semibold text-accent-paper">{step.step}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-paper-steel">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs + CTA */}
      <section className="site-width py-16 md:py-20 space-y-12">
        <div className="space-y-6">
          <h2 className="font-display text-2xl font-bold text-paper-ink">Service Questions</h2>
          <Accordion variant="paper"
            items={svc.faqs.map((faq, idx) => ({
              code: `Q${String(idx + 1).padStart(2, "0")}`,
              question: faq.question,
              answer: faq.answer,
            }))}
          />
        </div>

        <div className="flex flex-col items-start justify-between gap-6 rounded-[4px] border border-line-paper bg-paper p-8 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold text-paper-ink">
              Need {svc.title.toLowerCase()} on your next component package?
            </h2>
            <p className="mt-1.5 text-sm text-paper-steel">
              Share your engineering drawings and specification pack to get started.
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
