import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary, GuideDictionary } from "@/lib/i18n/dictionaries";
import type { GuideId } from "@/content/guides";
import { pagePath } from "@/lib/i18n/routes";
import { GuideCard } from "@/components/guides/GuideCard";

type Props = {
  locale: Locale;
  dict: Dictionary;
  guideDict: GuideDictionary;
};

/**
 * Home-page guides block: the six core guides (the two transplant
 * guides, the living-donor rules, the transplant law, the ethics
 * commission file and the Maghreb documents comparison) presented with
 * the same GuideCard as the guides index, plus a link through to the
 * full index. Before this block the home page linked to no guide.
 */
const FEATURED_GUIDES: GuideId[] = [
  "kidney-transplant-turkey",
  "liver-transplant-turkey",
  "who-can-be-a-living-donor",
  "transplant-law-foreign-patients",
  "ethics-commission-documents-approval",
  "documents-comparison-maghreb",
];

export function GuidesBlock({ locale, dict, guideDict }: Props) {
  return (
    <section className="bg-white py-14 sm:py-20 lg:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p>
            <span className="eyebrow">
              <BookOpen className="h-3.5 w-3.5 text-action" strokeWidth={1.75} aria-hidden="true" />
              <span>{dict.nav.guides}</span>
            </span>
          </p>
          <div className="section-heading mt-5">
            <h2 className="text-3xl font-semibold text-navy sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
              {dict.home.guidesTitle}
            </h2>
          </div>
          <p className="mt-4 text-base leading-relaxed text-slate">
            {dict.home.guidesLead}
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_GUIDES.map((id) => (
            <GuideCard
              key={id}
              locale={locale}
              id={id}
              content={guideDict[id]}
              learnMoreLabel={dict.common.learnMore}
            />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href={pagePath(locale, "guides")}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-action hover:text-action-hover"
          >
            <span>{dict.guidesPage.backLabel}</span>
            <ArrowRight className="flip-rtl h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
