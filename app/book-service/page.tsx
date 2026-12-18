import { redirect } from "next/navigation";
import { bookingDestination } from "@/lib/booking-links";

export default async function BookServicePage({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const { service } = await searchParams;
  redirect(bookingDestination(service));
}
