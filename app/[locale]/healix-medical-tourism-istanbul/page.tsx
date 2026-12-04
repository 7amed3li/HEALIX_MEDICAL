import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Mail, MessageCircle, Phone } from "lucide-react";
import { formatNumber, isLocale, localeConfig, type Locale } from "@/lib/i18n/config";
import { getDictionary, getServiceDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata, samePathForAllLocales } from "@/lib/seo/metadata";
import { faqPageJsonLd } from "@/lib/seo/jsonld";
import { pagePath, servicePath } from "@/lib/i18n/routes";
import { services } from "@/content/services";
import { formatPhoneDisplay, siteConfig } from "@/lib/config/site";
import { BdiText } from "@/components/ui/BdiText";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { TactileButton } from "@/components/ui/TactileButton";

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

export default async function BrandPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const [dict, serviceDict] = await Promise.all([
    getDictionary(locale),
    getServiceDictionary(locale),
  ]);
  const page = dict.brandPage;
  const jsonLd = faqPageJsonLd(page.faqs);
  const updatedLabel = new Intl.DateTimeFormat(localeConfig[locale].htmlLang, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${page.updated}T00:00:00Z`));

  const channels = [
    siteConfig.contact.whatsapp
      ? {
          label: page.whatsappLabel,
          value: formatPhoneDisplay(siteConfig.contact.phone ?? ""),
          href: siteConfig.contact.whatsapp,
          Icon: MessageCircle,
        }
      : null,
    siteConfig.contact.phone
      ? {
          label: page.phoneLabel,
          value: formatPhoneDisplay(siteConfig.contact.phone),
          href: `tel:${siteConfig.contact.phone}`,
          Icon: Phone,
        }
      : null,
    siteConfig.contact.email
      ? {
          label: page.emailLabel,
          value: siteConfig.contact.email,
          href: `mailto:${siteConfig.contact.email}`,
          Icon: Mail,
        }
      : null,
  ].filter((c): c is NonNullable<typeof c> => c !== null);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="page-hero">
        <div className="container-page">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-semibold leading-[1.12] text-navy sm:text-5xl">
              <BdiText text={page.title} />
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate sm:text-lg">
              <BdiText text={page.lead} />
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="container-page">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold text-navy sm:text-4xl">{page.aboutTitle}</h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-strong">
              {page.about.map((p) => (
                <p key={p}>
                  <BdiText text={p} />
                </p>
              ))}
            </div>
          </div>

          <div className="mt-20 border-t border-line-soft pt-14">
            <h2 className="text-3xl font-semibold text-navy sm:text-4xl">{page.servicesTitle}</h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate">
              <BdiText text={page.servicesLead} />
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((svc) => (
                <Link
                  key={svc.id}
                  href={servicePath(locale as Locale, svc.id)}
                  className="group flex items-center gap-3 rounded-[1.25rem] border border-line-soft bg-mist-soft p-5 transition-colors hover:bg-mist"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-ice/45 bg-white text-action">
                    <ServiceIcon id={svc.id} className="h-5 w-5" />
                  </span>
                  <span className="flex-1 text-[15px] font-semibold text-navy">
                    {serviceDict[svc.id].name}
                  </span>
                  <ArrowRight
                    className="flip-rtl h-4 w-4 shrink-0 text-slate transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
            <div className="mt-8">
              <Link
                href={pagePath(locale as Locale, "services")}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-action hover:text-action-hover"
              >
                <span>{dict.common.allServices}</span>
                <ArrowRight className="flip-rtl h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-20 border-t border-line-soft pt-14">
            <h2 className="text-3xl font-semibold text-navy sm:text-4xl">{page.stepsTitle}</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {page.steps.map((step, i) => (
                <div
                  key={step.title}
                  className="rounded-[1.5rem] border border-line-soft bg-mist-soft p-7"
                >
                  <span className="display-type inline-block text-[1.6rem] font-semibold leading-none text-gold-deep">
                    {formatNumber(i + 1, locale as Locale, 2)}
                  </span>
                  <h3 className="display-type mt-3 text-[1.1rem] font-semibold text-navy">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-strong">{step.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Link
                href={pagePath(locale as Locale, "journey")}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-action hover:text-action-hover"
              >
                <span>{dict.common.ctaSecondary}</span>
                <ArrowRight className="flip-rtl h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line-soft bg-mist-soft py-20 sm:py-24">
        <div className="container-page">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold text-navy sm:text-4xl">{page.contactTitle}</h2>
            <p className="mt-4 text-base leading-relaxed text-slate">
              <BdiText text={page.contactLead} />
            </p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {channels.map(({ label, value, href, Icon }) => (
              <a
                key={label}
                href={href}
                className="rounded-[1.5rem] border border-line-soft bg-white p-7 transition-colors hover:bg-mist"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-ice/45 bg-mist text-action">
                  <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="mt-4 block text-sm font-semibold text-slate">{label}</span>
                <span className="mt-1 block text-base font-semibold text-navy" dir="ltr">
                  {value}
                </span>
              </a>
            ))}
          </div>
          <div className="mt-8">
            <TactileButton
              href={pagePath(locale as Locale, "contact")}
              variant="primary"
              className="min-h-12 px-7 py-3 text-base"
            >
              <span>{page.formLabel}</span>
              <ArrowRight className="flip-rtl h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </TactileButton>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="container-page">
          <div className="max-w-4xl">
            <h2 className="text-3xl font-semibold text-navy sm:text-4xl">{page.faqTitle}</h2>
            <div className="mt-8">
              <FaqAccordion items={page.faqs} defaultOpenIndex={0} />
            </div>
          </div>

          <div className="mt-14 max-w-4xl rounded-[1.5rem] border border-line-soft bg-mist-soft p-6">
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
    </>
  );
}
