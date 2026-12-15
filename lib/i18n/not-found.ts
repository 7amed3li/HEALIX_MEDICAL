import type { Locale } from "@/lib/i18n/config";

/**
 * Strings for the 404 pages. Kept in one place because the two not-found
 * boundaries (app/global-not-found.tsx for unmatched routes and
 * app/[locale]/not-found.tsx for notFound() calls) render outside the
 * dictionary flow: neither receives the locale as a prop, so both derive
 * it from the URL pathname. Wording mirrors content/locales/*.json
 * (notFound + nav.guides) exactly; update both together.
 */
export const notFoundStrings: Record<
  Locale,
  { title: string; text: string; back: string; guides: string }
> = {
  ar: {
    title: "الصفحة غير موجودة",
    text: "الصفحة التي تبحث عنها غير متوفرة أو تم نقلها.",
    back: "العودة إلى الرئيسية",
    guides: "الأدلة",
  },
  en: {
    title: "Page not found",
    text: "The page you are looking for does not exist or has moved.",
    back: "Back to home",
    guides: "Guides",
  },
  tr: {
    title: "Sayfa bulunamadı",
    text: "Aradığınız sayfa mevcut değil veya taşınmış olabilir.",
    back: "Ana sayfaya dön",
    guides: "Rehberler",
  },
  fr: {
    title: "Page introuvable",
    text: "La page que vous recherchez n’existe pas ou a été déplacée.",
    back: "Retour à l’accueil",
    guides: "Guides",
  },
  ru: {
    title: "Страница не найдена",
    text: "Страница, которую вы ищете, не существует или была перемещена.",
    back: "На главную",
    guides: "Руководства",
  },
};

export function localeFromPathname(pathname: string): Locale {
  const first = pathname.split("/").filter(Boolean)[0];
  return first in notFoundStrings ? (first as Locale) : "en";
}
