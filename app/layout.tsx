import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ContentProvider } from "@/components/content-provider";
import { GoogleAdsTracking } from "@/components/google-ads-tracking";
import { getSiteContent } from "@/lib/content-store";
import { buildBusinessIdentity, canonicalOrigin, serializeJsonLd } from "@/lib/business-identity";
import "./globals.css";

const productionUrl = canonicalOrigin;

export const dynamic = "force-dynamic";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  return { metadataBase: new URL(productionUrl), verification: { google: "03XRw85YRImDideJicAIm2i9w_auQBcOpvXSiUT7vNw" }, title: { default: content.seo.title, template: `%s | ${content.companyName}` }, description: content.seo.description, alternates: { canonical: "/" }, openGraph: { type: "website", siteName: content.companyName, title: content.seo.title, description: content.seo.description, url: productionUrl, images: [{ url: "/images/home/top-notch-homepage-vans.webp", width: 1200, height: 912, alt: "Top Notch AC Services service vans" }] }, twitter: { card: "summary_large_image", title: content.seo.title, description: content.seo.description, images: ["/images/home/top-notch-homepage-vans.webp"] } };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const content = await getSiteContent();
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildBusinessIdentity(content)) }} /><ContentProvider content={content}>{children}</ContentProvider><GoogleAdsTracking /></body>
    </html>
  );
}
