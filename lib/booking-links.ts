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

export function bookingHref(service: BookableService): string {
  return `/book-service?service=${service}`;
}

export function bookingDestination(service: unknown): string {
  const url = new URL(bookingBase);
  if (typeof service === "string" && Object.hasOwn(serviceKeys, service)) {
    url.searchParams.set("service", serviceKeys[service as BookableService]);
  }
  return url.toString();
}
