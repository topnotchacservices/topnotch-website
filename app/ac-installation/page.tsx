"use client";

import Image from "next/image";
import { useSiteContent } from "@/components/content-provider";
import { SiteHeader } from "@/components/site-shell";
import { ServiceActions, ServiceFooter, ServiceQuestions, RelatedServices, RelatedServiceLink } from "@/components/service-conversion";

const installationOptions = [
  {
    title: "Central AC Systems",
    description: "Professional installation of matched indoor and outdoor central air conditioning equipment.",
    image: "/images/ac/installation-options/central-ac-systems.jpg",
    alt: "Central air conditioning system with indoor air handler and outdoor condenser",
  },
  {
    title: "Heat Pump Systems",
    description: "Efficient cooling and heating solutions for compatible South Florida homes and properties.",
    image: "/images/ac/installation-options/heat-pump-systems.jpg",
    alt: "Heat pump air conditioning system",
  },
  {
    title: "Air Handler Installation",
    description: "Indoor equipment installation with attention to airflow, drainage, electrical, and access.",
    image: "/images/ac/installation-options/air-handler-installation.jpg",
    alt: "Installed indoor air handler system",
  },
  {
    title: "Ductless Mini-Splits",
    description: "Flexible comfort for additions, rooms, garages, offices, and spaces without traditional ductwork.",
    image: "/images/ac/installation-options/ductless-mini-split.jpg",
    alt: "Ductless mini-split system diagram",
  },
];

const processSteps = [
  ["1", "Evaluate the property", "We review the existing equipment, comfort concerns, electrical, drainage, return air, and accessible ductwork."],
  ["2", "Recommend the system", "We explain appropriate equipment options based on the property and installation conditions."],
  ["3", "Professional installation", "The old equipment is removed as needed and the new matched system is installed and connected."],
  ["4", "Startup and testing", "We test system operation, airflow, thermostat control, drainage, and cooling performance before completion."],
];

const included = [
  "Matched indoor and outdoor equipment",
  "Equipment removal and installation",
  "Air handler and condenser setup",
  "Refrigerant-line connections as required",
  "Condensate drain connection and testing",
  "Electrical connection and startup checks",
  "Thermostat compatibility check",
  "Airflow and temperature testing",
  "Duct and return-air evaluation when needed",
  "Final system operation review",
  "Review applicable permit and inspection requirements",
];

function InstallationHeroImage() {
  return (
    <div className="relative min-h-[360px] overflow-hidden bg-[#082544] lg:min-h-full">
      <Image
        src="/images/ac/ac-installation-hero.jpg"
        alt="Professional AC installation at a South Florida home"
        fill
        priority
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="object-contain object-center"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061c32]/30 via-transparent to-transparent" />
    </div>
  );
}

