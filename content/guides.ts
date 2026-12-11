import type { Locale } from "@/lib/i18n/config";

/**
 * Stable guide registry.
 *
 * - `id` is permanent and must never change (it keys translations and routing).
 * - `slugs` may differ per locale. Slugs are ASCII on purpose so URLs stay readable when shared.
 * - Guides are informational explainers (transplant law, living-donor rules,
 *   ethics-commission review). They make no clinical or legal decision and
 *   promise no outcome; every guide text carries its own disclaimer.
 *
 * Guide texts live in `content/guides/<locale>.json`, keyed by `id`.
 */
export const GUIDE_IDS = [
  "transplant-law-foreign-patients",
  "who-can-be-a-living-donor",
  "ethics-commission-documents-approval",
  "documents-tunisian-patients",
  "documents-algerian-patients",
  "documents-moroccan-patients",
  "documents-libyan-patients",
  "documents-comparison-maghreb",
  "endocrinology-treatment-turkey",
  "urology-prostate-treatment-turkey",
  "kidney-transplant-turkey",
  "liver-transplant-turkey",
  "renal-artery-stenosis-turkey",
  "hematology-bone-marrow-transplant-turkey",
  "cardiology-treatment-turkey",
  "oncology-cancer-treatment-turkey",
  "orthopedic-surgery-turkey",
  "neurosurgery-turkey",
  "gastroenterology-treatment-turkey",
  "parkinsons-disease-treatment-turkey",
  "rehabilitation-physiotherapy-turkey",
  "documents-iraqi-patients",
  "documents-saudi-gulf-patients",
  "documents-egyptian-patients",
] as const;

export type GuideId = (typeof GUIDE_IDS)[number];

export type GuideDefinition = {
  id: GuideId;
  slugs: Record<Locale, string>;
  /**
   * Locales this guide is actually published in. Absent means all locales.
   * Country guides written for one language audience (Iraq, Saudi/Gulf,
   * Egypt, in Arabic) publish in that locale only: no fallback text, no
   * hreflang to pages that do not exist.
   */
  locales?: readonly Locale[];
};

export function guideLocales(guide: GuideDefinition): readonly Locale[] {
  return guide.locales ?? ["ar", "en", "fr", "ru", "tr"];
}

export function guideInLocale(guide: GuideDefinition, locale: Locale): boolean {
  return guideLocales(guide).includes(locale);
}

