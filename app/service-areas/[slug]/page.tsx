import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-shell";
import { ServiceActions, ServiceFooter } from "@/components/service-conversion";
import { getSiteContent } from "@/lib/content-store";
import { bookingHref, type BookableService } from "@/lib/booking-links";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const area = (await getSiteContent()).serviceAreas.find((item) => item.slug === slug && item.enabled);
  return area ? pageMetadata(area.metaTitle, area.metaDescription, `/service-areas/${area.slug}`) : {};
}
const serviceDetails = [
  { title: "AC Repair", href: "/ac-repair", booking: "ac-repair", image: "/images/ac/emergency-ac-repair.jpg", description: "AC not cooling, leaking water, making unusual noises or not starting? Schedule a diagnostic visit." },
  { title: "AC Installation & Replacement", href: "/ac-installation", booking: "ac-installation", image: "/images/ac/ac-installation-hero.jpg", description: "Explore new AC equipment and replacement options suited to your property and airflow needs." },
  { title: "Air Duct Cleaning", href: "/air-duct-cleaning", booking: "air-duct-cleaning", image: "/images/duct/process/create-negative-pressure.jpg", description: "Inspect and professionally clean accessible supply and return ductwork." },
  { title: "AC Maintenance", href: "/ac-maintenance", booking: "ac-maintenance", description: "Preventive tune-ups, cooling performance checks and drainage inspections." },
  { title: "Dryer Vent Cleaning", href: "/dryer-vent-cleaning", booking: "dryer-vent-cleaning", description: "Address restricted dryer vents and long drying times." },
  { title: "Duct Sealing & Replacement", href: "/ac-services", description: "Assess damaged or leaking ductwork and discuss repair, sealing or replacement." },
  { title: "Indoor Air Quality", href: "/ac-services", description: "Discuss filtration, coil cleaning and indoor air quality options for your system." },
] satisfies { title: string; href: string; booking?: BookableService; image?: string; description: string }[];
const cityFocus: Record<string, { title: string; text: string }> = {
  "pompano-beach": { title: "Cooling and airflow near the coast", text: "For homes near the ocean or waterways, ask about inspection of outdoor equipment and connections for corrosion and wear. For condominiums, let us know the building’s access and scheduling requirements when booking." },
  "fort-lauderdale": { title: "HVAC service for homes and condominium systems", text: "Whether your equipment is accessible at ground level, on a balcony or in a building service area, share the type and location of your AC system so our office can plan the visit." },
  "boca-raton": { title: "Plan an AC replacement around your property", text: "Existing ductwork, return airflow and the indoor equipment location all matter when selecting a replacement system. We evaluate these conditions before recommending equipment." },
  "sunrise": { title: "Uneven cooling or weak airflow?", text: "If one room stays warm while the rest of your home cools, a system and ductwork inspection can help distinguish equipment issues from airflow restrictions." },
  "coral-springs": { title: "Preventive care for home comfort", text: "Ask about a maintenance visit if the system runs continuously, drainage needs frequent attention or cooling performance has changed. We review system operation before recommending further work." },
  "coconut-creek": { title: "Air conditioning and ductwork inspection", text: "If you notice dust near vents or persistent odors, an inspection can help determine whether the condition is in the ducts, filters, coils or drainage system." },
  "deerfield-beach": { title: "AC repair and equipment condition", text: "For equipment exposed to coastal conditions, our team can inspect visible wear and check system operation. Tell us if the AC is leaking, freezing or blowing warm air when you book." },
  "margate": { title: "Find the source of your cooling problem", text: "A diagnostic visit checks the system before parts are replaced. Share whether the problem occurs constantly or only at certain times, and mention any recent maintenance." },
  "oakland-park": { title: "Duct and AC restoration options", text: "For older equipment or ductwork, we can assess accessible components and explain whether cleaning, repair, sealing or replacement is appropriate." },
  "plantation": { title: "Cooling performance throughout the home", text: "For uneven temperatures, ask about supply and return airflow, filter condition and equipment operation. The solution depends on the findings of the inspection." },
};
export default async function CityServiceAreaPage({ params }: Props) {
  const { slug } = await params;
  const content = await getSiteContent();
  const area = content.serviceAreas.find((item) => item.slug === slug && item.enabled);
  if (!area) notFound();
  const nearby = content.serviceAreas.filter((item) => item.enabled && item.slug !== slug && item.region === area.region).sort((a, b) => Number(b.priority) - Number(a.priority)).slice(0, 6);
  const services = serviceDetails.filter((service) => area.services.some((enabled) => service.title.toLowerCase().includes(enabled.toLowerCase()) || enabled.toLowerCase().includes(service.title.toLowerCase())) || (["Duct Sealing & Replacement", "Indoor Air Quality"].includes(service.title) && area.services.includes("Air Duct Cleaning")));
  const focus = cityFocus[area.slug];
  const questions = [
    { question: `Can I get same-day AC service in ${area.name}?`, answer: "Call our office for urgent cooling problems. Same-day appointments depend on scheduling and technician availability." },
    { question: "Can I schedule online?", answer: "Yes. Choose the service and an available arrival window, then enter your contact and property information." },
    { question: "Do you service homes and condos?", answer: "Yes. Please share the unit number and equipment access details where applicable." },
    { question: "Can you inspect ductwork as well as my AC?", answer: "Yes. We can assess accessible duct conditions and airflow before recommending cleaning, sealing, repairs or replacement." },
  ];
  return <>
    <SiteHeader />
    <main className="bg-white text-slate-900">
      <section className="bg-[#102c4c] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-7 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[1fr_.9fr]">
          <div><Link href="/service-areas" className="text-sm font-semibold text-sky-200 hover:underline">All service areas</Link><h1 className="mt-4 max-w-xl text-4xl font-black leading-tight tracking-tight sm:text-5xl">{area.cityTitle}</h1><p className="mt-4 max-w-xl leading-7 text-slate-200">{area.intro}</p><ServiceActions citySlug={area.slug} label={`Book Service in ${area.name}`} className="mt-6" /><p className="mt-5 text-sm font-semibold text-sky-100">Licensed &amp; insured · Florida HVAC license {content.license}</p></div>
          <Image src="/images/home/top-notch-homepage-vans.webp" alt="Top Notch AC Services branded service vans" width={1200} height={912} sizes="(min-width:1024px) 45vw, 100vw" preload className="h-auto w-full rounded-xl" />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <h2 className="text-3xl font-black tracking-tight text-[#102c4c]">HVAC services in {area.name}</h2>
        <p className="mt-3 max-w-2xl leading-7 text-slate-600">Choose the service you need or call us if you are unsure.</p>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{services.map((service) => <article key={service.title} className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          {"image" in service && service.image && <div className="relative aspect-[16/10] bg-slate-50"><Image src={service.image} alt={service.title} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover" /></div>}
          <div className="flex flex-1 flex-col p-5"><h3 className="text-lg font-black text-[#102c4c]">{service.title}</h3><p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{service.description}</p><div className="mt-5 flex flex-wrap gap-3">
            {"booking" in service && service.booking && <Link href={bookingHref(service.booking, area.slug)} className="rounded-lg bg-[#b92335] px-4 py-2 text-sm font-bold text-white hover:bg-[#91192a]">Book service</Link>}
            <Link href={service.href} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold text-[#12355b] hover:bg-sky-50">Learn more</Link>
          </div></div>
        </article>)}</div>
      </section>
      {focus && <section className="bg-sky-50 py-10 sm:py-12"><div className="mx-auto grid max-w-7xl gap-5 px-5 sm:px-8 md:grid-cols-[.9fr_1.1fr] md:items-center"><h2 className="text-2xl font-black text-[#102c4c] sm:text-3xl">{focus.title}</h2><p className="leading-7 text-slate-700">{focus.text}</p></div></section>}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16"><h2 className="text-2xl font-black text-[#102c4c]">Common questions</h2><div className="mt-5 grid gap-3 md:grid-cols-2 md:items-start">{questions.map(({question,answer}) => <details key={question} className="rounded-xl border border-slate-200 bg-white p-5"><summary className="cursor-pointer font-bold text-[#102c4c]">{question}</summary><p className="mt-3 text-sm leading-7 text-slate-600">{answer}</p></details>)}</div></section>
      {nearby.length > 0 && <section className="mx-auto max-w-7xl border-t border-slate-200 px-5 py-9 sm:px-8"><h2 className="text-xl font-black text-[#102c4c]">Nearby service areas</h2><div className="mt-4 flex flex-wrap gap-3">{nearby.map((city) => <Link key={city.slug} href={`/service-areas/${city.slug}`} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-bold text-[#12355b] hover:bg-sky-50">{city.name}</Link>)}</div></section>}
      <section className="bg-[#102c4c] px-5 py-12 text-center text-white"><h2 className="text-3xl font-black">Ready to schedule service in {area.name}?</h2><p className="mt-2 text-sky-100">Choose an appointment online or call the office.</p><ServiceActions citySlug={area.slug} label="Book Online" className="mt-6 justify-center" /></section>
    </main>
    <ServiceFooter citySlug={area.slug} />
  </>;
}
