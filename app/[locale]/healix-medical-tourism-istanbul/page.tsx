import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  CornerDownRight,
  Globe2,
  Info,
  Lock,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { formatNumber, getDir, isLocale, localeConfig, type Locale } from "@/lib/i18n/config";
import {
  getDictionary,
  getGuideDictionary,
  getServiceDictionary,
} from "@/lib/i18n/dictionaries";
import { absoluteUrl, buildMetadata, samePathForAllLocales } from "@/lib/seo/metadata";
import { brandPageJsonLd } from "@/lib/seo/jsonld";
import { guidePath, pagePath, servicePath } from "@/lib/i18n/routes";
import { services } from "@/content/services";
import { facilities, formatFacilityName, type Facility } from "@/content/facilities";
import type { GuideId } from "@/content/guides";
import { formatPhoneDisplay, siteConfig } from "@/lib/config/site";
import { BdiText } from "@/components/ui/BdiText";
import { FacilityBadge } from "@/components/ui/FacilityBadge";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { TactileButton } from "@/components/ui/TactileButton";
import { BrandStickyBar } from "@/components/brand/BrandStickyBar";
import { BrandEnquiryForm } from "@/components/brand/BrandEnquiryForm";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return buildMetadata({
    locale,
    title: dict.brandPage.metaTitle,
    description: dict.brandPage.metaDescription,
    paths: samePathForAllLocales("/healix-medical-tourism-istanbul"),
    ogImageAlt: dict.meta.ogImageAlt,
  });
}

/** Guides linked from the transplant spotlight, in reading order. */
const TRANSPLANT_GUIDES: GuideId[] = [
  "transplant-law-foreign-patients",
  "who-can-be-a-living-donor",
  "ethics-commission-documents-approval",
  "kidney-transplant-turkey",
];

/** Country document guides aligned by index with dict.brandPage.countries (Iraq, Saudi, Libya, Algeria, Morocco, Tunisia, Egypt, Kuwait, Qatar). */
const COUNTRY_GUIDES: (GuideId | null)[] = [
  null,
  null,
  "documents-libyan-patients",
  "documents-algerian-patients",
  "documents-moroccan-patients",
  "documents-tunisian-patients",
  null,
  null,
  null,
];

