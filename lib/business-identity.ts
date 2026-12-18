import type { EditableContent } from "@/data/content-types";

export const canonicalOrigin = "https://www.topnotchdryerventcleaning.com";
export const businessId = canonicalOrigin + "/#business";
export const businessReference = { "@id": businessId };

export function buildBusinessIdentity(content: EditableContent) {
  return {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "@id": businessId,
    name: content.companyName,
    alternateName: "Top Notch AC Services",
    url: canonicalOrigin + "/",
    telephone: content.phone,
    email: content.email,
    identifier: "Florida HVAC License " + content.license,
    image: canonicalOrigin + "/images/home/top-notch-homepage-vans.webp",
    logo: canonicalOrigin + "/images/brand/logo.png",
    description: "AC repair, installation, maintenance, air duct cleaning and dryer vent service in South Florida.",
    areaServed: content.serviceAreas.filter((area) => area.enabled).map((area) => ({ "@type": "Place", name: area.name, containedInPlace: { "@type": "State", name: "Florida" } })),
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:30", closes: "23:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday", "Sunday"], opens: "08:00", closes: "18:00" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog", name: "HVAC and ventilation services",
      itemListElement: [
        ["AC Repair", "/ac-repair"], ["AC Installation and Replacement", "/ac-installation"],
        ["AC Maintenance", "/ac-maintenance"], ["Air Duct Cleaning", "/air-duct-cleaning"],
        ["Dryer Vent Cleaning", "/dryer-vent-cleaning"],
      ].map(([name, path]) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, url: canonicalOrigin + path, provider: businessReference } })),
    },
  };
}

// Treat CMS-entered fields as data, not executable markup.
export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
