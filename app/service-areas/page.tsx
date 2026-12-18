import Image from "next/image";
import { SiteHeader } from "@/components/site-shell";
import { ServiceActions, ServiceFooter } from "@/components/service-conversion";
import CityAreaDirectory from "@/components/city-area-directory";
import { getSiteContent } from "@/lib/content-store";

export default async function ServiceAreasPage() {
  const content = await getSiteContent();
  const visibleAreas = content.serviceAreas.filter((area) => area.enabled);
  return <>
    <SiteHeader />
    <main className="bg-white text-slate-900">
      <section className="bg-[#102c4c] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-6 px-5 py-9 sm:px-8 sm:py-14 lg:grid-cols-[1fr_.86fr]">
          <div><h1 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl">AC service across South Florida</h1><p className="mt-4 max-w-xl leading-7 text-slate-200">Find your city for local AC repair, installation, maintenance, air duct cleaning and dryer vent service. Book online or speak with our local office.</p><ServiceActions label="Book Online" className="mt-6" /></div>
          <Image src="/images/home/top-notch-homepage-vans.webp" alt="Top Notch AC Services fleet" width={1200} height={912} sizes="(min-width:1024px) 45vw, 100vw" preload className="h-auto w-full rounded-xl" />
        </div>
      </section>
      <CityAreaDirectory areas={visibleAreas} phone={content.phone} />
    </main>
    <ServiceFooter />
  </>;
}
