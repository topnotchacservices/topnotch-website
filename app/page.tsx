"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { useSiteContent } from "@/components/content-provider";
import type { EditableContent } from "@/data/content-types";
import { bookingHref, bookingHrefForPath } from "@/lib/booking-links";

const serviceDetails: Record<string, string> = {
  "AC Repair": "Not cooling, leaking water or making unusual noises? Get the cause diagnosed.",
  "AC Installation": "Explore new central AC, air handler and heat pump options for your home.",
  "Air Duct Cleaning": "Professional duct cleaning, inspection and airflow solutions.",
  "AC Maintenance": "Preventive tune-ups to check cooling, electrical components and drainage.",
  "Duct Repair & Installation": "Repair, replace or improve ductwork and return airflow.",
  "Dryer Vent Cleaning": "Remove lint and restrictions from accessible dryer vent systems.",
};
const priorities = ["AC Repair", "AC Installation", "Air Duct Cleaning", "AC Maintenance", "Duct Repair & Installation", "Dryer Vent Cleaning"];
const problems = ["AC not cooling", "Water leaking", "AC won't turn on", "Weak airflow", "Frozen coil", "Unusual noises"];
const steps = [
  ["Schedule your visit", "Book online or call our office. Tell us what your home needs."],
  ["We inspect the system", "A technician evaluates the problem and explains your options."],
  ["Review your estimate", "Understand the recommended work before deciding how to proceed."],
  ["Service and testing", "We complete the approved work and check system operation."],
];
const priorityCities = ["Pompano Beach", "Fort Lauderdale", "Boca Raton", "Coral Springs", "Sunrise", "Coconut Creek", "Deerfield Beach", "Margate", "Oakland Park", "Plantation", "Tamarac", "Hollywood"];
const reviewsUrl = "https://www.google.com/maps/search/?api=1&query=Top+Notch+Dryer+Vent+Cleaning+Inc+Pompano+Beach+Florida";

const primary = "inline-flex min-h-12 items-center justify-center rounded-lg bg-[#b92335] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#9d1b2a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500";
const secondary = "inline-flex min-h-12 items-center justify-center rounded-lg border border-[#12355b] px-6 py-3 text-sm font-bold text-[#102c4c] transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500";

