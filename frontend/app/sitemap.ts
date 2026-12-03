import type { MetadataRoute } from "next";
import { getProperties } from "@/lib/api";
import { SITE_URL } from "@/lib/site";

/**
 * Sitemap served at /sitemap.xml: the home page, the about page and every property page,
 * so that search engines find all of them.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const properties = await getProperties();

  return [
    {
      url: SITE_URL,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${SITE_URL}/a-propos`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    ...properties.map((property) => ({
      url: `${SITE_URL}/logement/${property.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
