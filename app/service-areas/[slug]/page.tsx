import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ActionButton, PageHero, SiteFooter, SiteHeader } from "@/components/site-shell";
import { getSiteContent } from "@/lib/content-store";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { slug } = await params; const area = (await getSiteContent()).serviceAreas.find((item) => item.slug === slug && item.enabled); return area ? pageMetadata(area.metaTitle, area.metaDescription, `/service-areas/${area.slug}`) : {}; }
const serviceDetails = [
  { title: "Emergency AC Repair", href: "/ac-repair", description: "Troubleshooting for AC systems that stop cooling, leak water, freeze up or fail to start." },
  { title: "AC Installation & Replacement", href: "/ac-installation", description: "New central AC systems, replacement equipment and system selection." },
  { title: "Air Duct Cleaning", href: "/air-duct-cleaning", description: "Inspection and professional cleaning of accessible supply and return ductwork." },
  { title: "Duct Sealing & Replacement", href: "/ac-services", description: "Evaluate damaged or leaking ductwork and discuss repair, sealing or replacement." },
  { title: "AC Maintenance", href: "/ac-maintenance", description: "Preventive inspections, drainage checks and cooling performance checks." },
  { title: "Indoor Air Quality", href: "/ac-services", description: "Discuss filtration, coil cleaning and indoor air quality options for your system." },
  { title: "Dryer Vent Cleaning", href: "/dryer-vent-cleaning", description: "Help address restricted dryer exhaust and long drying times." },
];
export default async function CityServiceAreaPage({ params }: Props) {
  const { slug } = await params;
  const content = await getSiteContent();
  const area = content.serviceAreas.find((item) => item.slug === slug && item.enabled);
  if (!area) notFound();
  const nearby = content.serviceAreas.filter((item) => item.enabled && item.slug !== slug && item.region === area.region).sort((a, b) => Number(b.priority) - Number(a.priority)).slice(0, 6);
  return <><SiteHeader /><main>
    <PageHero eyebrow={`${area.region.toUpperCase()} SERVICE`} title={area.cityTitle} description={area.intro} />
    <section className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[1.4fr_.6fr]">
      <div><h2 className="text-3xl font-black text-[#082544]">Need AC service in {area.name}?</h2><p className="mt-4 leading-7 text-slate-600">If your home is too warm, your air conditioner is leaking or airflow feels weak, schedule a diagnostic visit. We also help homeowners plan AC replacements and ductwork improvements.</p><div className="mt-6 flex flex-wrap gap-3"><ActionButton phone>Call {content.phone}</ActionButton><ActionButton>Book Appointment Online</ActionButton></div></div>
      <aside className="rounded-xl bg-sky-50 p-7"><p className="text-sm font-bold text-slate-600">Licensed &amp; Insured</p><p className="mt-2 text-xl font-black text-[#082544]">Florida HVAC License {content.license}</p><p className="mt-4 text-sm leading-6 text-slate-600">Call for urgent AC problems. Online appointments are subject to available scheduling.</p></aside>
    </section>
    <section className="bg-slate-50 py-12 sm:py-16"><div className="mx-auto max-w-7xl px-5 sm:px-8"><h2 className="text-3xl font-black text-[#082544]">AC and ductwork services in {area.name}</h2><div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{serviceDetails.filter((service) => area.services.some((enabled) => service.title.toLowerCase().includes(enabled.toLowerCase()) || enabled.toLowerCase().includes(service.title.toLowerCase())) || ["Duct Sealing & Replacement", "Indoor Air Quality"].includes(service.title) && area.services.includes("Air Duct Cleaning")).map((service) => <Link key={service.title} href={service.href} className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-sky-500 hover:shadow-md"><h3 className="text-lg font-bold text-[#082544]">{service.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{service.description}</p><span className="mt-4 block text-sm font-bold text-sky-700">Learn more →</span></Link>)}</div></div></section>
    <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8"><h2 className="text-2xl font-black text-[#082544]">Questions from {area.name} customers</h2><div className="mt-5 grid gap-4 md:grid-cols-2">{[["Can I get same-day AC service?", "Call our office to check availability for urgent cooling problems."], ["Can I schedule my appointment online?", "Yes. Use Book Appointment Online to see the available scheduling options."], ["Do you repair or replace ductwork?", "We evaluate duct condition and airflow before recommending cleaning, sealing, repair or replacement."], ["Do you service houses and condos?", "Yes. Service depends on equipment access, property requirements and the work needed."]].map(([question, answer]) => <article key={question} className="rounded-lg bg-slate-50 p-5"><h3 className="font-bold text-[#082544]">{question}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{answer}</p></article>)}</div></section>
    {nearby.length > 0 && <section className="mx-auto max-w-7xl border-t border-slate-200 px-5 py-10 sm:px-8"><h2 className="text-xl font-black text-[#082544]">Nearby service areas</h2><div className="mt-5 flex flex-wrap gap-3">{nearby.map((city) => <Link key={city.slug} href={`/service-areas/${city.slug}`} className="rounded-full border border-slate-200 px-4 py-2 text-sm font-bold text-sky-800 hover:bg-sky-50">{city.name}</Link>)}</div></section>}
    <section className="bg-[#082544] px-5 py-12 text-center text-white"><h2 className="text-2xl font-black">Schedule your service in {area.name}</h2><div className="mt-5 flex flex-wrap justify-center gap-3"><ActionButton phone>Call {content.phone}</ActionButton><ActionButton light>Book Appointment Online</ActionButton></div></section>
  </main><SiteFooter /></>;
}
