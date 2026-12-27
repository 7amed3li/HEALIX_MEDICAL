import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, locales, type Locale } from "@/lib/i18n/config";
import { services } from "@/content/services";
import { facilities } from "@/content/facilities";

const CRAWLER_UA =
  /bot|crawl|spider|slurp|gpt|openai|chatgpt|claude|anthropic|perplexity|manus|applebot|yandex|bing|google|facebookexternalhit|twitterbot|whatsapp|telegram|curl|wget|python/i;

function detectLocale(request: NextRequest): Locale {
  const header = request.headers.get("accept-language");
  if (!header) return defaultLocale;

  const preferred = header
    .split(",")
    .map((part) => part.split(";")[0]?.trim().toLowerCase().slice(0, 2))
    .filter(Boolean);

  for (const code of preferred) {
    if (code && isLocale(code)) return code;
  }
  return defaultLocale;
}

function slugify(value: string) {
  return value
    .toLocaleLowerCase("tr-TR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const TURKISH_LEGACY: Record<string, string> = {
  "/hakkimizda": "/tr/about",
  "/iletisim": "/tr/contact",
  "/tedaviler": "/tr/services",
  "/hastaneler": "/tr/facilities",
  "/tr/hakkimizda": "/tr/about",
  "/tr/iletisim": "/tr/contact",
  "/tr/tedaviler": "/tr/services",
};

function legacyDestination(pathname: string): string | null {
  const turkish = TURKISH_LEGACY[pathname.replace(/\/$/, "")];
  if (turkish) return turkish;
  const match = pathname.match(/^\/(?:(ar|en|fr|ru|tr)\/)?(treatments|hospitals)(?:\/([^/]+))?\/?$/);
  if (!match) return null;
  const locale = (match[1] || "en") as Locale;
  const section = match[2];
  const slug = match[3];
  if (!slug) return `/${locale}/${section === "treatments" ? "services" : "facilities"}`;
  if (section === "treatments" && slug === "istanbul-hospitals") return `/${locale}/facilities`;
  if (section === "hospitals" && slug === "liv-hospital-istanbul") return `/${locale}/facilities/liv-ulus`;
  if (section === "treatments") {
    const service = services.find((item) => Object.values(item.slugs).includes(slug));
    return service ? `/${locale}/services/${service.slugs[locale]}` : null;
  }
  const facility = facilities.find((item) => {
    const nameSlug = slugify(item.name);
    return item.id === slug || nameSlug === slug || nameSlug.replace(/-hastanesi$/, "") === slug;
  });
  return facility ? `/${locale}/facilities/${facility.id}` : null;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const legacy = legacyDestination(pathname);
  if (legacy) {
    const url = request.nextUrl.clone();
    url.pathname = legacy;
    return NextResponse.redirect(url, 308);
  }

  if (pathname.length > 1 && pathname.endsWith("/")) {
    const url = new URL(request.url);
    url.pathname = pathname.replace(/\/+$/, "");
    return NextResponse.redirect(url, 308);
  }
  const hasLocalePrefix = locales.some(
    (loc) => pathname === `/${loc}` || pathname.startsWith(`/${loc}/`)
  );
  if (hasLocalePrefix) {
    // Lets app/global-not-found.tsx render in the URL's language on the
    // server; that boundary receives no props and no pathname.
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-healix-pathname", pathname);
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  const userAgent = request.headers.get("user-agent") || "";
  const url = request.nextUrl.clone();

  // Serve full 200 OK SSR HTML directly for AI agents (Manus, ChatGPT, Perplexity)
  // and search crawlers on unprefixed paths so fetchers never stall on 307 redirects.
  if (CRAWLER_UA.test(userAgent)) {
    url.pathname = pathname === "/" ? `/${defaultLocale}` : `/${defaultLocale}${pathname}`;
    return NextResponse.rewrite(url);
  }

  const locale = detectLocale(request);
  url.pathname = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|images|icons|checklists|favicon\\.ico|icon\\.png|manifest\\.webmanifest|sitemap\\.xml|robots\\.txt|8de951682eb34f188b7aacfc4432ab34\\.txt|llms\\.txt|llms-full\\.txt|google25a857f9c98e0560\\.html).*)",
  ],
};
