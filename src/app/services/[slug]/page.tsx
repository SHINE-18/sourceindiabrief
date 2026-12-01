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
                <Link href="/services" className="hover:text-accent-2">
                  Services
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-accent-2">{svc.title}</li>
            </ol>
          </nav>

          <PartLabel code={svc.code} label="SERVICE SPECIFICATION" />
          <h1 className="max-w-3xl font-display text-4xl font-bold tracking-tight text-text sm:text-5xl">
            {svc.title}
          </h1>
          <p className="max-w-[65ch] text-base leading-relaxed text-steel sm:text-lg">
            {svc.summary}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <ButtonLink href="/submit-rfq" variant="primary" size="lg">
              Submit RFQ
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/how-we-work" variant="secondary" size="lg">
              See Full Workflow
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Included & Deliverables */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <Card variant="dark" cornerMarks className="lg:col-span-6 p-7">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-accent-2">
              <CheckCircle2 aria-hidden="true" className="h-4 w-4 text-accent" />
              <span>What Is Included</span>
            </div>
            <ul className="mt-5 space-y-3 text-sm sm:text-base text-text">
              {svc.included.map((item) => (
                <li key={item} className="flex items-start gap-3 border-b border-line pb-3 last:border-0 last:pb-0">
                  <span className="h-1.5 w-1.5 bg-accent mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <div className="lg:col-span-6 space-y-6">
            <Card variant="raised" cornerMarks className="p-7">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-accent-2">
                <FileText aria-hidden="true" className="h-4 w-4 text-accent-2" />
                <span>Concrete Deliverables</span>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-steel">
                {svc.deliverables.map((deliv) => (
                  <li key={deliv} className="flex items-start gap-2.5">
                    <span className="font-mono text-accent-2">→</span>
                    <span className="text-text">{deliv}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card variant="dark" className="p-7">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-accent">
                <Users aria-hidden="true" className="h-4 w-4" />
                <span>Who It&apos;s For</span>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-steel">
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
        <div className="relative mx-auto max-w-[1320px] px-5 sm:px-6 space-y-8">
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
      <section className="mx-auto max-w-[1320px] px-5 sm:px-6 py-16 md:py-20 space-y-12">
        <div className="space-y-6">
          <h2 className="font-display text-2xl font-bold text-text">Service Questions</h2>
          <Accordion
            items={svc.faqs.map((faq, idx) => ({
              code: `Q${String(idx + 1).padStart(2, "0")}`,
              question: faq.question,
              answer: faq.answer,
            }))}
          />
        </div>

        <div className="flex flex-col items-start justify-between gap-6 rounded-[4px] border border-line-strong bg-ink-2 p-8 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold text-text">
              Need {svc.title.toLowerCase()} on your next component package?
            </h2>
            <p className="mt-1.5 text-sm text-steel">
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
