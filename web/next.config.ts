import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Les adresses de la V1 (/page.html, /site/page.html) mènent aux nouvelles pages.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/site", destination: "/", permanent: true },
      { source: "/site/index.html", destination: "/", permanent: true },
      { source: "/:page([a-z-]+).html", destination: "/:page", permanent: true },
      { source: "/site/:page([a-z-]+).html", destination: "/:page", permanent: true },
    ];
  },
  // En-têtes de sécurité. Pas de politique de contenu (CSP) : elle demanderait de lister les scripts de Next et le calendrier Calendly.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
