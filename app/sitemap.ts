import type { MetadataRoute } from "next";
import { CATALOG_ITEMS, SHOWCASE_BUILDS } from "@/lib/mock-erp-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ackermanngarage.com";
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/shop`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/gallery`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/booking`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/garage`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
  ];

  const productRoutes: MetadataRoute.Sitemap = CATALOG_ITEMS.map((item) => ({
    url: `${baseUrl}/shop/${encodeURIComponent(item.id)}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.75,
  }));

  const galleryRoutes: MetadataRoute.Sitemap = SHOWCASE_BUILDS.map((build) => ({
    url: `${baseUrl}/gallery/${encodeURIComponent(build.id)}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticRoutes, ...productRoutes, ...galleryRoutes];
}
