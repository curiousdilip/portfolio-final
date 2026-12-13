
import { MetadataRoute } from "next";

export default function robots() {
  const baseUrl = "https://www.dilipmaurya.in";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/admin/"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
