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
  "neurology-treatment-turkey",
  "gastroenterology-treatment-turkey",
  "parkinsons-disease-treatment-turkey",
  "rehabilitation-physiotherapy-turkey",
  "documents-iraqi-patients",
  "documents-saudi-gulf-patients",
  "documents-egyptian-patients",
  "documents-jordanian-patients",
  "documents-syrian-patients",
  "documents-yemeni-patients",
  "documents-sudanese-patients",
  "documents-palestinian-patients",
  "documents-emirati-patients",
  "documents-kuwaiti-patients",
  "documents-lebanese-patients",
  "documents-qatari-patients",
  "documents-omani-patients",
  "documents-bahraini-patients",
  "documents-before-treatment-turkey",
  "medical-visa-turkey",
  "patient-companion-approval-steps-turkey",
] as const;

export type GuideId = (typeof GUIDE_IDS)[number];

export type GuideDefinition = {
  id: GuideId;
  slugs: Record<Locale, string>;
  /**
   * Locales this guide is actually published in. Absent means all locales:
   * every guide ships in all five languages, each written for that
   * language's readers, never fallback text.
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
    id: "neurology-treatment-turkey",
    slugs: {
      ar: "neurology-treatment-turkey",
      en: "neurology-treatment-turkey",
      fr: "neurologie-traitement-turquie",
      ru: "nevrologiya-i-lechenie-v-turtsii",
      tr: "turkiyede-noroloji-tedavisi",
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
    slugs: {
      ar: "documents-iraqi-patients",
      en: "documents-iraqi-patients",
      fr: "documents-patients-irakiens",
      ru: "dokumenty-dlya-irakskikh-patsientov",
      tr: "irakli-hastalar-icin-belgeler",
    },
  },
  {
    id: "documents-saudi-gulf-patients",
    slugs: {
      ar: "documents-saudi-gulf-patients",
      en: "documents-saudi-gulf-patients",
      fr: "documents-patients-saoudiens-golfe",
      ru: "dokumenty-patsientov-saudovskoy-aravii-i-zaliva",
      tr: "suudi-ve-korfez-hastalari-icin-belgeler",
    },
  },
  {
    id: "documents-egyptian-patients",
    slugs: {
      ar: "documents-egyptian-patients",
      en: "documents-egyptian-patients",
      fr: "documents-patients-egyptiens",
      ru: "dokumenty-dlya-egipetskikh-patsientov",
      tr: "misirli-hastalar-icin-belgeler",
    },
  },
  {
    id: "documents-jordanian-patients",
    slugs: {
      ar: "documents-jordanian-patients",
      en: "documents-jordanian-patients",
      fr: "documents-patients-jordaniens",
      ru: "dokumenty-dlya-iordanskikh-patsientov",
      tr: "urdunlu-hastalar-icin-belgeler",
    },
  },
  {
    id: "documents-syrian-patients",
    slugs: {
      ar: "documents-syrian-patients",
      en: "documents-syrian-patients",
      fr: "documents-patients-syriens",
      ru: "dokumenty-dlya-siriyskikh-patsientov",
      tr: "suriyeli-hastalar-icin-belgeler",
    },
  },
  {
    id: "documents-yemeni-patients",
    slugs: {
      ar: "documents-yemeni-patients",
      en: "documents-yemeni-patients",
      fr: "documents-patients-yemenites",
      ru: "dokumenty-dlya-yemenskikh-patsientov",
      tr: "yemenli-hastalar-icin-belgeler",
    },
  },
  {
    id: "documents-sudanese-patients",
    slugs: {
      ar: "documents-sudanese-patients",
      en: "documents-sudanese-patients",
      fr: "documents-patients-soudanais",
      ru: "dokumenty-dlya-sudanskikh-patsientov",
      tr: "sudanli-hastalar-icin-belgeler",
    },
  },
  {
    id: "documents-palestinian-patients",
    slugs: {
      ar: "documents-palestinian-patients",
      en: "documents-palestinian-patients",
      fr: "documents-patients-palestiniens",
      ru: "dokumenty-dlya-palestinskikh-patsientov",
      tr: "filistinli-hastalar-icin-belgeler",
    },
  },
  {
    id: "documents-emirati-patients",
    slugs: {
      ar: "documents-emirati-patients",
      en: "documents-emirati-patients",
      fr: "documents-patients-emiratis",
      ru: "dokumenty-dlya-patsientov-oae",
      tr: "bae-hastalari-icin-belgeler",
    },
  },
  {
    id: "documents-kuwaiti-patients",
    slugs: {
      ar: "documents-kuwaiti-patients",
      en: "documents-kuwaiti-patients",
      fr: "documents-patients-koweitiens",
      ru: "dokumenty-dlya-kuveytskikh-patsientov",
      tr: "kuveytli-hastalar-icin-belgeler",
    },
  },
  {
    id: "documents-lebanese-patients",
    slugs: {
      ar: "documents-lebanese-patients",
      en: "documents-lebanese-patients",
      fr: "documents-patients-libanais",
      ru: "dokumenty-dlya-livanskikh-patsientov",
      tr: "lubnanli-hastalar-icin-belgeler",
    },
  },
  {
    id: "documents-qatari-patients",
    slugs: {
      ar: "documents-qatari-patients",
      en: "documents-qatari-patients",
      fr: "documents-patients-qataris",
      ru: "dokumenty-dlya-katarskikh-patsientov",
      tr: "katarli-hastalar-icin-belgeler",
    },
  },
  {
    id: "documents-omani-patients",
    slugs: {
      ar: "documents-omani-patients",
      en: "documents-omani-patients",
      fr: "documents-patients-omanais",
      ru: "dokumenty-dlya-omanskikh-patsientov",
      tr: "ummanli-hastalar-icin-belgeler",
    },
  },
  {
    id: "documents-bahraini-patients",
    slugs: {
      ar: "documents-bahraini-patients",
      en: "documents-bahraini-patients",
      fr: "documents-patients-bahreinis",
      ru: "dokumenty-dlya-bakhreynskikh-patsientov",
      tr: "bahreynli-hastalar-icin-belgeler",
    },
  },
  {
    id: "documents-before-treatment-turkey",
    slugs: { ar: "documents-before-treatment-turkey", en: "documents-before-treatment-turkey", fr: "documents-avant-soins-turquie", ru: "dokumenty-pered-lecheniem-v-turtsii", tr: "turkiyede-tedavi-oncesi-belgeler" },
  },
  {
    id: "medical-visa-turkey",
    slugs: { ar: "medical-visa-turkey", en: "medical-visa-turkey", fr: "visa-medical-turquie", ru: "meditsinskaya-viza-v-turtsiyu", tr: "turkiye-tibbi-vize" },
  },
  {
    id: "patient-companion-approval-steps-turkey",
    slugs: { ar: "patient-companion-approval-steps-turkey", en: "patient-companion-approval-steps-turkey", fr: "accompagnant-patient-etapes-approbation-turquie", ru: "soprovozhdayushchiy-patsienta-etapy-odobreniya-turtsiya", tr: "hasta-refakatcisi-ve-onay-adimlari-turkiye" },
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