export default function AcInstallationPage() {
  const content = useSiteContent();

  return (
    <>
      <SiteHeader />
      <main className="bg-white text-slate-900">
        <section className="bg-[#edf7fc]">
          <div className="mx-auto grid max-w-7xl lg:grid-cols-[.95fr_1.05fr]">
            <div className="flex items-center px-5 py-14 sm:px-8 lg:py-20">
              <div className="max-w-xl">
                <p className="text-xs font-black tracking-[.16em] text-blue-700">AC INSTALLATION</p>
                <h1 className="mt-4 text-4xl font-black leading-tight text-[#082544] sm:text-5xl">
                  AC installation and replacement in South Florida.
                </h1>
                <p className="mt-5 text-base leading-7 text-slate-700">
                  Top Notch AC Services installs new central air conditioning, air handlers, heat pumps, and ductless systems for homes, condos, and businesses throughout South Florida.
                </p>
                <ServiceActions service="ac-installation" label="Request Installation Estimate" className="mt-7" />
                <div className="mt-6 flex flex-wrap gap-3 text-xs font-bold text-slate-600">
                  <span>Licensed & Insured</span>
                  <span>•</span>
                  <span>{content.license}</span>
                  <span>•</span>
                  <span>Residential & Commercial</span>
                </div>
              </div>
            </div>
            <InstallationHeroImage />
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
          <div className="max-w-2xl">
            <p className="text-xs font-black tracking-[.14em] text-blue-700">NEW SYSTEM OPTIONS</p>
            <h2 className="mt-2 text-3xl font-black text-[#082544]">AC systems we install</h2>
            <p className="mt-3 leading-7 text-slate-600">The right installation depends on the property, existing equipment, airflow, electrical requirements, and comfort needs.</p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {installationOptions.map(({ title, description, image, alt }) => (
              <article key={title} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="relative h-44 bg-slate-50">
                  <Image src={image} alt={alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-contain p-3" />
                </div>
                <div className="p-6">
                  <h3 className=" text-lg font-black text-[#082544]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-[#082544] py-14 text-white sm:py-16">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[.85fr_1.15fr] lg:items-start">
            <div>
              <p className="text-xs font-black tracking-[.14em] text-sky-300">WHAT IS INCLUDED</p>
              <h2 className="mt-2 text-3xl font-black">More than setting equipment in place.</h2>
              <p className="mt-4 leading-7 text-sky-100">A good installation also considers airflow, drainage, electrical connections, thermostat control, and proper startup testing.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {included.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-4 text-sm font-bold">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-sky-400 text-xs font-black text-[#082544]">✓</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
          <div className="text-center">
            <p className="text-xs font-black tracking-[.14em] text-blue-700">OUR INSTALLATION PROCESS</p>
            <h2 className="mt-2 text-3xl font-black text-[#082544]">From evaluation to final startup</h2>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-4">
            {processSteps.map(([number, title, description]) => (
              <article key={number} className="rounded-2xl border border-slate-200 p-6 shadow-sm">
                <span className="grid size-11 place-items-center rounded-full bg-blue-600 text-sm font-black text-white">{number}</span>
                <h3 className="mt-4 text-lg font-black text-[#082544]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-slate-200 bg-slate-50 py-14 sm:py-16">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs font-black tracking-[.14em] text-blue-700">BEFORE WE UPSIZE</p>
              <h2 className="mt-2 text-3xl font-black text-[#082544]">Capacity should match the home and airflow system.</h2>
            </div>
            <p className="leading-7 text-slate-600">
              Bigger is not automatically better. When capacity changes are being considered, Top Notch can review the return air, accessible ductwork, airflow, and property conditions so the new system can be selected and installed appropriately.
            </p>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-6 px-5 py-12 sm:px-8 sm:py-16 md:grid-cols-2">
          <article className="rounded-xl border border-slate-200 p-6 sm:p-8"><h2 className="text-2xl font-black text-[#082544]">Repair or replace?</h2><p className="mt-3 leading-7 text-slate-600">Repeated repairs, aging equipment, comfort problems and rising operating costs are reasons to consider a replacement. We evaluate your existing system first and explain available options.</p><RelatedServiceLink href="/ac-repair">Explore AC repair</RelatedServiceLink></article>
          <article className="rounded-xl border border-slate-200 p-6 sm:p-8"><h2 className="text-2xl font-black text-[#082544]">Plan your installation budget</h2><p className="mt-3 leading-7 text-slate-600">Installation cost depends on equipment, capacity, efficiency, access and any needed electrical, drainage or ductwork changes. Ask our office about available financing and equipment warranty options.</p><ServiceActions service="ac-installation" label="Request an Estimate" className="mt-5" /></article>
        </section>
        <ServiceQuestions questions={[
          { question: "What size AC system do I need?", answer: "We evaluate your property, cooling needs, existing equipment and airflow conditions before recommending capacity. It is not based on square footage alone." },
          { question: "Do you install systems in condos?", answer: "Yes, subject to equipment access, association requirements and property conditions. We review those details before scheduling an installation." },
          { question: "What does my installation estimate include?", answer: "The written estimate specifies the recommended equipment, work scope, required connections, testing and any quoted extras. Review it before approving the work." },
          { question: "Are financing and equipment warranties available?", answer: "Ask our office about available options. Financing eligibility and manufacturer warranty terms depend on the selected equipment and program." }
        ]} />
        <RelatedServices><RelatedServiceLink href="/ac-repair">AC repair</RelatedServiceLink><RelatedServiceLink href="/ac-maintenance">AC maintenance</RelatedServiceLink><RelatedServiceLink href="/air-duct-cleaning">Ductwork services</RelatedServiceLink></RelatedServices>
        <section className="bg-[#edf7fc]">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 py-12 sm:px-8 lg:flex-row lg:items-center">
            <div>
              <p className="text-xs font-black tracking-[.14em] text-blue-700">READY FOR A NEW AC?</p>
              <h2 className="mt-2 text-3xl font-black text-[#082544]">Request an AC installation estimate.</h2>
              <p className="mt-2 text-slate-600">Professional installation for South Florida homes, condos, and businesses.</p>
            </div>
            <ServiceActions service="ac-installation" label="Request Estimate" />
          </div>
        </section>
      </main>
      <ServiceFooter service="ac-installation" />
    </>
  );
}
