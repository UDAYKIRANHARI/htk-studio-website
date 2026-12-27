import type { MetadataRoute } from "next";

// Uses the deployed site URL when available (Netlify sets URL automatically;
// set NEXT_PUBLIC_SITE_URL once a custom domain is connected).
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || process.env.URL;
  if (!base) return [];
  return [
    {
      url: base.replace(/\/$/, ""),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
