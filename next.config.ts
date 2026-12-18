import type { NextConfig } from "next";

// Only the cryptographically random 43-character document token is accepted.
// This is a reverse proxy, not a redirect: the customer's browser stays on
// the Top Notch website and the software still validates every request.
const privateDocumentRoute = "/docs/:token([A-Za-z0-9_-]{43})";

const nextConfig: NextConfig = {
  // Preserve the requested path and query string when the legacy domains
  // are connected to this project. DNS/email configuration is managed separately.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "topnotch-acservices\\.com" }],
        destination: "https://www.topnotchdryerventcleaning.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www\\.topnotch-acservices\\.com" }],
        destination: "https://www.topnotchdryerventcleaning.com/:path*",
        permanent: true,
      },
    ];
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
