import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://northstar-archive.example";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Northstar Field Archive",
    template: "%s · Northstar Field Archive",
  },
  description:
    "Field notes, instrument records, and controlled machine-reading benchmark materials from the synthetic Northstar archive.",
  applicationName: "Northstar Field Archive",
  authors: [{ name: "Northstar Research Collective" }],
  creator: "Northstar Research Collective",
  publisher: "Northstar Field Archive",
  category: "research",
  keywords: [
    "AI retrieval benchmark",
    "crawler research",
    "agent evaluation",
    "synthetic archive",
    "web representation",
  ],
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
  },
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": "/feed.xml" },
  },
  formatDetection: { telephone: false, address: false, email: false },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Northstar Field Archive",
    title: "Northstar Field Archive",
    description: "A synthetic field archive and controlled AI retrieval benchmark.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Northstar Field Archive",
    description: "A synthetic field archive and controlled AI retrieval benchmark.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#f2efe6",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
