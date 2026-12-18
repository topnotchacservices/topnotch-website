// Preserve old indexed Thryv pages when both domains are served by this project.
export const legacyPages = [
  { source: "/services/ac-service", destination: "/ac-services" },
  { source: "/services/ac-repair", destination: "/ac-repair" },
  { source: "/services/ac-installation", destination: "/ac-installation" },
  { source: "/services/ac-replacement", destination: "/ac-installation" },
  { source: "/services/ac-maintenance", destination: "/ac-maintenance" },
  { source: "/services/air-duct-cleaning", destination: "/air-duct-cleaning" },
  { source: "/services/dryer-vent-cleaning", destination: "/dryer-vent-cleaning" },
  { source: "/services", destination: "/ac-services" },
  { source: "/contact-us", destination: "/contact" },
  { source: "/about-us", destination: "/about" },
  { source: "/gallery", destination: "/about" },
] as const;

const legacyHosts = ["topnotch-acservices\\.com", "www\\.topnotch-acservices\\.com"];
export function legacyRedirects(canonical: string) {
  const scoped = legacyHosts.flatMap((host) => legacyPages.map(({ source, destination }) => ({
    source, has: [{ type: "host" as const, value: host }], destination: canonical + destination, permanent: true,
  })));
  const fallback = legacyHosts.map((host) => ({
    source: "/:path*", has: [{ type: "host" as const, value: host }], destination: canonical + "/:path*", permanent: true,
  }));
  // Exact redirects must precede the general host redirect. Known historic paths
  // should also resolve when visited directly on the new domain or a preview.
  return [...scoped, ...legacyPages.map((page) => ({ ...page, permanent: true })), ...fallback];
}
