import type { MetadataRoute } from "next";
import { categories } from "@/content/categories";
import { site } from "@/content/site";
import { absoluteUrl } from "@/lib/urls";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...categories.map((c) => ({
      url: absoluteUrl(`/${c.slug}/`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: c.status === "available" ? 0.8 : 0.5,
    })),
  ];
}
