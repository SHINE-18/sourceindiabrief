import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from "lucide-react";
import type { HTMLAttributes, ReactNode } from "react";
import { BlueprintGrid } from "@/components/blueprint/BlueprintGrid";
import { PartLabel } from "@/components/blueprint/PartLabel";
import { NewsletterForm } from "@/components/features/NewsletterForm";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { siteConfig } from "@/content/site-config";
import {
  extractHeadings,
  getAllInsights,
  getInsightBySlug,
  slugifyHeading,
} from "@/lib/insights";

export function generateStaticParams() {
  return getAllInsights(true).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getInsightBySlug(slug, true);
  if (!post) return { title: "Article Not Found" };

  return {
    title: post.title,
    description: post.excerpt.slice(0, 155),
    alternates: { canonical: `/insights/${post.slug}` },
  };
}

function getTextFromChildren(children: ReactNode): string {
  if (typeof children === "string") return children;
  if (Array.isArray(children)) return children.map(getTextFromChildren).join("");
  return "";
}

const mdxComponents = {
  h2: ({ children, ...props }: HTMLAttributes<HTMLHeadingElement>) => {
    const id = slugifyHeading(getTextFromChildren(children));
    return (
      <h2
        id={id}
        className="mt-10 mb-3 scroll-mt-24 font-display text-2xl font-bold text-paper-ink border-b border-line-paper pb-2"
        {...props}
      >
        {children}
      </h2>
    );
  },
  h3: ({ children, ...props }: HTMLAttributes<HTMLHeadingElement>) => {
    const id = slugifyHeading(getTextFromChildren(children));
    return (
      <h3
        id={id}
        className="mt-7 mb-2 scroll-mt-24 font-display text-lg font-semibold text-accent-paper"
        {...props}
      >
        {children}
      </h3>
    );
  },
  p: ({ children, ...props }: HTMLAttributes<HTMLParagraphElement>) => (
    <p className="mb-4 max-w-[72ch] text-base leading-relaxed text-paper-steel" {...props}>
      {children}
    </p>
  ),
  ul: ({ children, ...props }: HTMLAttributes<HTMLUListElement>) => (
    <ul className="mb-5 list-disc space-y-2 pl-6 text-paper-steel" {...props}>
      {children}
    </ul>
  ),
  ol: ({ children, ...props }: HTMLAttributes<HTMLOListElement>) => (
    <ol className="mb-5 list-decimal space-y-2 pl-6 text-paper-steel" {...props}>
      {children}
    </ol>
  ),
  li: ({ children, ...props }: HTMLAttributes<HTMLLIElement>) => (
    <li className="leading-relaxed" {...props}>
      {children}
    </li>
  ),
  strong: ({ children, ...props }: HTMLAttributes<HTMLElement>) => (
    <strong className="font-semibold text-paper-ink" {...props}>
      {children}
    </strong>
  ),
};

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getInsightBySlug(slug, true);
  if (!post) notFound();

  const headings = extractHeadings(post.content);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.siteName,
      url: siteConfig.domain,
    },
    mainEntityOfPage: `${siteConfig.domain}/insights/${post.slug}`,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.domain },
      { "@type": "ListItem", position: 2, name: "Insights", item: `${siteConfig.domain}/insights` },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `${siteConfig.domain}/insights/${post.slug}`,
      },
    ],
  };

  return (
    <main id="main-content" className="flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="paper-opening surface-paper relative overflow-hidden border-b border-line-paper py-14 md:py-20">
        <BlueprintGrid variant="paper" />
        <div className="relative site-width space-y-5">
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-accent-paper hover:text-paper-ink"
          >
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
            All Insights
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <PartLabel variant="paper" code={post.category.toUpperCase()} />
            {post.status === "draft" ? (
              <Tag variant="paper">DRAFT · DEV ONLY</Tag>
            ) : null}
          </div>

          <h1 className="max-w-4xl font-display text-3xl font-bold tracking-tight text-paper-ink sm:text-5xl">
            {post.title}
          </h1>

          <p className="max-w-[68ch] text-base leading-relaxed text-paper-steel sm:text-lg">
            {post.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-paper-steel pt-2">
            <span className="inline-flex items-center gap-1.5">
              <User aria-hidden="true" className="h-3.5 w-3.5 text-accent-paper" />
              {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar aria-hidden="true" className="h-3.5 w-3.5 text-accent-paper" />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock aria-hidden="true" className="h-3.5 w-3.5 text-accent-paper" />
              {post.readingTimeMinutes} min read
            </span>
          </div>
        </div>
      </section>

      <section className="site-width py-14 md:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Article Body */}
          <article className="lg:col-span-8">
            <MDXRemote source={post.content} components={mdxComponents} />

            {/* Related RFQ CTA */}
            <div className="mt-12 rounded-[4px] border border-line-paper bg-paper p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1.5">
                <p className="font-mono text-xs uppercase text-accent-paper">Apply to your parts</p>
                <h2 className="font-display text-xl font-bold text-paper-ink">
                  Have drawings ready for quoting or feasibility review?
                </h2>
              </div>
              <ButtonLink href="/submit-rfq" variant="primary" size="md" className="shrink-0">
                Submit RFQ
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </ButtonLink>
            </div>

            {/* Article Footer Newsletter */}
            <Card variant="paper" cornerMarks className="mt-8 p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-xl font-bold text-paper-ink">
                Subscribe to Market Intelligence &amp; Sourcing Guides
              </h2>
              <NewsletterForm />
            </Card>
          </article>

          {/* Table of Contents */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 space-y-6">
              {headings.length > 0 ? (
                <Card variant="paper" cornerMarks className="p-6">
                  <p className="font-mono text-xs uppercase tracking-[0.1em] text-accent-paper mb-3">
                    Contents
                  </p>
                  <nav aria-label="Table of contents">
                    <ul className="space-y-2 text-sm">
                      {headings.map((h) => (
                        <li key={h.id} className={h.level === 3 ? "pl-3 text-xs" : ""}>
                          <a
                            href={`#${h.id}`}
                            className="text-paper-steel hover:text-accent-paper transition-colors"
                          >
                            {h.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </Card>
              ) : null}

              {post.tags.length > 0 ? (
                <Card variant="paper" className="p-6 space-y-3">
                  <p className="font-mono text-xs uppercase tracking-[0.1em] text-paper-steel">Topics</p>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <Tag key={tag} variant="paper">
                        {tag}
                      </Tag>
                    ))}
                  </div>
                </Card>
              ) : null}
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
