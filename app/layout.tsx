import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import SiteShell from "@/components/SiteShell";
import { profile } from "@/lib/data";

export const metadata: Metadata = {
  metadataBase: new URL(profile.portfolio),
  title: {
    default: "Selvaganapathy K | Full-Stack Developer",
    template: "%s | Selvaganapathy K",
  },
  description:
    "Full-Stack Developer with 3.5+ years of experience building production websites and digital products with React, Next.js, TypeScript, Node.js, PHP, APIs and cloud deployment.",
  keywords: [
    "Selvaganapathy K",
    "Full Stack Developer",
    "Frontend Engineer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "TypeScript Developer",
    "Web Developer Chennai",
    "AWS EC2",
  ],
  authors: [{ name: profile.name, url: profile.portfolio }],
  creator: profile.name,
  openGraph: {
    title: "Selvaganapathy K — Full-Stack Developer",
    description: "From first pixel to production. Building thoughtful interfaces and dependable digital products.",
    url: profile.portfolio,
    siteName: "Selvaganapathy K Portfolio",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/images/me.jpg", width: 1200, height: 630, alt: "Selvaganapathy K — Full-Stack Developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Selvaganapathy K — Full-Stack Developer",
    description: "Full-Stack Developer | React | Next.js | Node.js | PHP",
    images: ["/images/me.jpg"],
  },
  icons: { icon: "/favicon.ico", shortcut: "/favicon.ico" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#090910" },
    { media: "(prefers-color-scheme: light)", color: "#f5f4f9" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try { const t = localStorage.getItem('selva-theme'); if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t); } catch (_) {}`,
          }}
        />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
