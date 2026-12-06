import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Les images des films ne changent jamais : un nouveau film prend un nouveau dossier (…-v2).
  async headers() {
    return [{ source: "/films/:chemin*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }];
  },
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
  /* config options here */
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
