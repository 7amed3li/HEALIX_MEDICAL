import "server-only";
import type { Locale } from "./config";
import type en from "@/content/locales/en.json";
import type enServices from "@/content/services/en.json";
import type enGuides from "@/content/guides/en.json";
import type { ServiceId } from "@/content/services";
import type { GuideId } from "@/content/guides";

export type Dictionary = typeof en;
export type ServiceContent = (typeof enServices)[keyof typeof enServices];
export type ServiceDictionary = Record<ServiceId, ServiceContent>;
export type GuideContent = (typeof enGuides)[keyof typeof enGuides];
export type GuideDictionary = Record<GuideId, GuideContent>;

/**
 * Per-facility page copy (content/facilities/<locale>.json), keyed by the
 * registry id from content/facilities.ts. `sourceNote` is present only for
 * facilities whose extra facts were verified on the facility's own official
 * website; it is present in all five locales for those ids and absent for
 * the rest, so the explicit type keeps it optional.
 */
export type FacilityContent = {
  metaTitle: string;
  metaDescription: string;
  intro: string;
  overview: string[];
  cta: string;
  /** Facility-specific framing for the connected-services block. Present
   * only where the facility's own official site documents highlighted
   * areas the linked HEALIX services match (liv-ulus); absent elsewhere,
   * where the shared dictionary text renders instead. */
  servicesNote?: string;
  /** Search-phrased questions answered from the same sourced facts as the
   * overview. Present in all five locales for a facility or in none. */
  faqs?: { q: string; a: string }[];
  sourceNote?: string;
};
export type FacilityDictionary = Record<string, FacilityContent>;

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  ar: () => import("@/content/locales/ar.json").then((m) => m.default as Dictionary),
  en: () => import("@/content/locales/en.json").then((m) => m.default as Dictionary),
  fr: () => import("@/content/locales/fr.json").then((m) => m.default as Dictionary),
  ru: () => import("@/content/locales/ru.json").then((m) => m.default as Dictionary),
  tr: () => import("@/content/locales/tr.json").then((m) => m.default as Dictionary),
};

const serviceDictionaries: Record<Locale, () => Promise<ServiceDictionary>> = {
  ar: () => import("@/content/services/ar.json").then((m) => m.default as ServiceDictionary),
  en: () => import("@/content/services/en.json").then((m) => m.default as ServiceDictionary),
  fr: () => import("@/content/services/fr.json").then((m) => m.default as ServiceDictionary),
  ru: () => import("@/content/services/ru.json").then((m) => m.default as ServiceDictionary),
  tr: () => import("@/content/services/tr.json").then((m) => m.default as ServiceDictionary),
};

const guideDictionaries: Record<Locale, () => Promise<GuideDictionary>> = {
  ar: () => import("@/content/guides/ar.json").then((m) => m.default as GuideDictionary),
  en: () => import("@/content/guides/en.json").then((m) => m.default as GuideDictionary),
  fr: () => import("@/content/guides/fr.json").then((m) => m.default as GuideDictionary),
  ru: () => import("@/content/guides/ru.json").then((m) => m.default as GuideDictionary),
  tr: () => import("@/content/guides/tr.json").then((m) => m.default as GuideDictionary),
};

const facilityDictionaries: Record<Locale, () => Promise<FacilityDictionary>> = {
  ar: () => import("@/content/facilities/ar.json").then((m) => m.default as FacilityDictionary),
  en: () => import("@/content/facilities/en.json").then((m) => m.default as FacilityDictionary),
  fr: () => import("@/content/facilities/fr.json").then((m) => m.default as FacilityDictionary),
  ru: () => import("@/content/facilities/ru.json").then((m) => m.default as FacilityDictionary),
  tr: () => import("@/content/facilities/tr.json").then((m) => m.default as FacilityDictionary),
};

export const getDictionary = (locale: Locale) => dictionaries[locale]();
export const getServiceDictionary = (locale: Locale) => serviceDictionaries[locale]();
export const getGuideDictionary = (locale: Locale) => guideDictionaries[locale]();
export const getFacilityDictionary = (locale: Locale) => facilityDictionaries[locale]();

export function getFacilityContent(dict: FacilityDictionary, facilityId: string) {
  return dict[facilityId];
}
