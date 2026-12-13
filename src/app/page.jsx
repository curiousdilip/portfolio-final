
import HomeContent from "./HomeContent";

const siteUrl = "https://www.dilipmaurya.in";

export const metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    absolute: "Dilip Kumar | Web Developer in Delhi, India",
  },

  description:
    "Dilip Kumar is a web developer in Delhi specializing in WordPress, Elementor, React, Next.js, and custom website development for businesses, NGOs, and startups.",

  keywords: [
    "Dilip Kumar",
    "Web Developer in Delhi",
    "Freelance Web Developer Delhi",
    "WordPress Developer Delhi",
    "React Developer India",
    "Next.js Developer",
    "Website Development Services",
    "Elementor Expert",
    "Custom Website Development",
  ],

  alternates: {
    canonical: siteUrl,
  },

  openGraph: {
    title: "Dilip Kumar | Web Developer in Delhi",
    description:
      "Building fast, modern and results-driven websites. Explore web development services, projects and case studies by Dilip Kumar.",
    url: siteUrl,
    siteName: "Dilip Kumar",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/assets/dilip.jpg",
        width: 1200,
        height: 630,
        alt: "Dilip Kumar - Web Developer in Delhi",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Dilip Kumar | Web Developer in Delhi",
    description:
      "Building fast, modern and results-driven websites using WordPress, React and Next.js.",
    images: ["/assets/dilip.jpg"],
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

const websiteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Dilip Kumar",
      url: siteUrl,
      image: `${siteUrl}/assets/dilip.jpg`,
      jobTitle: "Web Developer",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Delhi",
        addressCountry: "IN",
      },
      knowsAbout: [
        "WordPress Development",
        "Elementor",
        "React",
        "Next.js",
        "JavaScript",
        "Website Development",
        "UI/UX Design",
      ],
      sameAs: [
        "https://www.linkedin.com/in/curiousdilip/",
        "https://www.instagram.com/curiousdilip/",
        "https://github.com/curiousdilip",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Dilip Kumar",
      description:
        "Professional web development portfolio and services by Dilip Kumar.",
      publisher: {
        "@id": `${siteUrl}/#person`,
      },
      inLanguage: "en-IN",
    },
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/#webpage`,
      url: siteUrl,
      name: "Dilip Kumar | Web Developer in Delhi",
      isPartOf: {
        "@id": `${siteUrl}/#website`,
      },
      about: {
        "@id": `${siteUrl}/#person`,
      },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c"),
        }}
      />

      <HomeContent />
    </>
  );
}
