"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useSiteContent } from "@/components/content-provider";
import { SiteFooter } from "@/components/site-shell";
import { bookingHref, type BookableService } from "@/lib/booking-links";

const bookClass = "inline-flex min-h-12 items-center justify-center rounded-lg bg-[#b92335] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#91192a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500";
const callClass = "inline-flex min-h-12 items-center justify-center rounded-lg border border-[#12355b] bg-white px-5 py-3 text-sm font-bold text-[#102c4c] transition hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500";

export function ServiceActions({ service, citySlug, label, className = "" }: { service?: BookableService; citySlug?: string; label: string; className?: string }) {
  const content = useSiteContent();
  return <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${className}`}>
    <Link href={bookingHref(service, citySlug)} className={bookClass}>{label}</Link>
    <a href={`tel:${content.phone.replace(/\D/g, "")}`} className={callClass}>Call {content.phone}</a>
  </div>;
}

export function ServiceFooter({ service, citySlug }: { service?: BookableService; citySlug?: string }) {
  const content = useSiteContent();
  return <>
    <div className="pb-[calc(4.75rem+env(safe-area-inset-bottom))] md:pb-0"><SiteFooter /></div>
    <nav aria-label="Quick service contact" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-slate-200 bg-white p-3 pb-[max(.75rem,env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(0,0,0,.08)] md:hidden">
      <a className={callClass} href={`tel:${content.phone.replace(/\D/g,"")}`}>Call Office</a>
      <Link className={bookClass} href={bookingHref(service, citySlug)}>Book Online</Link>
    </nav>
  </>;
}

export function ServiceQuestions({ questions }: { questions: { question: string; answer: string }[] }) {
  return <section aria-label="Frequently asked questions" className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
    <h2 className="text-3xl font-black tracking-tight text-[#102c4c]">Frequently asked questions</h2>
    <div className="mt-6 grid gap-3 md:grid-cols-2 md:items-start">
      {questions.map(({question, answer}) => <details key={question} className="group rounded-xl border border-slate-200 bg-white p-5">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#102c4c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500">{question}<span aria-hidden="true" className="shrink-0 text-xl text-[#b92335] group-open:rotate-45">+</span></summary>
        <p className="mt-3 text-sm leading-7 text-slate-600">{answer}</p>
      </details>)}
    </div>
  </section>;
}

export function RelatedServices({ children }: { children: ReactNode }) {
  return <section className="border-t border-slate-200 bg-slate-50 px-5 py-10 sm:px-8"><div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-3"><h2 className="w-full text-lg font-black text-[#102c4c] sm:w-auto">Explore related services</h2>{children}</div></section>;
}

export function RelatedServiceLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="text-sm font-bold text-[#12355b] underline underline-offset-4 hover:text-[#b92335]">{children} <span aria-hidden="true">→</span></Link>;
}