function SectionHeading({ title, text }: { title: string; text?: string }) {
  return <div className="max-w-3xl"><h2 className="text-3xl font-black tracking-tight text-[#102c4c] sm:text-4xl">{title}</h2>{text && <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">{text}</p>}</div>;
}

function ServiceCard({ service, featured = false }: { service: EditableContent["services"][number]; featured?: boolean }) {
  const href = service.title === "AC Installation" && service.href === "/ac-services" ? "/ac-installation" : service.href;
  const description = service.description === "Professional service from a local South Florida team." ? serviceDetails[service.title] ?? service.description : service.description;
  const bookLabel = service.title === "AC Installation" ? "Request an Estimate" : service.title === "AC Repair" ? "Book AC Repair" : service.title === "Air Duct Cleaning" ? "Book Duct Cleaning" : "Book Service";
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:border-[#12355b] hover:shadow-lg">
      {featured && <Link href={href} aria-label={`Learn more about ${service.title}`} className="relative block aspect-[16/10] overflow-hidden bg-slate-100"><Image src={service.image} alt={service.title} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-300 group-hover:scale-[1.03]" /></Link>}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-extrabold text-[#102c4c]"><Link href={href} className="hover:underline">{service.title}</Link></h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{description}</p>
        <div className="mt-5 flex flex-wrap items-center gap-3"><Link href={bookingHrefForPath(href)} prefetch={false} className={primary + " px-4"}>{bookLabel}</Link><Link href={href} aria-label={`Learn more about ${service.title}`} className="inline-flex min-h-11 items-center text-sm font-bold text-[#12355b] underline underline-offset-4 hover:text-[#b92335]">Learn more</Link></div>
      </div>
    </article>
  );
}

export default function Home() {
  const content = useSiteContent();
  const [cityQuery, setCityQuery] = useState("");
  const [showAllCities, setShowAllCities] = useState(false);
  const phoneHref = `tel:${content.phone.replace(/\D/g, "")}`;
  const rank = (title: string) => { const index = priorities.indexOf(title); return index === -1 ? priorities.length : index; };
  const services = [...content.services].sort((a, b) => rank(a.title) - rank(b.title));
  const featured = services.filter((service) => priorities.slice(0, 3).includes(service.title));
  const others = services.filter((service) => !featured.includes(service));
  const enabledAreas = content.serviceAreas.filter((area) => area.enabled);
  const query = cityQuery.trim().toLowerCase();
  const primaryAreas = priorityCities.flatMap((name) => enabledAreas.filter((area) => area.name === name));
  const visibleAreas = query ? enabledAreas.filter((area) => area.name.toLowerCase().includes(query)) : showAllCities || primaryAreas.length === 0 ? enabledAreas : primaryAreas;

  return (
    <>
      <SiteHeader />
      <main id="main-content" className="overflow-hidden bg-white text-slate-900">
        <section className="bg-[#102c4c] text-white">
          <div className="mx-auto grid max-w-7xl lg:grid-cols-[.9fr_1.1fr] lg:items-stretch">
            <div className="flex flex-col justify-center px-5 py-11 sm:px-8 sm:py-16 lg:py-20">
              <p className="text-sm font-bold tracking-wide text-sky-200">Top Notch AC Services · South Florida</p>
              <h1 className="mt-4 max-w-xl text-4xl font-black leading-[1.06] tracking-tight sm:text-5xl lg:text-[3.6rem]">{content.hero.headline}</h1>
              <p className="mt-5 max-w-lg text-base leading-7 text-slate-200 sm:text-lg">{content.hero.description}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row"><Link href="/book-service" prefetch={false} className={primary}>Book Appointment Online <span aria-hidden="true" className="ml-2">→</span></Link><a href={phoneHref} className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/60 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Call {content.phone}</a></div>
              <p className="mt-6 text-sm font-semibold text-sky-100">24/7 emergency service · Same-day appointments when available</p><p className="mt-2 text-sm leading-6 text-slate-200">Not sure what service you need? Describe the issue when you book or call our office.</p>
            </div>
            <div className="relative flex items-center justify-center bg-[#081d34] px-5 pb-6 sm:px-8 lg:px-0 lg:pb-0">
              <Image src="/images/home/top-notch-homepage-vans.webp" alt="Top Notch AC Services branded Mercedes Sprinter service vans" width={1200} height={912} sizes="(min-width:1024px) 53vw, 100vw" preload className="h-auto w-full rounded-lg object-contain lg:rounded-none" />
            </div>
          </div>
        </section>

        <section aria-label="Company credentials" className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-slate-200 px-5 py-4 text-center sm:grid-cols-4 sm:px-8">
            {["Licensed & insured", `Florida HVAC license ${content.license}`, "Family-owned & operated", "Serving homes & condos"].map((text) => <p key={text} className="px-3 py-3 text-xs font-bold text-[#102c4c] sm:text-sm">{text}</p>)}
          </div>
        </section>

        <section aria-labelledby="services-heading" className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div><h2 id="services-heading" className="text-3xl font-black tracking-tight text-[#102c4c] sm:text-4xl">Complete air conditioning care for your home.</h2><p className="mt-3 max-w-2xl leading-7 text-slate-600">From urgent cooling repairs to new equipment and cleaner ductwork, choose the service you need.</p></div>
            <Link href="/ac-services" className="shrink-0 text-sm font-extrabold text-[#12355b] hover:text-[#b92335]">All AC services <span aria-hidden="true">→</span></Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{featured.map((service) => <ServiceCard key={service.title} service={service} featured />)}</div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{others.map((service) => <ServiceCard key={service.title} service={service} />)}</div>
        </section>

        {content.sections.acServices && <section className="bg-slate-50 py-12 sm:py-16">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[.75fr_1.25fr] lg:items-center">
            <div><SectionHeading title="Having an AC problem?" text="Don't ignore performance problems. We diagnose your system and explain the repair options." /><div className="mt-6 flex flex-wrap gap-3"><Link href={bookingHref("ac-repair")} prefetch={false} className={primary}>Schedule AC Service</Link><a href={phoneHref} className={secondary}>Call the office</a></div></div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{problems.map((problem) => <Link key={problem} href="/ac-repair" className="flex min-h-19 items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white p-4 text-sm font-bold text-[#102c4c] transition hover:border-sky-600 hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-sky-500">{problem}<span aria-hidden="true">→</span></Link>)}</div>
          </div>
        </section>}

        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
          <SectionHeading title="What to expect when you book" text="Straightforward communication from your first call to the completion of your service." />
          <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{steps.map(([title, text], index) => <li key={title} className="border-t-2 border-[#12355b] pt-5"><p className="text-sm font-bold text-[#b92335]">Step {index + 1}</p><h3 className="mt-2 text-lg font-extrabold text-[#102c4c]">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></li>)}</ol>
        </section>

        {content.sections.reviews && <section className="border-y border-slate-200 bg-[#eef5fa] py-10"><div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 sm:px-8 md:flex-row md:items-center md:justify-between"><SectionHeading title="See what our customers say" text="Read customer feedback about Top Notch directly on Google." /><a href={reviewsUrl} target="_blank" rel="noopener noreferrer" className={secondary}>Find Top Notch on Google Maps <span aria-hidden="true" className="ml-2">↗</span></a></div></section>}

        {content.sections.airDuct && <section className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100"><Image src="/images/duct/air-duct-cleaning-hero.jpg" alt="Air duct cleaning equipment, registers and ductwork" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-contain" /></div>
          <div><SectionHeading title="Air duct cleaning, restoration & airflow solutions" text="From inspecting supply and return ducts to using negative-pressure and Rotobrush equipment, we evaluate the system before recommending the appropriate work." /><ul className="mt-5 grid gap-3 text-sm font-semibold text-[#102c4c] sm:grid-cols-2">{["Air duct cleaning", "Coil and blower cleaning", "Duct coating and sealing", "Ductwork repair and replacement", "Indoor air quality", "Air handler service"].map((item) => <li key={item} className="flex items-center gap-2"><span aria-hidden="true" className="text-[#b92335]">✓</span>{item}</li>)}</ul><div className="mt-7 flex flex-wrap gap-3"><Link href="/air-duct-cleaning" className={primary}>Explore Air Duct Cleaning</Link><Link href={bookingHref("air-duct-cleaning")} className={secondary}>Book Online</Link></div></div>
        </section>}

        <section className="bg-[#102c4c] text-white"><div className="mx-auto grid max-w-7xl gap-5 px-5 py-12 sm:px-8 sm:py-16 md:grid-cols-2"><div className="rounded-xl border border-white/25 p-6 sm:p-8"><h2 className="text-2xl font-black">Ready for a new AC system?</h2><p className="mt-3 leading-7 text-slate-200">Explore replacement options, request an estimate and ask our office about available financing options.</p><div className="mt-5 flex flex-wrap items-center gap-4"><Link href={bookingHref("ac-installation")} prefetch={false} className={primary}>Request an AC Estimate</Link><Link href="/ac-installation" className="font-bold text-white underline underline-offset-4 hover:text-sky-200">Learn more</Link></div></div><div className="rounded-xl border border-white/25 p-6 sm:p-8"><h2 className="text-2xl font-black">Stay ahead of breakdowns.</h2><p className="mt-3 leading-7 text-slate-200">Schedule a tune-up or ask our office about ongoing preventive maintenance for your system.</p><div className="mt-5 flex flex-wrap items-center gap-4"><Link href={bookingHref("ac-maintenance")} prefetch={false} className={primary}>Book a Tune-Up</Link><Link href="/ac-maintenance" className="font-bold text-white underline underline-offset-4 hover:text-sky-200">Learn more</Link></div></div></div></section>

        {content.sections.family && <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16"><div className="grid gap-6 border-l-4 border-[#b92335] pl-6 sm:pl-8 md:grid-cols-[.8fr_1.2fr] md:items-center"><SectionHeading title="A local, family-owned team" text="Proudly serving South Florida homes and condos." /><div><blockquote className="text-lg font-semibold leading-8 text-[#102c4c]">&ldquo;{content.familyMessage}&rdquo;</blockquote><Link href="/about" className="mt-4 inline-block text-sm font-bold text-[#12355b] underline underline-offset-4">Meet Top Notch</Link></div></div></section>}

        {content.sections.areas && <section className="bg-slate-50 py-14 sm:py-20"><div className="mx-auto max-w-7xl px-5 sm:px-8"><SectionHeading title="Find service in your city" text="Search our South Florida service areas to find local AC and duct cleaning information." /><div className="mt-6 max-w-md"><label htmlFor="city-search" className="mb-2 block text-sm font-bold text-[#102c4c]">City or community</label><input id="city-search" type="search" value={cityQuery} onChange={(event) => setCityQuery(event.target.value)} placeholder="e.g. Pompano Beach" className="min-h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-base text-[#102c4c] outline-offset-4 focus:border-[#12355b] focus:outline-2 focus:outline-sky-600" /></div><div aria-live="polite" className="mt-5">{visibleAreas.length ? <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">{visibleAreas.map((area) => <Link href={`/service-areas/${area.slug}`} key={area.slug} className="rounded-lg border border-slate-200 bg-white p-3 text-sm font-bold text-[#102c4c] hover:border-sky-600 hover:text-sky-800 focus-visible:outline-2 focus-visible:outline-sky-500">{area.name} <span className="float-right" aria-hidden="true">→</span></Link>)}</div> : <p className="text-sm text-slate-700">No matching city listed. Call <a href={phoneHref} className="font-bold underline">{content.phone}</a> to confirm service availability.</p>}</div><div className="mt-6 flex flex-wrap items-center gap-5">{!query && primaryAreas.length > 0 && enabledAreas.length > primaryAreas.length && <button type="button" onClick={() => setShowAllCities(!showAllCities)} className={secondary}>{showAllCities ? "Show primary cities" : "Show all service areas"}</button>}<Link href="/service-areas" className="text-sm font-bold text-[#12355b] underline underline-offset-4">View service area page</Link></div></div></section>}

        {content.sections.dryerVent && <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8"><div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-8 sm:flex-row sm:items-center"><div><h2 className="text-xl font-black text-[#102c4c]">Also need dryer vent cleaning?</h2><p className="mt-2 text-sm leading-6 text-slate-600">We provide professional dryer vent cleaning and airflow checks for homes and condos.</p></div><Link href="/dryer-vent-cleaning" className={secondary}>Dryer Vent Services</Link></div></section>}

        <section className="mx-auto max-w-7xl px-5 py-12 text-center sm:px-8 sm:py-16"><h2 className="text-3xl font-black tracking-tight text-[#102c4c] sm:text-4xl">Let’s get your home comfortable again.</h2><p className="mt-3 text-slate-600">Choose an available appointment online or speak with our local office.</p><div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row"><Link href="/book-service" prefetch={false} className={primary}>Book Appointment Online</Link><a href={phoneHref} className={secondary}>Call {content.phone}</a></div></section>
      </main>
      <SiteFooter />
    </>
  );
}
