
import WorkList from "@/components/WorkList";

const siteUrl = "https://www.dilipmaurya.in";

export const metadata = {
  title: "Web Development Portfolio | Projects & Case Studies | Dilip Kumar",

  description:
    "Explore web development projects and case studies by Dilip Kumar, a web developer in Delhi. Discover business websites, WordPress projects, custom web applications, and modern digital experiences.",

  keywords: [
    "Dilip Kumar Portfolio",
    "Web Development Portfolio",
    "Web Developer Projects",
    "Website Design Projects",
    "WordPress Projects",
    "Next.js Projects",
    "React Projects",
    "Website Development Case Studies",
    "Web Developer Delhi",
  ],

  alternates: {
    canonical: `${siteUrl}/portfolio`,
  },

  openGraph: {
    title: "Web Development Portfolio | Dilip Kumar",
    description:
      "Explore professional website development projects, client websites, and web application case studies by Dilip Kumar.",
    url: `${siteUrl}/portfolio`,
    siteName: "Dilip Kumar",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${siteUrl}/assets/dilip.jpg`,
        width: 1200,
        height: 630,
        alt: "Dilip Kumar Web Development Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Web Development Portfolio | Dilip Kumar",
    description:
      "Explore website development projects and case studies by Dilip Kumar.",
    images: [`${siteUrl}/assets/dilip.jpg`],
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

async function getWorks() {
  const params = new URLSearchParams({
    query: JSON.stringify({ type: "works" }),
    read_key: process.env.COSMIC_READ_KEY,
  });

  const url = `https://api.cosmicjs.com/v3/buckets/${process.env.COSMIC_BUCKET_SLUG}/objects?${params}`;

  try {
    const res = await fetch(url, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      console.error("Cosmic API Error:", res.status);
      return [];
    }

    const data = await res.json();

    return data.objects || [];
  } catch (error) {
    console.error("Failed to fetch portfolio projects:", error);
    return [];
  }
}

export default async function PortfolioPage() {
  const works = await getWorks();

  const portfolioSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Web Development Portfolio",
    description:
      "A collection of website development projects and case studies by Dilip Kumar.",
    url: `${siteUrl}/portfolio`,
    mainEntity: {
      "@type": "ItemList",
      name: "Web Development Projects",
      numberOfItems: works.length,
      itemListElement: works.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${siteUrl}/portfolio/${project.slug}`,
        name: project.title,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(portfolioSchema).replace(/</g, "\\u003c"),
        }}
      />

      <WorkList initialData={works} />
    </>
  );
}
