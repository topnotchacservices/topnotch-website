import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
export const metadata: Metadata = pageMetadata("AC Repair in Pompano Beach & South Florida", "AC not cooling, leaking water or won't start? Schedule professional AC repair and diagnostics in Pompano Beach, Fort Lauderdale and South Florida.", "/ac-repair");
export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) { return children; }
