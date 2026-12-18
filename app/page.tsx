"use client";

import Link from "next/link";
import { ActionButton, SiteFooter, SiteHeader } from "@/components/site-shell";
import { useSiteContent } from "@/components/content-provider";
import { CardLink, Eyebrow, SectionTitle, VisualImage, VisualVideo } from "@/components/home-sections";

const strengths = ["Family-Owned & Operated", "Licensed & Insured", "Honest Recommendations", "Professional Technicians", "Same-Day Service Available", "Residential & Commercial", "Quality Workmanship", "Local South Florida Company"];
const acServices = ["Emergency AC Repair", "AC Diagnostics", "AC Replacement", "Tune-Ups", "Coil Cleaning", "Air Handler Service", "Refrigerant Leak Detection", "Mini-Splits"];
const ductServices = ["Residential", "Commercial", "Negative Pressure Cleaning", "Rotobrush Cleaning", "Sanitizing", "Duct Coating", "Duct Sealing"];
const dryerServices = ["Dryer Vent Cleaning", "Clogged Dryer Vent", "Airflow Testing", "Condo Cleaning", "Commercial Cleaning", "Dryer Vent Repair"];

export default function Home() {
  const content = useSiteContent();
  return <><SiteHeader /><main className="overflow-hidden bg-white text-slate-900">
    <section className="bg-linear-to-br from-[#061b32] via-[#082c4c] to-[#07506a] text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:py-20">
        <div>
          <Eyebrow light>{content.hero.eyebrow}</Eyebrow>
          <h1 className="mt-4 text-[2.55rem] leading-[1.04] font-black tracking-tight text-balance sm:text-6xl">
            {content.hero.headline === "South Florida AC, Air Duct & Dryer Vent Experts"
              ? <>AC repair, installation <span className="text-cyan-300">&amp; air duct cleaning</span></>
              : content.hero.headline}
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-7 text-sky-50">{content.hero.description === "Professional AC repair, installation, maintenance, air duct cleaning and dryer vent services for homes and businesses throughout South Florida."
            ? "AC blowing warm air? Weak airflow in one room? Tell our Pompano Beach team what’s happening. We’ll help you choose the right service."
            : content.hero.description}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={`tel:${content.phone.replace(/\D/g, "")}`} className="inline-flex min-h-14 items-center justify-center gap-2 rounded-lg bg-amber-400 px-5 text-lg font-extrabold text-slate-950 hover:bg-amber-300">Call {content.phone}</a>
            <Link href="/contact" className="inline-flex min-h-14 items-center justify-center rounded-lg border border-sky-100 px-5 font-bold hover:bg-white/10">Request service <span aria-hidden="true" className="ml-3">→</span></Link>
          </div>
          <p className="mt-5 text-sm font-semibold text-sky-100">24/7 emergency calls · Florida license {content.license}</p>
        </div>
        <VisualVideo label="TOP NOTCH AC SERVICES" src="/videos/ac-services-hero.mp4" poster="/images/home/hero-team-van.svg" className="aspect-video overflow-hidden rounded-2xl shadow-2xl lg:aspect-square" />
      </div>
    </section>
    <nav aria-label="Popular services" className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-slate-200 sm:grid-cols-4">
      {[
        ["AC repair", "/ac-repair"], ["AC installation", "/ac-installation"],
        ["Air duct cleaning", "/air-duct-cleaning"], ["AC maintenance", "/ac-maintenance"],
      ].map(([label, href]) => <Link key={href} href={href} className="flex items-center justify-between gap-2 bg-white px-4 py-5 text-sm font-bold text-[#082544] hover:bg-sky-50 sm:px-6 sm:text-base">{label}<span aria-hidden="true" className="text-sky-700">→</span></Link>)}
    </nav>
    <section className="bg-sky-50 py-15 sm:py-20"><div className="mx-auto max-w-7xl px-5 sm:px-8"><SectionTitle eyebrow="SERVICES WE OFFER" title="What needs attention at home?" text="Choose a service to see what’s included." /><div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{content.services.map((service) => <CardLink key={service.title} {...service} />)}</div></div></section>
    <section className="mx-auto max-w-7xl px-5 py-16 sm:py-24 sm:px-8"><div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]"><SectionTitle eyebrow="WHY CHOOSE TOP NOTCH" title="Professional service you can trust." text="Clear answers, careful work and a local team that treats every home and business with respect." /><div className="grid gap-3 sm:grid-cols-2">{strengths.map((strength) => <div key={strength} className="flex items-center gap-3 rounded-lg border border-slate-200 p-4 text-sm font-bold text-[#082544]"><span className="grid size-6 place-items-center rounded-full bg-sky-100 text-sky-700">+</span>{strength}</div>)}</div></div></section>
    {content.sections.acServices && <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:py-24 lg:grid-cols-[.9fr_1.1fr] lg:px-8"><VisualImage label="AC SYSTEM SERVICE" src="/images/home/ac-system-service.svg" className="min-h-80 rounded-xl" /><div><SectionTitle eyebrow="AC SERVICES" title="Keep your system ready for South Florida heat." text="From urgent repairs to planned replacements, we diagnose the right solution and explain the work clearly." /><div className="mt-7 grid grid-cols-2 gap-3">{acServices.map((item) => <div key={item} className="rounded-lg border border-slate-200 px-4 py-3 text-sm font-bold text-[#082544]">{item}</div>)}</div><div className="mt-7"><ActionButton href="/ac-services">Request AC Service</ActionButton></div></div></section>}
    {content.sections.airDuct && <section className="bg-[#082544] py-16 text-white sm:py-24"><div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[1.1fr_.9fr] lg:px-8"><div><Eyebrow light>AIR DUCT CLEANING</Eyebrow><h2 className="mt-3 font-serif text-3xl font-bold leading-tight sm:text-4xl">Cleaner ducts. Better airflow.</h2><p className="mt-5 max-w-xl leading-7 text-sky-100">Professional equipment and a methodical approach for cleaner HVAC ductwork in homes and commercial properties.</p><div className="mt-7 grid grid-cols-2 gap-3">{ductServices.map((item) => <div key={item} className="border-b border-white/15 py-3 text-sm font-bold">{item}</div>)}</div><div className="mt-7"><ActionButton>Book Service</ActionButton></div></div><VisualImage label="ROTOBRUSH + NEGATIVE PRESSURE" src="/images/home/air-duct-service.svg" fit="contain" className="min-h-80 rounded-xl border border-white/15" /></div></section>}
    {content.sections.dryerVent && <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:py-24 lg:grid-cols-[.9fr_1.1fr] lg:px-8"><VisualImage label="DRYER VENT SERVICE" src="/images/home/dryer-vent-service.svg" className="min-h-80 rounded-xl" /><div><SectionTitle eyebrow="DRYER VENT CLEANING" title="Dryer Showing D80? Clothes Taking Too Long to Dry?" text="A restricted vent can reduce drying performance and create a serious safety concern. We help restore safe, efficient airflow." /><div className="mt-7 grid grid-cols-2 gap-3">{dryerServices.map((item) => <div key={item} className="rounded-lg bg-sky-50 px-4 py-3 text-sm font-bold text-[#082544]">{item}</div>)}</div><div className="mt-7"><ActionButton>Book Dryer Vent Cleaning</ActionButton></div></div></section>}
    {content.sections.family && <section className="bg-sky-50 py-16 sm:py-24"><div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-2 lg:px-8"><div className="rounded-xl bg-[#082544] p-8 text-white sm:p-11"><Eyebrow light>FAMILY-OWNED & OPERATED</Eyebrow><blockquote className="mt-6 font-serif text-2xl font-bold leading-snug sm:text-3xl">&quot;{content.familyMessage}&quot;</blockquote><p className="mt-8 text-sm font-bold text-sky-200">{content.companyName}</p></div><VisualImage label="FAMILY-OWNED & OPERATED" src="/images/home/family-team.svg" className="min-h-80 rounded-xl" /></div></section>}
    {content.sections.areas && <section className="mx-auto max-w-7xl px-5 py-16 sm:py-24 lg:px-8"><SectionTitle eyebrow="SERVICE AREAS" title="Serving the communities we call home." text="Reliable AC, air duct and dryer vent services throughout Broward County and nearby South Florida communities." /><div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">{content.serviceAreas.filter((area) => area.enabled).map((area) => <a href={`/service-areas/${area.slug}`} key={area.slug} className="rounded-lg border border-sky-100 bg-sky-50 px-4 py-4 text-center text-sm font-bold text-[#082544] transition hover:border-sky-400 hover:bg-white">{area.name}</a>)}</div></section>}
    <section className="border-y border-slate-200 bg-white"><div className="mx-auto grid max-w-7xl divide-y divide-slate-200 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:px-8"><div className="py-6 text-center text-sm font-extrabold text-[#082544]">Licensed & Insured</div><div className="py-6 text-center text-sm font-extrabold text-[#082544]">Florida HVAC License {content.license}</div><div className="py-6 text-center text-sm font-extrabold text-[#082544]">Based in Pompano Beach</div></div></section>
    <section className="bg-sky-500 py-16 text-center text-white sm:py-22"><div className="mx-auto max-w-3xl px-5"><Eyebrow>READY WHEN YOU NEED US</Eyebrow><h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">Need AC, Air Duct or Dryer Vent Service?</h2><p className="mt-5 text-sky-50">Call a local team that is ready to help keep your home or business comfortable, clean and running properly.</p><div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><ActionButton phone>Call Now</ActionButton><ActionButton light>Book Service</ActionButton></div></div></section>
  </main><SiteFooter /></>;
}
