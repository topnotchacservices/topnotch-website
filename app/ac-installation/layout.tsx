import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
export const metadata: Metadata = pageMetadata("AC Installation & Replacement in South Florida", "Request an AC installation estimate for your South Florida home or condo. Central AC, air handlers, heat pumps and mini-splits in Pompano Beach and nearby cities.", "/ac-installation");
export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) { return children; }
