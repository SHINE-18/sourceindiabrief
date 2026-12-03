import type { MetadataRoute } from "next";
import { categories } from "@/content/categories";
import { industries } from "@/content/industries";
import { services } from "@/content/services";
import { siteConfig } from "@/content/site-config";
import { getAllInsights } from "@/lib/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.domain.replace(/\/+$/, "");
  const now = new Date();

  const staticRoutes = [
    "",
    "/what-we-source",
    "/services",
    "/shop-floor",
    "/machine-explorer",
    "/industries",
    "/why-india",
    "/how-we-work",
    "/insights",
    "/submit-rfq",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/confidentiality",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: route === "" || route === "/insights" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/submit-rfq" ? 0.9 : 0.8,
  }));

  for (const cat of categories) {
    entries.push({
      url: `${base}/what-we-source/${cat.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    });
  }

  for (const svc of services) {
    entries.push({
      url: `${base}/services/${svc.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    });
  }

  for (const ind of industries) {
    entries.push({
      url: `${base}/industries/${ind.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    });
  }

  for (const post of getAllInsights(false)) {
    entries.push({
      url: `${base}/insights/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return entries;
}
