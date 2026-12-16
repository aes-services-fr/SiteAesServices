import type { MetadataRoute } from "next";
import { baseUrl } from "./lib/seo";
import { localPages } from "./lib/pages-locales";
import { blogCategories, getPosts, postsByCategory } from "./lib/blog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...localPages.map((p) => ({
      url: `${baseUrl}/${p.slug}/`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: `${baseUrl}/estimation-devis/`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    ...["realisations", "faq"].map((p) => ({
      url: `${baseUrl}/${p}/`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    {
      url: `${baseUrl}/blog/`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    // Pages par prestation : seulement celles qui ont au moins un article.
    ...blogCategories
      .filter((c) => postsByCategory(c.id).length > 0)
      .map((c) => ({
        url: `${baseUrl}/blog/categorie/${c.id}/`,
        lastModified,
        changeFrequency: "weekly" as const,
        priority: 0.5,
      })),
    ...getPosts().map((p) => ({
      url: `${baseUrl}/blog/${p.slug}/`,
      lastModified: p.date ? new Date(`${p.date}T12:00:00`) : lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${baseUrl}/mentions-legales/`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
