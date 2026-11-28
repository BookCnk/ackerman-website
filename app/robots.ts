import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ackermanngarage.com";
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/erp/", "/api/bookings/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
