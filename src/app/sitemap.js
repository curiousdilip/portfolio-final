import { MetadataRoute } from "next";

async function getWorks() {
  try {
    const query = encodeURIComponent(
      JSON.stringify({ type: "works" })
    );

    const url = `https://api.cosmicjs.com/v3/buckets/${process.env.COSMIC_BUCKET_SLUG}/objects?query=${query}&read_key=${process.env.COSMIC_READ_KEY}`;

    const res = await fetch(url, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) return [];

    const data = await res.json();
    return data.objects || [];
  } catch (error) {
    console.error("Sitemap Cosmic error:", error);
    return [];
  }
}

export default async function sitemap() {
  const baseUrl = "https://www.dilipmaurya.in";

  const works = await getWorks();

  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/portfolio`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const projectPages = works
    .filter((project) => typeof project.slug === "string" && project.slug)
    .map((project) => ({
      url: `${baseUrl}/portfolio/${project.slug}`,
      lastModified: project.modified_at
        ? new Date(project.modified_at)
        : new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    }));

  return [...staticPages, ...projectPages];
}