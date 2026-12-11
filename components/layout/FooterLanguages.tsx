"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeConfig, locales, type Locale } from "@/lib/i18n/config";
import { useLocaleHref } from "./LocaleSwitcher";

/**
 * Footer language links point at the same page in the other language,
 * using the server-rendered hreflang alternates (see useLocaleHref),
 * not at that language's home page.
 */
export function FooterLanguages({ locale }: { locale: Locale }) {
  const pathname = usePathname() || `/${locale}`;
  const localeHref = useLocaleHref(pathname);

  return (
    <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2.5 text-sm text-white/80 sm:block sm:space-y-2.5">
      {locales.map((loc) => {
        const cfg = localeConfig[loc];
        return (
          <li key={loc}>
            <Link
              href={localeHref(loc)}
              hrefLang={cfg.htmlLang}
              lang={cfg.htmlLang}
              dir={cfg.dir}
              aria-current={loc === locale ? "page" : undefined}
              className={`transition-colors duration-300 hover:text-ice-soft ${
                loc === locale ? "font-semibold text-white" : ""
              }`}
            >
              {cfg.nativeName}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
