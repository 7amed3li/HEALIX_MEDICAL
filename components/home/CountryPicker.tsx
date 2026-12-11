import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { guidePath } from "@/lib/i18n/routes";
import type { GuideId } from "@/content/guides";

/**
 * Arabic-only country picker: "من أي بلد أنت؟" linking each Arabic-speaking
 * patient to the guide written for their country (visa by age, documents,
 * donor papers, cost factors in their own phrasing). Renders nothing in
 * other locales, where these guides are not published.
 */
const COUNTRIES: { id: GuideId; label: string; text: string }[] = [
  {
    id: "documents-iraqi-patients",
    label: "العراق",
    text: "التأشيرة بحسب السن للمريض والمتبرع والمرافق، وأوراق القرابة، وخطوات القلب والأورام والزراعة.",
  },
  {
    id: "documents-saudi-gulf-patients",
    label: "السعودية والخليج",
    text: "إعفاء التأشيرة، والحالات المعقدة والرأي الثاني، وما ترسله من تقارير قبل السفر.",
  },
  {
    id: "documents-egyptian-patients",
    label: "مصر",
    text: "التأشيرة بحسب السن والشروط، ومتى تكون تركيا خياراً منطقياً لحالتك.",
  },
  {
    id: "documents-libyan-patients",
    label: "ليبيا",
    text: "التأشيرة بحسب السن، وكتيب العائلة، وتصديق الوثائق وترجمتها.",
  },
  {
    id: "documents-algerian-patients",
    label: "الجزائر",
    text: "التأشيرة بحسب السن، وأوراق ملف الزراعة، والأبوستيل والترجمة.",
  },
  {
    id: "documents-moroccan-patients",
    label: "المغرب",
    text: "الدخول من دون تأشيرة، وأوراق القرابة، وخطوات المراجعة في تركيا.",
  },
  {
    id: "documents-tunisian-patients",
    label: "تونس",
    text: "الدخول من دون تأشيرة، وأوراق القرابة، والأبوستيل والترجمة المحلفة.",
  },
  {
    id: "documents-comparison-maghreb",
    label: "مقارنة المغرب العربي",
    text: "الفروق بين الجزائر وليبيا والمغرب وتونس في التأشيرة والوثائق والتصديق.",
  },
];

export function CountryPicker({ locale }: { locale: Locale }) {
  if (locale !== "ar") return null;
  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold text-navy sm:text-4xl">
            من أي بلد أنت؟
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate">
            قواعد التأشيرة وأوراق إثبات القرابة تختلف من بلد إلى بلد. اختر
            بلدك لتقرأ الدليل المكتوب لك: ما تحتاجه قبل السفر، وما يجهزه
            المتبرع والمرافق، وكيف تفهم عوامل التكلفة قبل أن تدفع شيئاً.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COUNTRIES.map((country) => (
            <Link
              key={country.id}
              href={guidePath(locale, country.id)}
              className="group rounded-2xl border border-line-soft bg-white p-5 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-bright/40 hover:shadow-lift"
            >
              <span className="flex items-center justify-between gap-2 text-base font-semibold text-navy group-hover:text-action">
                {country.label}
                <ArrowRight
                  className="flip-rtl h-4 w-4 shrink-0 text-action"
                  aria-hidden="true"
                />
              </span>
              <span className="mt-2 block text-[13px] leading-relaxed text-slate">
                {country.text}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
