"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Search } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import type { InsightCategory, InsightPost } from "@/content/types";
import { cn } from "@/lib/cn";

const filterOptions: Array<"All" | InsightCategory> = [
  "All",
  "Technical",
  "Sourcing Guides",
  "Market Intelligence",
];

export function InsightsListingClient({ posts }: { posts: InsightPost[] }) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | InsightCategory>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const catMatch = selectedCategory === "All" || post.category === selectedCategory;
      const textMatch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [posts, selectedCategory, query]);

  if (posts.length === 0) {
    return (
      <Card variant="paper" cornerMarks className="p-8 sm:p-10 space-y-3">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-accent-paper">
          Editorial Queue
        </p>
        <h2 className="font-display text-2xl font-bold text-paper-ink">
          Engineering &amp; sourcing notes are being finalized for publication
        </h2>
        <p className="max-w-[60ch] text-sm text-paper-steel">
          Subscribe below to be notified as technical guides on castings, wear alloys, foundry
          audits, and Incoterms are published—or submit a drawing directly through our RFQ Desk.
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4 border-b border-line-paper pb-6 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="Filter insights by category" className="flex flex-wrap gap-2">
          {filterOptions.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "min-h-10 rounded-[4px] border px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.08em] transition-colors cursor-pointer",
                  active
                    ? "border-accent bg-accent text-ink font-semibold"
                    : "border-line-paper bg-paper text-paper-steel hover:border-accent hover:text-paper-ink"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <label htmlFor="insights-search" className="sr-only">
            Search insights by title
          </label>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-paper-steel"
          />
          <input
            id="insights-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title..."
            className="min-h-10 w-full rounded-[4px] border border-line-paper bg-paper pl-9 pr-3 py-2 text-sm text-paper-ink placeholder:text-paper-steel"
          />
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <p className="font-mono text-sm text-paper-steel">
          No articles matched &ldquo;{query}&rdquo; in {selectedCategory}.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <Card key={post.slug} variant="paper" cornerMarks hoverable className="flex flex-col p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Tag variant="paper">{post.category}</Tag>
                {post.status === "draft" ? (
                  <Tag variant="paper">DEV DRAFT</Tag>
                ) : null}
              </div>

              <h2 className="mt-4 font-display text-xl font-bold text-paper-ink leading-snug">
                <Link href={`/insights/${post.slug}`} className="hover:text-accent-paper transition-colors">
                  {post.title}
                </Link>
              </h2>

              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-paper-steel">{post.excerpt}</p>

              <div className="mt-5 flex items-center justify-between border-t border-line-paper pt-4 font-mono text-xs text-paper-steel">
                <span className="inline-flex items-center gap-1.5">
                  <Clock aria-hidden="true" className="h-3.5 w-3.5 text-accent-paper" />
                  {post.readingTimeMinutes} min read
                </span>
                <Link
                  href={`/insights/${post.slug}`}
                  className="inline-flex items-center gap-1 text-accent-paper hover:text-accent-paper"
                >
                  Read <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

