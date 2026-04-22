import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { PosthogAnalyticsProvider } from "@/components/analytics/posthog-provider";
import { getPublicSiteUrl } from "@/lib/site-url";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export function generateMetadata(): Metadata {
  const siteUrl = getPublicSiteUrl();
  const metadataBase = new URL(`${siteUrl}/`);

  return {
    title: "ShelfReel — One product. Every channel. 90 seconds.",
    description:
      "AI video for multi-platform e-commerce sellers. Upload a product once, get platform-native video for TikTok Shop, Shopify, Meta Reels, and YouTube Shorts.",
    metadataBase,
    alternates: {
      canonical: "/",
    },
    openGraph: {
      title: "ShelfReel — One product. Every channel. 90 seconds.",
      description:
        "AI video for multi-platform e-commerce sellers. TikTok Shop, Shopify, Meta, YouTube Shorts — rendered natively per platform.",
      type: "website",
      url: siteUrl,
    },
    twitter: {
      card: "summary_large_image",
      title: "ShelfReel — One product. Every channel. 90 seconds.",
      description:
        "AI video for multi-platform e-commerce sellers. TikTok Shop, Shopify, Meta, YouTube Shorts — rendered natively per platform.",
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable}`}>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <PosthogAnalyticsProvider>{children}</PosthogAnalyticsProvider>
      </body>
    </html>
  );
}
