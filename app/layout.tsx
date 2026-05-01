import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Spotlight from "@/components/Spotlight";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Selvaganapathy | Frontend / Full Stack Web Developer",
  description:
    "Frontend / Full Stack Web Developer with 36 months of ongoing experience building responsive, SEO-optimized, and production-ready web applications using React.js, Next.js, JavaScript, and modern frontend technologies.",
  keywords: [
    "Selvaganapathy",
    "Frontend Developer",
    "Full Stack Web Developer",
    "React Developer",
    "Next.js Developer",
    "Portfolio Website",
    "Freelance Web Developer",
  ],
  authors: [{ name: "Selvaganapathy" }],
  creator: "Selvaganapathy",
  metadataBase: new URL("https://your-domain.vercel.app"),
  openGraph: {
    title: "Selvaganapathy | Frontend / Full Stack Web Developer",
    description:
      "Building premium, scalable, SEO-optimized web experiences with React and Next.js.",
    url: "https://your-domain.vercel.app",
    siteName: "Selvaganapathy Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Selvaganapathy Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Selvaganapathy | Frontend / Full Stack Web Developer",
    description:
      "Building premium, scalable, SEO-optimized web experiences with React and Next.js.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <Spotlight />
        {children}
      </body>
    </html>
  );
}