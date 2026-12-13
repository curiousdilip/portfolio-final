
import { notFound } from "next/navigation";
import { cache } from "react";
import ProjectDetail from "@/components/ProjectDetail";

const siteUrl = "https://www.dilipmaurya.in/";

// Fetch project from Cosmic CMS
const getProjectBySlug = cache(async (slug) => {
  const params = new URLSearchParams({
    query: JSON.stringify({
      type: "works",
      slug,
    }),
    read_key: process.env.COSMIC_READ_KEY,
    depth: "1",
  });

  const url = `https://api.cosmicjs.com/v3/buckets/${process.env.COSMIC_BUCKET_SLUG}/objects?${params}`;

  try {
    const res = await fetch(url, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      console.error("Cosmic API Error:", res.status);
      return null;
    }

    const data = await res.json();

    return data.objects?.[0] || null;
  } catch (error) {
    console.error("Failed to fetch project:", error);
    return null;
  }
});

// Dynamic SEO Metadata
export async function generateMetadata({ params }) {
  const { slug } = await params;

  const project = await getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found | Dilip Kumar",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = project.title;

  const description =
    project.metadata?.description?.trim() ||
    `Explore the ${title} website development case study by Dilip Kumar.`;

  const image =
    project.metadata?.gallery?.[0]?.image?.imgix_url ||
    project.metadata?.gallery?.[0]?.image?.url ||
    project.thumbnail ||
    `${siteUrl}/assets/dilip.jpg`;

  const projectUrl = `${siteUrl}/portfolio/${project.slug}`;

  return {
    title: `${title} | Website Development Case Study`,
    description,

    alternates: {
      canonical: projectUrl,
    },

    openGraph: {
      title: `${title} | Dilip Kumar`,
      description,
      url: projectUrl,
      siteName: "Dilip Kumar",
      locale: "en_IN",
      type: "article",
      images: [
        {
          url: image,
          alt: `${title} website development project`,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: `${title} | Dilip Kumar`,
      description,
      images: [image],
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
      },
    },
  };
}

// Project Page
export default async function ProjectPage({ params }) {
  const { slug } = await params;

  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const description =
    project.metadata?.description?.trim() || "";

  const image =
    project.metadata?.gallery?.[0]?.image?.imgix_url ||
    project.metadata?.gallery?.[0]?.image?.url ||
    project.thumbnail;

  const projectUrl = `${siteUrl}/portfolio/${project.slug}`;

  // Structured Data
  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description,
    url: projectUrl,
    image: image ? [image] : undefined,
    creator: {
      "@type": "Person",
      name: "Dilip Kumar",
      url: siteUrl,
    },
    dateCreated: project.metadata?.year
      ? String(project.metadata.year)
      : undefined,
    inLanguage: "en-IN",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectSchema).replace(/</g, "\\u003c"),
        }}
      />

      <ProjectDetail data={project} />
    </>
  );
}
