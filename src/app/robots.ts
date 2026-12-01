import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site-config";

export default function robots(): MetadataRoute.Robots {
  const base = siteConfig.domain.replace(/\/+$/, "");
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/submit-rfq/success", "/design-system"],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}

