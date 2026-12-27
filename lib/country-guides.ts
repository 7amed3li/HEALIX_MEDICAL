import type { Locale } from "@/lib/i18n/config";
import type { GuideId } from "@/content/guides";

/** Country named by each country guide, in every site language. Used to
 *  prefill the WhatsApp message and the embedded enquiry form so the
 *  visitor never retypes their country or the guide context. */
export const COUNTRY_GUIDE_COUNTRIES: Partial<Record<GuideId, Record<Locale, string>>> = {
  "documents-tunisian-patients": { ar: "تونس", en: "Tunisia", fr: "Tunisie", ru: "Тунис", tr: "Tunus" },
  "documents-algerian-patients": { ar: "الجزائر", en: "Algeria", fr: "Algérie", ru: "Алжир", tr: "Cezayir" },
  "documents-moroccan-patients": { ar: "المغرب", en: "Morocco", fr: "Maroc", ru: "Марокко", tr: "Fas" },
  "documents-libyan-patients": { ar: "ليبيا", en: "Libya", fr: "Libye", ru: "Ливия", tr: "Libya" },
  "documents-iraqi-patients": { ar: "العراق", en: "Iraq", fr: "Irak", ru: "Ирак", tr: "Irak" },
  "documents-saudi-gulf-patients": {
    ar: "السعودية ودول الخليج",
    en: "Saudi Arabia and the Gulf",
    fr: "Arabie saoudite et Golfe",
    ru: "Саудовская Аравия и страны Залива",
    tr: "Suudi Arabistan ve Körfez ülkeleri",
  },
  "documents-egyptian-patients": { ar: "مصر", en: "Egypt", fr: "Égypte", ru: "Египет", tr: "Mısır" },
  "documents-jordanian-patients": { ar: "الأردن", en: "Jordan", fr: "Jordanie", ru: "Иордания", tr: "Ürdün" },
  "documents-syrian-patients": { ar: "سوريا", en: "Syria", fr: "Syrie", ru: "Сирия", tr: "Suriye" },
  "documents-yemeni-patients": { ar: "اليمن", en: "Yemen", fr: "Yémen", ru: "Йемен", tr: "Yemen" },
  "documents-sudanese-patients": { ar: "السودان", en: "Sudan", fr: "Soudan", ru: "Судан", tr: "Sudan" },
  "documents-palestinian-patients": { ar: "فلسطين", en: "Palestine", fr: "Palestine", ru: "Палестина", tr: "Filistin" },
  "documents-emirati-patients": {
    ar: "الإمارات العربية المتحدة",
    en: "United Arab Emirates",
    fr: "Émirats arabes unis",
    ru: "Объединённые Арабские Эмираты",
    tr: "Birleşik Arap Emirlikleri",
  },
  "documents-kuwaiti-patients": { ar: "الكويت", en: "Kuwait", fr: "Koweït", ru: "Кувейт", tr: "Kuveyt" },
  "documents-lebanese-patients": { ar: "لبنان", en: "Lebanon", fr: "Liban", ru: "Ливан", tr: "Lübnan" },
  "documents-qatari-patients": { ar: "قطر", en: "Qatar", fr: "Qatar", ru: "Катар", tr: "Katar" },
  "documents-omani-patients": { ar: "عُمان", en: "Oman", fr: "Oman", ru: "Оман", tr: "Umman" },
  "documents-bahraini-patients": { ar: "البحرين", en: "Bahrain", fr: "Bahreïn", ru: "Бахрейн", tr: "Bahreyn" },
};

export function countryGuideCountry(id: GuideId, locale: Locale): string | null {
  return COUNTRY_GUIDE_COUNTRIES[id]?.[locale] ?? null;
}

/** Dialling code shown as the form placeholder on each country guide, so
 *  the example matches the visitor's own country. The Saudi and Gulf
 *  guide covers several countries, so it keeps the generic placeholder. */
export const COUNTRY_GUIDE_DIAL_CODES: Partial<Record<GuideId, string>> = {
  "documents-tunisian-patients": "+216",
  "documents-algerian-patients": "+213",
  "documents-moroccan-patients": "+212",
  "documents-libyan-patients": "+218",
  "documents-iraqi-patients": "+964",
  "documents-egyptian-patients": "+20",
  "documents-jordanian-patients": "+962",
  "documents-syrian-patients": "+963",
  "documents-yemeni-patients": "+967",
  "documents-sudanese-patients": "+249",
  "documents-palestinian-patients": "+970",
  "documents-emirati-patients": "+971",
  "documents-kuwaiti-patients": "+965",
  "documents-lebanese-patients": "+961",
  "documents-qatari-patients": "+974",
  "documents-omani-patients": "+968",
  "documents-bahraini-patients": "+973",
};

export function countryGuideDialCode(id: GuideId): string | null {
  return COUNTRY_GUIDE_DIAL_CODES[id] ?? null;
}
