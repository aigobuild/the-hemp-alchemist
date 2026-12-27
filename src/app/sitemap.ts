import type { MetadataRoute } from "next";
import { categories } from "@/content/categories";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${site.domain}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...categories.map((c) => ({
      url: `${site.domain}/${c.slug}/`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: c.status === "available" ? 0.8 : 0.5,
    })),
  ];
}
