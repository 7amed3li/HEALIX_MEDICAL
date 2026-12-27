import type { NextConfig } from "next";
import path from "node:path";
import { services } from "./content/services";
import { facilities } from "./content/facilities";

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
  // proxy.ts owns trailing-slash handling so legacy /treatments/ and
  // /hospitals/ redirect in one hop instead of slash-strip then redirect.
  skipTrailingSlashRedirect: true,
  async redirects() {
    const locales = ["en", "tr", "ar", "fr", "ru"] as const;
    const redirects: { source: string; destination: string; permanent: true }[] = [];
    const add = (source: string, destination: string) => {
      if (source !== destination) {
        redirects.push({ source, destination, permanent: true });
      }
    };
    const slugify = (value: string) =>
      value
        .toLocaleLowerCase("tr-TR")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/ı/g, "i")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
    for (const locale of ["", ...locales]) {
      const prefix = locale ? `/${locale}` : "";
      const target = (locale || "en") as (typeof locales)[number];
      // Legacy section names that reached Google Search Console. Each rule
      // goes straight to the current canonical page, with no redirect chain.
      add(`${prefix}/treatments`, `/${target}/services`);
      add(`${prefix}/treatments/`, `/${target}/services`);
      add(`${prefix}/hospitals/`, `/${target}/facilities`);
      add("/hakkimizda", "/tr/about");
      add("/iletisim", "/tr/contact");
      add("/tedaviler", "/tr/services");
      add("/hastaneler", "/tr/facilities");
      add("/hastaneler/", "/tr/facilities");
      add("/tr/hakkimizda", "/tr/about");
      add("/tr/iletisim", "/tr/contact");
      add("/tr/tedaviler", "/tr/services");
      add(`${prefix}/treatments/istanbul-hospitals`, `/${target}/facilities`);
      add(`${prefix}/treatments/istanbul-hospitals/`, `/${target}/facilities`);
      add(`${prefix}/hospitals`, `/${target}/facilities`);
      add(`${prefix}/hospitals/liv-hospital-istanbul`, `/${target}/facilities/liv-ulus`);
      add(`${prefix}/facilities/liv-vadi-istanbul`, `/${target}/facilities/liv-vadistanbul`);
      for (const service of services) {
        for (const slug of new Set(Object.values(service.slugs))) {
          add(`${prefix}/treatments/${slug}`, `/${target}/services/${service.slugs[target]}`);
        }
      }
      for (const facility of facilities) {
        add(`${prefix}/hospitals/${facility.id}`, `/${target}/facilities/${facility.id}`);
        const nameSlug = slugify(facility.name);
        add(`${prefix}/hospitals/${nameSlug}`, `/${target}/facilities/${facility.id}`);
        add(
          `${prefix}/hospitals/${nameSlug.replace(/-hastanesi$/, "")}`,
          `/${target}/facilities/${facility.id}`
        );
      }
    }
    return redirects;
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
