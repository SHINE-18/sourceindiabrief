import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { InsightCategory, InsightPost } from "@/content/types";

const INSIGHTS_DIR = path.join(process.cwd(), "content", "insights");

function estimateReadingMinutes(markdown: string): number {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export interface TocHeading {
  level: 2 | 3;
  text: string;
  id: string;
}

export function extractHeadings(markdown: string): TocHeading[] {
  const headings: TocHeading[] = [];
  for (const line of markdown.split(/\r?\n/)) {
    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) {
      const text = h2[1].trim();
      headings.push({ level: 2, text, id: slugifyHeading(text) });
      continue;
    }
    const h3 = line.match(/^###\s+(.+)$/);
    if (h3) {
      const text = h3[1].trim();
      headings.push({ level: 3, text, id: slugifyHeading(text) });
    }
  }
  return headings;
}

/**
 * Loads MDX insights from `content/insights/`.
 * Draft posts are visible ONLY when `includeDraftsInDev` is true AND `NODE_ENV !== "production"`.
 */
export function getAllInsights(includeDraftsInDev = false): InsightPost[] {
  if (!fs.existsSync(INSIGHTS_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(INSIGHTS_DIR)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));

  const isDev = process.env.NODE_ENV !== "production";

  const posts: InsightPost[] = [];
  for (const fileName of files) {
    const raw = fs.readFileSync(path.join(INSIGHTS_DIR, fileName), "utf8");
    const parsed = matter(raw);
    const data = parsed.data as Partial<InsightPost>;
    const status = data.status === "published" ? "published" : "draft";

    if (status !== "published" && !(includeDraftsInDev && isDev)) {
      continue;
    }

    posts.push({
      title: data.title ?? fileName.replace(/\.(mdx|md)$/, ""),
      slug: data.slug ?? fileName.replace(/\.(mdx|md)$/, ""),
      category: (data.category as InsightCategory) ?? "Technical",
      excerpt: data.excerpt ?? "",
      date: data.date ? String(data.date) : "2026-01-01",
      author: data.author ?? "SourceInIndia Engineering Desk",
      status,
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      readingTimeMinutes: estimateReadingMinutes(parsed.content),
      content: parsed.content,
    });
  }

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getInsightBySlug(
  slug: string,
  includeDraftsInDev = false
): InsightPost | undefined {
  return getAllInsights(includeDraftsInDev).find((post) => post.slug === slug);
}
