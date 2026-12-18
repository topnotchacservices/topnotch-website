import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
export const metadata: Metadata = pageMetadata("AC Maintenance & Tune-Ups in South Florida", "Book preventive AC maintenance, system checks and tune-ups in Pompano Beach, Fort Lauderdale and South Florida. Ask about maintenance plans.", "/ac-maintenance");
export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) { return children; }
