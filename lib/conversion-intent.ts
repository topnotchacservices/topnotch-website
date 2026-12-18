// URL classification only; never collect form fields, user queries or contact data.
export type ConversionIntent = "phone" | "booking";

export function conversionIntent(href: string, origin: string): ConversionIntent | null {
  if (/^tel:\+?[\d ().-]+$/i.test(href)) return "phone";
  try {
    const url = new URL(href, origin);
    return url.origin === origin && url.pathname === "/book-service" ? "booking" : null;
  } catch {
    return null;
  }
}

// Fixed, public landing-page paths only. No customer-entered strings or query params.
const publicPages = new Set(["/", "/ac-repair", "/ac-installation", "/ac-maintenance", "/air-duct-cleaning", "/dryer-vent-cleaning", "/ac-services", "/emergency-ac-repair", "/ac-diagnostics", "/ac-replacement", "/service-areas", "/contact", "/about", "/air-handler-service", "/ductless-mini-split", "/thermostat-services"]);

export function conversionPage(pathname: string): string {
  if (publicPages.has(pathname)) return pathname;
  // Group city pages so arbitrary paths cannot be transmitted.
  if (/^\/service-areas\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(pathname)) return "/service-areas/[city]";
  return "/other";
}
