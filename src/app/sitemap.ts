import type { MetadataRoute } from "next";
import { getPublicSiteData } from "@/lib/queries";
import { SITE_URL } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { treatments, doctors, news } = await getPublicSiteData();

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/about",
    "/services",
    "/dentists",
    "/gallery",
    "/news",
    "/contact",
    "/book",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const treatmentRoutes: MetadataRoute.Sitemap = treatments
    .filter((t) => t.is_active === true && Boolean(t.slug?.trim()))
    .map((t) => ({
      url: `${SITE_URL}/services/${t.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  const doctorRoutes: MetadataRoute.Sitemap = doctors
    .filter((d) => d.is_active === true && Boolean(d.slug?.trim()))
    .map((d) => ({
      url: `${SITE_URL}/dentists/${d.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  const newsRoutes: MetadataRoute.Sitemap = news
    .filter((n) => n.is_published === true && Boolean(n.slug?.trim()))
    .map((n) => ({
      url: `${SITE_URL}/news/${n.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

  return [...staticRoutes, ...treatmentRoutes, ...doctorRoutes, ...newsRoutes];
}
