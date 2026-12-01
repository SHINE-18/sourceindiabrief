import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { InsightCategory, InsightPost } from "@/content/types";

const INSIGHTS_DIR = path.join(process.cwd(), "content", "insights");

function estimateReadingMinutes(markdown: string): number {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

/**
 * Loads MDX insights from `content/insights/`.
 * By default returns only `status === "published"` in production (and optionally drafts in dev).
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

