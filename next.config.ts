import type { NextConfig } from "next";

// Only the cryptographically random 43-character document token is accepted.
// This is a reverse proxy, not a redirect: the customer's browser stays on
// the Top Notch website and the software still validates every request.
const privateDocumentRoute = "/docs/:token([A-Za-z0-9_-]{43})";

const nextConfig: NextConfig = {
  async redirects() {
    // Only public pages. Never redirect document, API or admin requests.
    const pages = ["/", "/about", "/ac-services", "/ac-installation", "/ac-maintenance",
      "/ac-repair", "/air-duct-cleaning", "/dryer-vent-cleaning", "/book-service",
      "/contact", "/privacy", "/sms-terms", "/service-areas", "/service-areas/:slug"];
    return pages.map(source => ({
      source,
      has: [{ type: "host" as const, value: "(?:www[.])?topnotch-acservices[.]com" }],
      destination: "https://www.topnotchdryerventcleaning.com" + source,
      permanent: true,
    }));
  },
  async rewrites() {
    return [{
      source: privateDocumentRoute,
      destination: "https://top-notch-hvac-manager-release-20261013.onrender.com/api/document-shares/:token",
    }];
  },
  async headers() {
    return [{
      source: "/docs/:path*",
      headers: [
        { key: "Cache-Control", value: "private, no-store, max-age=0" },
        { key: "CDN-Cache-Control", value: "no-store" },
        { key: "Vercel-CDN-Cache-Control", value: "no-store" },
        { key: "x-vercel-enable-rewrite-caching", value: "0" },
        { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
        { key: "Referrer-Policy", value: "no-referrer" },
        { key: "X-Content-Type-Options", value: "nosniff" },
      ],
    }];
  },
};

export default nextConfig;
