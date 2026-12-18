// Public service selections supported by the online booking software.
// Only allow these predefined choices; arbitrary URL parameters are not forwarded.
const bookingBase = "https://top-notch-hvac-manager-release-20261013.onrender.com/book-online";
const serviceKeys = {
  "ac-repair": "HVAC::Maintenance::Diagnostic Service Call",
  "ac-installation": "HVAC::Maintenance::Ac Install estimate",
  "air-duct-cleaning": "Air Duct Cleaning::Cleaning::Whole House Duct Cleaning",
  "ac-maintenance": "HVAC::Maintenance::Preventive Maintenance",
  "dryer-vent-cleaning": "Dryer Vent Cleaning::Cleaning::Standard Dryer Vent Cleaning",
} as const;

export type BookableService = keyof typeof serviceKeys;

export function bookingHref(service?: BookableService, citySlug?: string): string {
  const query = new URLSearchParams();
  if (service) query.set("service", service);
  if (citySlug) query.set("city", citySlug);
  const suffix = query.toString();
  return suffix ? `/book-service?${suffix}` : "/book-service";
}

export function bookingDestination(service: unknown, verifiedCity?: string): string {
  const url = new URL(bookingBase);
  if (typeof service === "string" && Object.hasOwn(serviceKeys, service)) {
    url.searchParams.set("service", serviceKeys[service as BookableService]);
  }
  if (verifiedCity) url.searchParams.set("city", verifiedCity);
  return url.toString();
}

// Keep shared booking buttons relevant to the page a customer is viewing.
export function bookingHrefForPath(pathname: string): string {
  const path = pathname.replace(/\/$/, "") || "/";
  const slug = path.slice(1);
  if (Object.hasOwn(serviceKeys, slug)) return bookingHref(slug as BookableService);
  if (path === "/ac-replacement") return bookingHref("ac-installation");
  if (path === "/emergency-ac-repair" || path === "/ac-diagnostics") return bookingHref("ac-repair");
  const city = /^\/service-areas\/([a-z0-9]+(?:-[a-z0-9]+)*)$/.exec(path)?.[1];
  return bookingHref(undefined, city);
}
