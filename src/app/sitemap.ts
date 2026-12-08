import type { MetadataRoute } from "next";

import { articles } from "../data/articles";
import { seoConfig } from "../data/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = seoConfig.url.replace(/\/+$/, "");

  if (!baseUrl) {
    return [];
  }

  return [
    {
      url: baseUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/privacidade`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    ...articles.map((article) => ({
      url: `${baseUrl}/blog/${article.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
