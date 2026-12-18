import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("Air Duct Cleaning in Pompano Beach & South Florida", "Professional air duct cleaning with negative-pressure and Rotobrush equipment, duct inspection and restoration options for South Florida homes and condos.", "/air-duct-cleaning");

export default function AirDuctCleaningLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
