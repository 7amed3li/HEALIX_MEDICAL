import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { GuideDictionary } from "@/lib/i18n/dictionaries";
import { getGuideById, guideInLocale, type GuideId } from "@/content/guides";
import { guidePath, pagePath } from "@/lib/i18n/routes";
import { GuideIcon } from "./GuideIcon";

type Props = {
  locale: Locale;
  guideIds: GuideId[];
  guideDict: GuideDictionary;
  title: string;
  allGuidesLabel: string;
};

/**
 * Visible related-guides strip for service and facility pages.
 *
 * Mirrors the "Other guides" strip on guide pages: a ruled header row
 * (section label, red rule, hairline, link to the guides index) over a
 * two-column card grid. Each card is one link carrying the guide's own
 * name, so every anchor on the page is unique.
 */
export function RelatedGuidesStrip({
  locale,
  guideIds,
  guideDict,
  title,
  allGuidesLabel,
}: Props) {
  const visibleIds = guideIds.filter(
    (id) => guideInLocale(getGuideById(id), locale) && guideDict[id]
  );
  if (visibleIds.length === 0) return null;

  return (
    <div className="border-t border-line-soft pt-12">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
          {title}
        </h2>
        <span className="h-px w-10 bg-brand-red" aria-hidden="true" />
        <span className="h-px flex-1 bg-line-soft" aria-hidden="true" />
        <Link
          href={pagePath(locale, "guides")}
          className="inline-flex items-center gap-1 text-xs font-semibold text-action hover:text-action-hover"
        >
          <span>{allGuidesLabel}</span>
          <ArrowRight className="flip-rtl h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {visibleIds.map((id) => (
          <Link
            key={id}
            href={guidePath(locale, id)}
            className="group flex items-center gap-3 rounded-2xl border border-line-soft bg-white p-4 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-bright/40 hover:shadow-lift"
          >
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mist text-action transition-colors duration-300 group-hover:bg-navy group-hover:text-ice">
              <GuideIcon id={id} className="h-4 w-4" />
            </span>
            <span className="text-sm font-semibold text-navy group-hover:text-action">
              {guideDict[id].name}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
