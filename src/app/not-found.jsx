
import NotFoundContent from "./NotFoundContent";

export const metadata = {
  title: "Page Not Found (404) | Dilip Kumar",
  description:
    "The page you're looking for could not be found. Explore Dilip Kumar's web development portfolio, services, or get in touch.",

  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return <NotFoundContent />;
}
