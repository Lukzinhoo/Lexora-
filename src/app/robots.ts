import type { MetadataRoute } from "next";

import { seoConfig } from "../data/seo";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = seoConfig.url.replace(/\/+$/, "");

  const indexable =
    process.env.SITE_INDEXABLE === "true" && Boolean(baseUrl);

  if (!indexable) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
