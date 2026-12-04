import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { pagePath } from "@/lib/i18n/routes";
import { BdiText } from "@/components/ui/BdiText";

type Props = {
  locale: Locale;
  text: string;
  label: string;
};

/**
 * Slim pointer band to the brand page: visitors who arrive under the
 * transliterated brand name (Arabic «هيليكس» in particular) get one clear
 * route to the official brand-verification page.
 */
export function BrandPageLink({ locale, text, label }: Props) {
  return (
    <section className="bg-white pb-14 sm:pb-20">
      <div className="container-page">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-[1.5rem] border border-line-soft bg-mist-soft px-7 py-6">
          <p className="text-base font-semibold text-navy">
            <BdiText text={text} />
          </p>
          <Link
            href={pagePath(locale, "brand")}
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-action transition-colors hover:text-action-hover"
          >
            <span className="underline decoration-brand-red/70 decoration-2 underline-offset-8">
              {label}
            </span>
            <ArrowRight
              className="flip-rtl h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