export default async function BrandPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const [dict, serviceDict, guideDict] = await Promise.all([
    getDictionary(locale),
    getServiceDictionary(locale),
    getGuideDictionary(locale),
  ]);
  const page = dict.brandPage;
  const isRtl = getDir(locale) === "rtl";
  const whatsapp = siteConfig.contact.whatsapp;
  const phone = siteConfig.contact.phone;

  const receiverConfigured = Boolean(
    process.env.CONTACT_RECEIVER_URL || process.env.RESEND_API_KEY
  );
  const serviceOptions = services.map((s) => ({ id: s.id, name: serviceDict[s.id].name }));

  const jsonLd = brandPageJsonLd({
    locale,
    title: page.title,
    description: page.metaDescription,
    url: absoluteUrl(pagePath(locale, "brand")),
    homeLabel: dict.nav.home,
    services: services.map((svc) => ({
      name: serviceDict[svc.id].name,
      url: absoluteUrl(servicePath(locale, svc.id)),
    })),
    faqs: page.faqs,
  });

  const updatedLabel = new Intl.DateTimeFormat(localeConfig[locale].htmlLang, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${page.updated}T00:00:00Z`));

  const waLink = (text?: string) =>
    whatsapp ? (text ? `${whatsapp}?text=${encodeURIComponent(text)}` : whatsapp) : "#contact-form";

  const trustValue = (value: string) =>
    /^\d+$/.test(value) ? formatNumber(Number(value), locale) : value;

  const flagship: Facility[] = [
    ...facilities.filter((f) => f.brand === "liv-hospital").slice(0, 2),
    ...facilities.filter((f) => f.brand === "medical-park").slice(0, 2),
    ...facilities.filter((f) => f.brand === "istinye-university").slice(0, 1),
    ...facilities.filter((f) => f.brand === "istanbul-aydin").slice(0, 1),
  ];

  const transplantChecklists = [
    { title: page.liverTitle, facts: page.liverFacts },
    { title: page.kidneyTitle, facts: page.kidneyFacts },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. HERO */}
      <section className="on-dark grain relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0" aria-hidden="true">
          <Image
            src="/images/hero-world-map.webp"
            alt=""
            fill
            loading="eager"
            quality={72}
            sizes="100vw"
            className="object-cover object-center opacity-40 lg:opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-navy/65 to-ink/95" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/55 via-transparent to-transparent rtl:bg-gradient-to-l" />
        </div>

        <div className="hero-mobile-mask relative h-52 w-full sm:h-64 lg:hidden">
          <Image
            src="/images/hero-closeup.webp"
            alt={page.heroImageAlt}
            fill
            priority
            fetchPriority="high"
            quality={80}
            sizes="(max-width: 1023px) 100vw, 1px"
            className="object-cover object-top"
          />
        </div>

        <div className="hero-photo-mask pointer-events-none absolute inset-y-0 end-0 hidden w-[52%] lg:block">
          <Image
            src={isRtl ? "/images/hero-coordination-rtl.webp" : "/images/hero-coordination.webp"}
            alt={page.heroImageAlt}
            fill
            priority
            fetchPriority="high"
            quality={82}
            sizes="(min-width: 1024px) 52vw, 1px"
            className="object-cover object-center"
          />
          <div className="hero-shade-b absolute inset-0" aria-hidden="true" />
        </div>

        <div className="container-page relative">
          <div className="-mt-6 max-w-2xl pb-14 sm:-mt-4 sm:pb-16 lg:mt-0 lg:py-24">
            <p>
              <span className="eyebrow">
                <Globe2 className="h-3.5 w-3.5 text-ice" strokeWidth={1.75} aria-hidden="true" />
                <span>{page.eyebrow}</span>
              </span>
            </p>
            <h1 className="mt-5 text-[1.8rem] font-semibold leading-[1.3] text-white sm:text-[2.6rem] sm:leading-[1.25]">
              <BdiText text={page.title} />
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-[1.85] text-white/85 sm:text-base">
              <BdiText text={page.lead} />
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#25D366] px-7 py-3 text-base font-semibold text-white shadow-[0_12px_30px_-6px_rgba(37,211,102,0.5)] transition-colors hover:bg-[#1fb857]"
              >
                <MessageCircle className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                <span>{page.heroWhatsapp}</span>
              </a>
              <TactileButton href="#services" variant="ghost-dark" className="min-h-12 px-6 py-3 text-base">
                <span>{page.heroExplore}</span>
                <ArrowRight className="flip-rtl h-4 w-4 rotate-90" strokeWidth={1.75} aria-hidden="true" />
              </TactileButton>
            </div>
            <p className="mt-6 flex max-w-xl items-start gap-2 text-sm leading-relaxed text-white/70">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-ice" aria-hidden="true" />
              <span>
                <BdiText text={page.heroNote} />
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* 2. TRUST STRIP */}
      <section className="border-b border-line-soft bg-white">
        <div className="container-page">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 py-10 lg:grid-cols-4">
            {page.trust.map((cell) => (
              <div key={cell.label}>
                <dt className="order-2 mt-1.5 block text-sm leading-relaxed text-slate">{cell.label}</dt>
                <dd className="display-type order-1 text-[1.55rem] font-semibold leading-tight text-navy">
                  {trustValue(cell.value)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 3. BRAND VERIFICATION */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-page">
          <div className="max-w-3xl">
            <p>
              <span className="eyebrow">
                <BadgeCheck className="h-3.5 w-3.5 text-action" strokeWidth={1.75} aria-hidden="true" />
                <span>{dict.nav.about}</span>
              </span>
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-navy sm:text-4xl">{page.verifyTitle}</h2>
            <p className="mt-4 text-base leading-[1.85] text-slate-strong">
              <BdiText text={page.verifyText} />
            </p>
          </div>
        </div>
      </section>

      {/* 4. SERVICES GRID */}
      <section id="services" className="scroll-mt-24 border-y border-line-soft bg-mist-soft py-20 sm:py-24">
        <div className="container-page">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold text-navy sm:text-4xl">{page.servicesTitle}</h2>
            <p className="mt-4 text-base leading-[1.85] text-slate">
              <BdiText text={page.servicesLead} />
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((svc, i) => (
              <Link
                key={svc.id}
                href={servicePath(locale, svc.id)}
                className="group flex flex-col rounded-[1.25rem] border border-line-soft bg-white p-5 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-bright/40 hover:shadow-lift"
              >
                <span className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-ice/45 bg-mist-soft text-action">
                    <ServiceIcon id={svc.id} className="h-5 w-5" />
                  </span>
                  <span className="flex-1 text-[15px] font-semibold text-navy">
                    {serviceDict[svc.id].name}
                  </span>
                  <ArrowRight
                    className="flip-rtl h-4 w-4 shrink-0 text-slate transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-3 text-sm leading-[1.8] text-slate-strong">
                  <BdiText text={page.serviceLines[i]} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. COST */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-page">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold text-navy sm:text-4xl">{page.costTitle}</h2>
            {page.costIntro.map((p) => (
              <p key={p} className="mt-4 text-base leading-[1.85] text-slate-strong">
                <BdiText text={p} />
              </p>
            ))}
          </div>

          <div className="mt-10 max-w-3xl">
            <h3 className="text-xl font-semibold text-navy">{page.costFactorsTitle}</h3>
            <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-navy">
              {page.costFactors.map((factor) => (
                <li
                  key={factor}
                  className="flex items-start gap-3 rounded-xl border border-line-soft bg-mist-soft px-4 py-3"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-bright" aria-hidden="true" />
                  <span>
                    <BdiText text={factor} />
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12">
            <div className="flex items-start gap-3.5 rounded-[1.5rem] border border-gold/45 bg-[#faf6ec] p-6">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
              <h3 className="text-base font-bold text-navy sm:text-lg">{page.costTableTitle}</h3>
            </div>
            <div className="mt-5 overflow-x-auto rounded-[1.5rem] border border-line-soft">
              <table className="w-full min-w-[640px] border-collapse bg-white text-start text-sm">
                <thead>
                  <tr className="bg-mist-soft text-navy">
                    <th scope="col" className="px-5 py-4 text-start font-bold">{page.costTableHead.service}</th>
                    <th scope="col" className="px-5 py-4 text-start font-bold">{page.costTableHead.range}</th>
                    <th scope="col" className="px-5 py-4 text-start font-bold">{page.costTableHead.source}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line-soft">
                  {page.costRows.map((row) => (
                    <tr key={row.label}>
                      <th scope="row" className="px-5 py-4 text-start align-top font-semibold text-navy">
                        <BdiText text={row.label} />
                      </th>
                      <td className="px-5 py-4 align-top leading-[1.8] text-slate-strong">
                        <BdiText text={row.range} />
                      </td>
                      <td className="px-5 py-4 align-top leading-[1.8] text-slate">
                        <BdiText text={row.source} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-slate">
              {page.costSources.map((source) => (
                <li key={source}>
                  <BdiText text={source} />
                </li>
              ))}
            </ul>
            <p className="mt-8 max-w-3xl text-base font-semibold leading-[1.85] text-navy">
              <BdiText text={page.costClosing} />
            </p>
            <div className="mt-6">
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#25D366] px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-[#1fb857]"
              >
                <MessageCircle className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                <span>{page.heroWhatsapp}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TRANSPLANT SPOTLIGHT */}
      <section className="border-y border-line-soft bg-mist-soft py-20 sm:py-24">
        <div className="container-page">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold text-navy sm:text-4xl">{page.transplantTitle}</h2>
            <p className="mt-4 text-base leading-[1.85] text-slate">
              <BdiText text={page.transplantLead} />
            </p>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {transplantChecklists.map((list) => (
              <div
                key={list.title}
                className="rounded-[1.5rem] border border-line-soft bg-white p-7 shadow-soft"
              >
                <h3 className="text-xl font-semibold text-navy">{list.title}</h3>
                <dl className="mt-6 space-y-6">
                  {list.facts.map((fact) => (
                    <div key={fact.label}>
                      <dt className="flex items-center gap-2 text-sm font-bold text-navy">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-bright" aria-hidden="true" />
                        <span>{fact.label}</span>
                      </dt>
                      <dd className="mt-1.5 text-sm leading-[1.85] text-slate-strong">
                        <BdiText text={fact.text} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <p className="text-sm font-bold text-navy">{page.transplantGuidesLabel}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {TRANSPLANT_GUIDES.map((id) => (
                <Link
                  key={id}
                  href={guidePath(locale, id)}
                  className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-ice hover:bg-mist"
                >
                  <span>{guideDict[id].name}</span>
                  <ArrowRight
                    className="flip-rtl h-4 w-4 text-action transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. JOURNEY */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-page">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold text-navy sm:text-4xl">{page.stepsTitle}</h2>
          </div>
          <ol className="relative mt-12 max-w-4xl space-y-10 before:absolute before:inset-y-2 before:start-[1.4rem] before:w-px before:bg-line-soft sm:before:start-[1.65rem]">
            {page.steps.map((step, i) => (
              <li key={step.title} className="relative flex gap-5 sm:gap-7">
                <span className="display-type relative z-10 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ice/50 bg-mist text-[1.05rem] font-semibold text-navy sm:h-[3.3rem] sm:w-[3.3rem] sm:text-[1.3rem]">
                  {formatNumber(i + 1, locale, 2)}
                </span>
                <div className="min-w-0 pt-1.5">
                  <h3 className="display-type text-lg font-semibold text-navy sm:text-xl">{step.title}</h3>
                  <p className="mt-2 max-w-2xl text-[15px] leading-[1.85] text-slate-strong">
                    <BdiText text={step.text} />
                  </p>
                  <p className="mt-3 flex max-w-2xl items-start gap-2 text-sm font-medium leading-relaxed text-action">
                    <CornerDownRight className="flip-rtl mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      <BdiText text={step.next} />
                    </span>
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex max-w-4xl items-start gap-3.5 rounded-[1.5rem] border border-line-soft bg-mist-soft p-6">
            <Lock className="mt-0.5 h-5 w-5 shrink-0 text-action" aria-hidden="true" />
            <p className="text-sm leading-[1.85] text-slate-strong">
              <BdiText text={page.stepsPrivacy} />
            </p>
          </div>
          <div className="mt-8">
            <Link
              href={pagePath(locale, "journey")}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-action hover:text-action-hover"
            >
              <span>{dict.common.ctaSecondary}</span>
              <ArrowRight className="flip-rtl h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. FACILITIES */}
      <section className="border-y border-line-soft bg-mist-soft py-20 sm:py-24">
        <div className="container-page">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold text-navy sm:text-4xl">{page.facilitiesTitle}</h2>
            <p className="mt-4 text-base leading-[1.85] text-slate">
              <BdiText text={page.facilitiesLead} />
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {flagship.map((facility) => (
              <div
                key={facility.id}
                className="flex items-center gap-3.5 rounded-2xl border border-line-soft bg-white p-4 shadow-soft"
              >
                <FacilityBadge brand={facility.brand} name={facility.name} logo={facility.logo} />
                <div className="min-w-0 flex-1">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-action">
                    <MapPin className="h-3 w-3 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>{facility.city}</span>
                  </span>
                  <p dir="ltr" className="mt-1 text-xs font-semibold leading-snug text-navy sm:text-[13px]">
                    {formatFacilityName(facility.name)}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-base leading-[1.85] text-slate-strong">
            <BdiText text={page.facilitiesText} />
          </p>
          <div className="mt-7">
            <TactileButton
              href={pagePath(locale, "facilities")}
              variant="primary"
              className="min-h-12 px-7 py-3 text-base"
            >
              <span>{page.facilitiesLinkLabel}</span>
              <ArrowRight className="flip-rtl h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </TactileButton>
          </div>
        </div>
      </section>

      {/* 9. COUNTRIES */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-page">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold text-navy sm:text-4xl">{page.countriesTitle}</h2>
            <p className="mt-4 text-base leading-[1.85] text-slate">
              <BdiText text={page.countriesLead} />
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {page.countries.map((country, i) => {
              const guideId = COUNTRY_GUIDES[i];
              return (
                <div
                  key={country.name}
                  className="flex flex-col rounded-[1.25rem] border border-line-soft bg-mist-soft p-6"
                >
                  <h3 className="text-lg font-semibold text-navy">{country.name}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-[1.85] text-slate-strong">
                    <BdiText text={country.note} />
                  </p>
                  {guideId && (
                    <Link
                      href={guidePath(locale, guideId)}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-action hover:text-action-hover"
                    >
                      <span>{page.countryGuideLabel}</span>
                      <ArrowRight className="flip-rtl h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                  <a
                    href={waLink(page.whatsappGreeting.replace("{country}", country.name))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1fb857]"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    <span>{page.countryCta}</span>
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. COORDINATOR TABLE */}
      <section className="border-y border-line-soft bg-mist-soft py-20 sm:py-24">
        <div className="container-page">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold text-navy sm:text-4xl">{page.tableTitle}</h2>
          </div>
          <div className="mt-10 overflow-x-auto rounded-[1.5rem] border border-line-soft bg-white shadow-soft">
            <table className="w-full min-w-[340px] border-collapse text-start text-sm">
              <thead>
                <tr className="bg-navy text-white">
                  <th scope="col" className="px-4 py-4 text-start font-bold sm:px-6">{page.tableWeTitle}</th>
                  <th scope="col" className="px-4 py-4 text-start font-bold sm:px-6">{page.tableHospitalTitle}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line-soft">
                {page.tableWe.map((item, i) => (
                  <tr key={item}>
                    <td className="px-4 py-4 align-top leading-[1.8] text-slate-strong sm:px-6">
                      <span className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-bright" aria-hidden="true" />
                        <span>
                          <BdiText text={item} />
                        </span>
                      </span>
                    </td>
                    <td className="px-4 py-4 align-top leading-[1.8] text-slate-strong sm:px-6">
                      <span className="flex items-start gap-2.5">
                        <Building2 className="mt-1 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                        <span>
                          <BdiText text={page.tableHospital[i]} />
                        </span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 11. FAQ */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-page">
          <div className="max-w-4xl">
            <h2 className="text-3xl font-semibold text-navy sm:text-4xl">{page.faqTitle}</h2>
            <div className="mt-8">
              <FaqAccordion items={page.faqs} defaultOpenIndex={0} />
            </div>
          </div>
        </div>
      </section>

      {/* 12. FINAL CTA + FORM */}
      <section id="contact-form" className="scroll-mt-24 border-t border-line-soft bg-mist-soft py-20 sm:py-24">
        <div className="container-page">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold text-navy sm:text-4xl">{page.formTitle}</h2>
            <p className="mt-4 text-base leading-[1.85] text-slate">
              <BdiText text={page.formLead} />
            </p>
          </div>
          <div className="mt-10 grid items-start gap-6 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <BrandEnquiryForm
                locale={locale}
                dict={dict}
                serviceOptions={serviceOptions}
                countries={page.countries.map((c) => c.name)}
                receiverConfigured={receiverConfigured}
              />
            </div>
            <div className="on-dark surface-dark grain relative overflow-hidden rounded-[1.75rem] bg-ink p-8 text-white shadow-lift lg:col-span-2">
              <h3 className="text-xl font-semibold text-white">{page.formWhatsappTitle}</h3>
              <p className="mt-3 text-sm leading-[1.85] text-white/80">
                <BdiText text={page.formWhatsappText} />
              </p>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#1fb857]"
              >
                <MessageCircle className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                <span>{page.heroWhatsapp}</span>
              </a>
              {phone && (
                <p className="mt-5 text-center text-sm text-white/75">
                  <span dir="ltr" className="font-semibold text-white">
                    {formatPhoneDisplay(phone)}
                  </span>
                </p>
              )}
            </div>
          </div>

          <div className="mt-14 max-w-4xl rounded-[1.5rem] border border-line-soft bg-white p-6">
            <h2 className="text-sm font-bold text-navy">{dict.guidesPage.sourcesTitle}</h2>
            <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-strong">
              {page.sources.map((source) => (
                <li key={source}>
                  <BdiText text={source} />
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-slate">
              {dict.legal.updated}: <time dateTime={page.updated}>{updatedLabel}</time>
            </p>
          </div>
        </div>
      </section>

      {/* 0. STICKY MOBILE BAR */}
      <BrandStickyBar whatsappLabel={page.stickyWhatsapp} callLabel={page.stickyCall} />
    </>
  );
}
