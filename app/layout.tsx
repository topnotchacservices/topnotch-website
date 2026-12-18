import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ContentProvider } from "@/components/content-provider";
import { GoogleAdsTracking } from "@/components/google-ads-tracking";
import { getSiteContent } from "@/lib/content-store";
import "./globals.css";

const productionUrl = "https://www.topnotchdryerventcleaning.com";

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
  const title = content.seo.title === "Top Notch Dryer Vent Cleaning Inc | South Florida Dryer Vent Experts"
    ? "AC Repair, Installation & Air Duct Cleaning in South Florida | Top Notch"
    : content.seo.title;
  return { metadataBase: new URL(productionUrl), title: { default: title, template: `%s | ${content.companyName}` }, description: content.seo.description, alternates: { canonical: "/" }, openGraph: { type: "website", siteName: content.companyName, title: title, description: content.seo.description, url: productionUrl }, twitter: { card: "summary_large_image", title: title, description: content.seo.description } };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const content = await getSiteContent();
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"><ContentProvider content={content}>{children}</ContentProvider><GoogleAdsTracking /></body>
    </html>
  );
}
