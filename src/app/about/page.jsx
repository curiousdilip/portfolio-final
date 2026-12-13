
import AboutContent from "./AboutContent";

const siteUrl = "https://www.dilipmaurya.in";

export const metadata = {
  title: "About Dilip Kumar | Web Developer in Delhi",
  description:
    "Learn about Dilip Kumar, a web developer based in Delhi specializing in WordPress, React, Next.js, website development, and modern digital experiences.",

  keywords: [
    "Dilip Kumar",
    "About Dilip Kumar",
    "Web Developer in Delhi",
    "WordPress Developer Delhi",
    "Next.js Developer",
    "React Developer",
    "Website Developer India",
  ],

  alternates: {
    canonical: `${siteUrl}/about`,
  },

  openGraph: {
    title: "About Dilip Kumar | Web Developer in Delhi",
    description:
      "Discover my journey, experience, skills, and passion for building modern websites and web applications.",
    url: `${siteUrl}/about`,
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
    type: "profile",
  },

  twitter: {
    card: "summary_large_image",
    title: "About Dilip Kumar | Web Developer",
    description:
      "Learn about Dilip Kumar's web development journey, experience, and technical expertise.",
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

export default function AboutPage() {
  return <AboutContent />;
}