export const guides: GuideDefinition[] = [
  {
    id: "transplant-law-foreign-patients",
    slugs: {
      ar: "transplant-law-foreign-patients",
      en: "transplant-law-foreign-patients",
      fr: "loi-transplantation-patients-etrangers",
      ru: "zakon-o-transplantatsii-dlya-inostrantsev",
      tr: "yabanci-hastalar-icin-organ-nakli-hukuku",
    },
  },
  {
    id: "who-can-be-a-living-donor",
    slugs: {
      ar: "who-can-be-a-living-donor",
      en: "who-can-be-a-living-donor",
      fr: "qui-peut-etre-donneur-vivant",
      ru: "kto-mozhet-byt-zhivym-donorom",
      tr: "kimler-canli-verici-olabilir",
    },
  },
  {
    id: "ethics-commission-documents-approval",
    slugs: {
      ar: "ethics-commission-documents-approval",
      en: "ethics-commission-documents-approval",
      fr: "commission-ethique-documents-approbation",
      ru: "komissiya-po-etike-dokumenty-odobrenie",
      tr: "etik-komisyonu-belgeleri-ve-onay",
    },
  },
  {
    id: "documents-tunisian-patients",
    slugs: {
      ar: "documents-tunisian-patients",
      en: "documents-tunisian-patients",
      fr: "documents-patients-tunisiens",
      ru: "dokumenty-dlya-tunisskikh-patsientov",
      tr: "tunuslu-hastalar-icin-belgeler",
    },
  },
  {
    id: "documents-algerian-patients",
    slugs: {
      ar: "documents-algerian-patients",
      en: "documents-algerian-patients",
      fr: "documents-patients-algeriens",
      ru: "dokumenty-dlya-alzhirskikh-patsientov",
      tr: "cezayirli-hastalar-icin-belgeler",
    },
  },
  {
    id: "documents-moroccan-patients",
    slugs: {
      ar: "documents-moroccan-patients",
      en: "documents-moroccan-patients",
      fr: "documents-patients-marocains",
      ru: "dokumenty-dlya-marokkanskikh-patsientov",
      tr: "fasli-hastalar-icin-belgeler",
    },
  },
  {
    id: "documents-libyan-patients",
    slugs: {
      ar: "documents-libyan-patients",
      en: "documents-libyan-patients",
      fr: "documents-patients-libyens",
      ru: "dokumenty-dlya-liviyskikh-patsientov",
      tr: "libyali-hastalar-icin-belgeler",
    },
  },
  {
    id: "documents-comparison-maghreb",
    slugs: {
      ar: "documents-comparison-maghreb",
      en: "documents-comparison-maghreb",
      fr: "comparaison-documents-maghreb",
      ru: "sravnenie-dokumentov-magriba",
      tr: "magrip-ulkeleri-belge-karsilastirmasi",
    },
  },
  {
    id: "endocrinology-treatment-turkey",
    slugs: {
      ar: "endocrinology-treatment-turkey",
      en: "endocrinology-treatment-turkey",
      fr: "traitement-endocrinologie-turquie",
      ru: "lechenie-endokrinologii-v-turtsii",
      tr: "turkiyede-endokrinoloji-tedavisi",
    },
  },
  {
    id: "urology-prostate-treatment-turkey",
    slugs: {
      ar: "urology-prostate-treatment-turkey",
      en: "urology-prostate-treatment-turkey",
      fr: "urologie-prostate-traitement-turquie",
      ru: "urologiya-i-prostata-lechenie-v-turtsii",
      tr: "turkiyede-uroloji-ve-prostat-tedavisi",
    },
  },
  {
    id: "kidney-transplant-turkey",
    slugs: {
      ar: "kidney-transplant-turkey",
      en: "kidney-transplant-turkey",
      fr: "greffe-du-rein-turquie",
      ru: "peresadka-pochki-v-turtsii",
      tr: "turkiyede-bobrek-nakli",
    },
  },
  {
    id: "liver-transplant-turkey",
    slugs: {
      ar: "liver-transplant-turkey",
      en: "liver-transplant-turkey",
      fr: "greffe-du-foie-turquie",
      ru: "peresadka-pecheni-v-turtsii",
      tr: "turkiyede-karaciger-nakli",
    },
  },
  {
    id: "renal-artery-stenosis-turkey",
    slugs: {
      ar: "renal-artery-stenosis-turkey",
      en: "renal-artery-stenosis-turkey",
      fr: "stenose-artere-renale-turquie",
      ru: "stenoz-pochechnoy-arterii-v-turtsii",
      tr: "turkiyede-bobrek-atardamar-darligi",
    },
  },
  {
    id: "hematology-bone-marrow-transplant-turkey",
    slugs: {
      ar: "hematology-bone-marrow-transplant-turkey",
      en: "hematology-bone-marrow-transplant-turkey",
      fr: "hematologie-greffe-moelle-osseuse-turquie",
      ru: "gematologiya-i-transplantatsiya-kostnogo-mozga-v-turtsii",
      tr: "turkiyede-hematoloji-ve-kemik-iligi-nakli",
    },
  },
  {
    id: "cardiology-treatment-turkey",
    slugs: {
      ar: "cardiology-treatment-turkey",
      en: "cardiology-treatment-turkey",
      fr: "cardiologie-traitement-turquie",
      ru: "kardiologiya-i-lechenie-serdtsa-v-turtsii",
      tr: "turkiyede-kardiyoloji-ve-kalp-tedavisi",
    },
  },
  {
    id: "oncology-cancer-treatment-turkey",
    slugs: {
      ar: "oncology-cancer-treatment-turkey",
      en: "oncology-cancer-treatment-turkey",
      fr: "oncologie-traitement-cancer-turquie",
      ru: "onkologiya-i-lechenie-raka-v-turtsii",
      tr: "turkiyede-onkoloji-ve-kanser-tedavisi",
    },
  },
  {
    id: "orthopedic-surgery-turkey",
    slugs: {
      ar: "orthopedic-surgery-turkey",
      en: "orthopedic-surgery-turkey",
      fr: "chirurgie-orthopedique-turquie",
      ru: "ortopedicheskaya-khirurgiya-v-turtsii",
      tr: "turkiyede-ortopedik-cerrahi",
    },
  },
  {
    id: "neurosurgery-turkey",
    slugs: {
      ar: "neurosurgery-turkey",
      en: "neurosurgery-turkey",
      fr: "neurochirurgie-turquie",
      ru: "neyrokhirurgiya-v-turtsii",
      tr: "turkiyede-beyin-ve-sinir-cerrahisi",
    },
  },
  {
    id: "gastroenterology-treatment-turkey",
    slugs: {
      ar: "gastroenterology-treatment-turkey",
      en: "gastroenterology-treatment-turkey",
      fr: "gastroenterologie-traitement-turquie",
      ru: "gastroenterologiya-i-lechenie-v-turtsii",
      tr: "turkiyede-gastroenteroloji-tedavisi",
    },
  },
  {
    id: "parkinsons-disease-treatment-turkey",
    slugs: {
      ar: "parkinsons-disease-treatment-turkey",
      en: "parkinsons-disease-treatment-turkey",
      fr: "maladie-de-parkinson-traitement-turquie",
      ru: "lechenie-bolezni-parkinsona-v-turtsii",
      tr: "turkiyede-parkinson-hastaligi-tedavisi",
    },
  },
  {
    id: "rehabilitation-physiotherapy-turkey",
    slugs: {
      ar: "rehabilitation-physiotherapy-turkey",
      en: "rehabilitation-physiotherapy-turkey",
      fr: "reeducation-physiotherapie-turquie",
      ru: "reabilitatsiya-i-fizioterapiya-v-turtsii",
      tr: "turkiyede-rehabilitasyon-ve-fizyoterapi",
    },
  },
  {
    id: "documents-iraqi-patients",
    locales: ["ar"],
    slugs: {
      ar: "documents-iraqi-patients",
      en: "documents-iraqi-patients",
      fr: "documents-iraqi-patients",
      ru: "documents-iraqi-patients",
      tr: "documents-iraqi-patients",
    },
  },
  {
    id: "documents-saudi-gulf-patients",
    locales: ["ar"],
    slugs: {
      ar: "documents-saudi-gulf-patients",
      en: "documents-saudi-gulf-patients",
      fr: "documents-saudi-gulf-patients",
      ru: "documents-saudi-gulf-patients",
      tr: "documents-saudi-gulf-patients",
    },
  },
  {
    id: "documents-egyptian-patients",
    locales: ["ar"],
    slugs: {
      ar: "documents-egyptian-patients",
      en: "documents-egyptian-patients",
      fr: "documents-egyptian-patients",
      ru: "documents-egyptian-patients",
      tr: "documents-egyptian-patients",
    },
  },
];

export function getGuideBySlug(locale: Locale, slug: string) {
  return guides.find((g) => g.slugs[locale] === slug && guideInLocale(g, locale));
}

export function getGuideById(id: GuideId) {
  return guides.find((g) => g.id === id)!;
}

/** Finds a guide by a slug in ANY locale (used by the language switcher). */
export function findGuideByAnySlug(slug: string) {
  return guides.find((g) => Object.values(g.slugs).includes(slug));
}
