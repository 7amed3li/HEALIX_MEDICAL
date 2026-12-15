import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 365,
    deviceSizes: [390, 640, 750, 828, 1080, 1200, 1440, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
    // app/global-not-found.tsx: branded localized 404 for unmatched routes
    // (the root layout is app/[locale]/layout.tsx, so there is no single
    // layout to compose a global 404 from).
    globalNotFound: true,
  },
  poweredByHeader: false,
  async redirects() {
    // Wrong-slug variant that reached Google (hyphenated "vadi-istanbul");
    // the facility's real slug has always been "liv-vadistanbul".
    return ["en", "tr", "ar", "fr", "ru"].map((locale) => ({
      source: `/${locale}/facilities/liv-vadi-istanbul`,
      destination: `/${locale}/facilities/liv-vadistanbul`,
      permanent: true,
    }));
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
