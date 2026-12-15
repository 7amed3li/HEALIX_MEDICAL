"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { localeFromPathname, notFoundStrings } from "@/lib/i18n/not-found";

/**
 * 404 inside a locale segment (notFound() calls, e.g. an unknown guide
 * slug). This boundary receives no props, so the locale is read from the
 * URL instead of always falling back to English.
 */
export default function NotFound() {
  const pathname = usePathname() ?? "/";
  const locale = localeFromPathname(pathname);
  const strings = notFoundStrings[locale];

  useEffect(() => {
    document.title = `${strings.title} | HEALIX MEDICAL`;
  }, [strings.title]);

  return (
    <div className="container-page flex flex-1 flex-col items-center justify-center py-24 text-center">
      <p className="display-type text-6xl font-semibold text-action">404</p>
      <h1 className="mt-4 text-3xl font-semibold text-navy sm:text-4xl">{strings.title}</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-slate">{strings.text}</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link href={`/${locale}`} className="btn-primary min-h-11 px-6 py-2.5 text-sm">
          {strings.back}
        </Link>
        <Link href={`/${locale}/guides`} className="btn-ghost min-h-11 px-6 py-2.5 text-sm">
          {strings.guides}
        </Link>
      </div>
    </div>
  );
}
