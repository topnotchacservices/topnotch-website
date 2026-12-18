"use client";

import Link from "next/link";
import { useState } from "react";
import { regionOrder } from "@/data/service-areas";
import type { ServiceArea } from "@/data/content-types";
import { bookingHref } from "@/lib/booking-links";

export default function CityAreaDirectory({ areas, phone }: { areas: ServiceArea[]; phone: string }) {
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const matches = areas.filter((area) => area.name.toLowerCase().includes(search) || area.region.toLowerCase().includes(search));
  return <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
    <div className="max-w-lg">
      <label htmlFor="service-city" className="mb-2 block text-sm font-bold text-[#102c4c]">Find your city</label>
      <input id="service-city" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Enter a city or county" className="min-h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-base text-[#102c4c] outline-offset-4 focus:border-[#12355b] focus:outline-2 focus:outline-sky-600" />
    </div>
    <p className="mt-3 text-sm text-slate-600" aria-live="polite">{matches.length} {matches.length === 1 ? "service area" : "service areas"} found</p>
    {matches.length ? regionOrder.map((region) => {
      const grouped = matches.filter((area) => area.region === region);
      return grouped.length > 0 && <section key={region} className="mt-9">
        <h2 className="text-xl font-black text-[#102c4c] sm:text-2xl">{region}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {grouped.map((area) => <article key={area.slug} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <Link href={`/service-areas/${area.slug}`} className="font-bold text-[#102c4c] hover:text-[#b92335] focus-visible:outline-2 focus-visible:outline-sky-500">{area.name}</Link>
            <Link href={bookingHref(undefined, area.slug)} aria-label={`Book service in ${area.name}`} className="rounded-md bg-sky-50 px-3 py-2 text-xs font-bold text-[#12355b] hover:bg-sky-100 focus-visible:outline-2 focus-visible:outline-sky-500">Book <span aria-hidden="true">→</span></Link>
          </article>)}
        </div>
      </section>;
    }) : <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-5 text-slate-700">Your city is not listed. Call <a className="font-bold underline" href={`tel:${phone.replace(/\D/g,"")}`}>{phone}</a> to check service availability.</div>}
  </section>;
}
