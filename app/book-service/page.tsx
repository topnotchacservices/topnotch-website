import { redirect } from "next/navigation";
import { bookingDestination } from "@/lib/booking-links";
import { getSiteContent } from "@/lib/content-store";

export default async function BookServicePage({ searchParams }: { searchParams: Promise<{ service?: string | string[]; city?: string | string[] }> }) {
  const { service, city } = await searchParams;
  const verifiedCity = typeof city === "string"
    ? (await getSiteContent()).serviceAreas.find((area) => area.enabled && area.slug === city)?.name
    : undefined;
  redirect(bookingDestination(service, verifiedCity));
}
