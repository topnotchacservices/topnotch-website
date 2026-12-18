import type { Metadata } from "next";

import { canonicalOrigin } from "./business-identity";

export const productionUrl = canonicalOrigin;

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const canonical = `${productionUrl}${path}`;
  const brand = "Top Notch AC Services";
  const brandedTitle = title.toLowerCase().includes("top notch") ? title : `${title} | ${brand}`;
  return { title: { absolute: brandedTitle }, description, alternates: { canonical }, openGraph: { type: "website", siteName: brand, title: brandedTitle, description, url: canonical }, twitter: { card: "summary_large_image", title: brandedTitle, description } };
}
