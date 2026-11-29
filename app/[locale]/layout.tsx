import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Inter, Noto_Sans_Arabic, Noto_Kufi_Arabic, Playfair_Display } from "next/font/google";
import "../globals.css";
import { isLocale, localeConfig, locales } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { siteConfig } from "@/lib/config/site";
import { organizationJsonLd } from "@/lib/seo/jsonld";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { SmoothScrollProvider } from "@/components/ui/SmoothScrollProvider";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { Analytics } from "@vercel/analytics/next";
import { ClickTracker } from "@/components/ui/ClickTracker";

const inter = Inter({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

const notoSansArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: false,
  variable: "--font-noto-arabic",
});

/* Editorial display serif for Latin / Cyrillic headlines (premium concierge voice) */
const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["600", "700"],
  display: "swap",
  preload: false,
  variable: "--font-playfair",
});

/* Refined Arabic display face for Arabic headlines */
const notoKufiArabic = Noto_Kufi_Arabic({
  subsets: ["arabic"],
  weight: ["600", "700"],
  display: "swap",
  preload: false,
  variable: "--font-kufi-arabic",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.brand} – International Patient Coordination`,
    template: `%s | ${siteConfig.brand}`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  verification: {
    other: {
      "naver-site-verification": "7b30034e4f908b1e2d560f72a53a4910e4d4a23f",
      "yandex-verification": "2379258c310b3ef8",
    },
  },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleRootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const cfg = localeConfig[locale];
  const dict = await getDictionary(locale);
  const jsonLd = organizationJsonLd(locale, dict.meta.defaultDescription);

  return (
    <html
      lang={cfg.htmlLang}
      dir={cfg.dir}
      className={
        locale === "ar"
          ? `${notoSansArabic.variable} ${notoKufiArabic.variable} ${inter.variable}`
          : `${inter.variable} ${playfair.variable}`
      }
    >
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
        >
          {dict.a11y.skipToContent}
        </a>
        <MotionProvider>
          <SmoothScrollProvider>
            <Header locale={locale} dict={dict} />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer locale={locale} dict={dict} />
            <FloatingWhatsApp locale={locale} />
          </SmoothScrollProvider>
        </MotionProvider>
        <Analytics />
        <ClickTracker />
      </body>
    </html>
  );
}
