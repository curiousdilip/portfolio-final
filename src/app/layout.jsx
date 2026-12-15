import { Nunito } from 'next/font/google';

import "./globals.css";
import Header from "@/components/Header";
import Footer from '@/components/Footer';

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--font-nunito',
});


export const metadata = {
  title: "Dilip Kumar Maurya",
  description: "Web Developer in Delhi. India",
   languages: {
      "en-IN": "https://www.dilipmaurya.in/",
      "hi-IN": "https://www.dilipmaurya.in/",
      "x-default": "https://www.dilipmaurya.in/", // Fallback for unmatched languages
    },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${nunito.variable}`}  data-scroll-behavior="smooth">
      <body suppressHydrationWarning>
        <Header/>
        
        {children}
        <Footer/>
        </body>
    </html>
  );
}
