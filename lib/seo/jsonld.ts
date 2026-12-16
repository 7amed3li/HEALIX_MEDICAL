import { siteConfig } from "@/lib/config/site";
import { localeConfig, locales, type Locale } from "@/lib/i18n/config";

/** Stable @id for the Organization node, referenced by Service.provider and Article.publisher. */
export const organizationId = `${siteConfig.url}/#organization`;

export type FaqItem = { q: string; a: string };

/** FAQPage built strictly from the FAQ items the page itself renders (same data, same locale). */
export function faqPageJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

/**
 * Organization + WebSite only. HEALIX MEDICAL is a coordination company, so we deliberately do NOT use
 * MedicalOrganization / Hospital / Physician types. No ratings or reviews schema. FAQPage schema is
 * emitted on the FAQ page, guide pages and service pages, built from the exact FAQ content those
 * pages render.
 */
export function organizationJsonLd(locale: Locale, description: string) {
  const sameAs = Object.values(siteConfig.social).filter(Boolean);
  const languageNames = locales.map((l) => localeConfig[l].nativeName);
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": organizationId,
      name: siteConfig.brand,
      alternateName: ["Healix", "هيليكس"],
      url: siteConfig.url,
      description,
      ...(siteConfig.logo ? { logo: `${siteConfig.url}${siteConfig.logo.src}` } : {}),
      ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
      ...(siteConfig.contact.phone ? { telephone: siteConfig.contact.phone } : {}),
      knowsLanguage: languageNames,
      areaServed: { "@type": "Country", name: "Türkiye" },
      contactPoint: {
        "@type": "ContactPoint",
        ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
        ...(siteConfig.contact.phone ? { telephone: siteConfig.contact.phone } : {}),
        contactType: "customer service",
        availableLanguage: languageNames,
      },
      sameAs,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: siteConfig.brand,
      url: `${siteConfig.url}/${locale}`,
      inLanguage: locale,
    },
  ];
}

export function serviceJsonLd(args: {
  locale: Locale;
  name: string;
  description: string;
  url: string;
  homeLabel: string;
  servicesLabel: string;
  /** Guides substantively about this service (e.g. transplant guides for the transplant services). */
  relatedGuideUrls?: string[];
}) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: args.name,
      description: args.description,
      serviceType: "Patient Coordination",
      provider: { "@id": organizationId },
      areaServed: [
        { "@type": "City", name: "Istanbul" },
        { "@type": "Country", name: "Türkiye" },
      ],
      availableLanguage: locales.map((l) => localeConfig[l].nativeName),
      url: args.url,
      ...(args.relatedGuideUrls && args.relatedGuideUrls.length > 0
        ? { isRelatedTo: args.relatedGuideUrls.map((url) => ({ "@type": "Article", url })) }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: args.homeLabel, item: `${siteConfig.url}/${args.locale}` },
        { "@type": "ListItem", position: 2, name: args.servicesLabel, item: `${siteConfig.url}/${args.locale}/services` },
        { "@type": "ListItem", position: 3, name: args.name, item: args.url },
      ],
    },
  ];
}

export function guideJsonLd(args: {
  locale: Locale;
  title: string;
  description: string;
  url: string;
  updated: string;
  homeLabel: string;
  guidesLabel: string;
  faqs: FaqItem[];
}) {
  const jsonLd: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: args.title,
      description: args.description,
      dateModified: args.updated,
      inLanguage: args.locale,
      url: args.url,
      mainEntityOfPage: args.url,
      publisher: { "@id": organizationId },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: args.homeLabel, item: `${siteConfig.url}/${args.locale}` },
        { "@type": "ListItem", position: 2, name: args.guidesLabel, item: `${siteConfig.url}/${args.locale}/guides` },
        { "@type": "ListItem", position: 3, name: args.title, item: args.url },
      ],
    },
  ];
  if (args.faqs.length > 0) {
    jsonLd.push(faqPageJsonLd(args.faqs));
  }
  return jsonLd;
}

/**
 * Facility detail page: BreadcrumbList + a plain Organization node for the
 * facility itself. Only registry-verified facts are emitted (name, city,
 * country) — no Hospital/MedicalOrganization type, no ratings, no medical
 * claims, consistent with the caution applied to HEALIX's own nodes above.
 */
export function facilityJsonLd(args: {
  locale: Locale;
  name: string;
  url: string;
  homeLabel: string;
  facilitiesLabel: string;
  cityName: string;
  alternateName?: string;
}) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: args.name,
      ...(args.alternateName ? { alternateName: args.alternateName } : {}),
      url: args.url,
      address: {
        "@type": "PostalAddress",
        addressLocality: args.cityName,
        addressCountry: "TR",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: args.homeLabel, item: `${siteConfig.url}/${args.locale}` },
        { "@type": "ListItem", position: 2, name: args.facilitiesLabel, item: `${siteConfig.url}/${args.locale}/facilities` },
        { "@type": "ListItem", position: 3, name: args.name, item: args.url },
      ],
    },
  ];
}

/**
 * Brand landing page graph: an Organization node carrying the Arabic brand
 * spellings as alternateName (the page exists so patients who search the
 * transliterated name land on the official service), a WebPage node, an
 * ItemList of the 12 coordinated services, a BreadcrumbList and the FAQPage
 * built from the FAQs the page renders. Deliberately NO MedicalClinic /
 * MedicalOrganization type and NO AggregateRating: Healix coordinates care,
 * it does not provide it, and no reviews exist.
 */
export function brandPageJsonLd(args: {
  locale: Locale;
  title: string;
  description: string;
  url: string;
  homeLabel: string;
  services: { name: string; url: string }[];
  faqs: FaqItem[];
}) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": organizationId,
      name: siteConfig.brand,
      alternateName: ["Healix", "هيليكس", "هايلكس"],
      url: siteConfig.url,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: args.title,
      description: args.description,
      url: args.url,
      inLanguage: args.locale,
      about: { "@id": organizationId },
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: args.title,
      numberOfItems: args.services.length,
      itemListElement: args.services.map((svc, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: { "@type": "Service", name: svc.name, url: svc.url },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: args.homeLabel, item: `${siteConfig.url}/${args.locale}` },
        { "@type": "ListItem", position: 2, name: args.title, item: args.url },
      ],
    },
    faqPageJsonLd(args.faqs),
  ];
}

export function facilitiesItemListJsonLd(args: {
  locale: Locale;
  title: string;
  items: { name: string; city: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: args.title,
    url: `${siteConfig.url}/${args.locale}/facilities`,
    numberOfItems: args.items.length,
    itemListElement: args.items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: `${item.name} (${item.city})`,
    })),
  };
}
