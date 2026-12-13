
import ContactContent from "./ContactContent";

const siteUrl = "https://www.dilipmaurya.in";

export const metadata = {
  title: "Contact Dilip Kumar | Hire a Web Developer in Delhi",
  description:
    "Get in touch with Dilip Kumar, a web developer in Delhi, for WordPress websites, custom web applications, React, Next.js development, website redesign, and maintenance services.",

  keywords: [
    "Contact Dilip Kumar",
    "Hire Web Developer Delhi",
    "Freelance Web Developer India",
    "WordPress Developer Delhi",
    "Next.js Developer",
    "Website Development Services",
    "Hire React Developer",
  ],

  alternates: {
    canonical: `${siteUrl}/contact`,
  },

  openGraph: {
    title: "Contact Dilip Kumar | Web Developer in Delhi",
    description:
      "Have a website or web application project? Contact Dilip Kumar to discuss your requirements, timeline, and budget.",
    url: `${siteUrl}/contact`,
    siteName: "Dilip Kumar",
    images: [
      {
        url: `${siteUrl}/assets/dilip.jpg`,
        width: 1200,
        height: 630,
        alt: "Dilip Kumar - Web Developer",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Contact Dilip Kumar | Web Developer",
    description:
      "Let's discuss your next website or web application project.",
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

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Dilip Kumar",
  url: `${siteUrl}/contact`,
  description:
    "Contact Dilip Kumar for professional website development, WordPress, React, Next.js, and custom web application services.",
  mainEntity: {
    "@type": "Person",
    name: "Dilip Kumar",
    jobTitle: "Web Developer",
    url: siteUrl,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Delhi",
      addressCountry: "IN",
    },
  },
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(contactSchema).replace(/</g, "\\u003c"),
        }}
      />

      <ContactContent />
    </>
  );
}
