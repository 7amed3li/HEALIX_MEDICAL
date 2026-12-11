import type { GuideId } from "@/content/guides";

/** Arabic-only country guides, linked from every Arabic service page. The
 * strip and JSON-LD filter them out in locales they are not published in. */
const COUNTRY_GUIDES: GuideId[] = [
  "documents-iraqi-patients",
  "documents-saudi-gulf-patients",
  "documents-egyptian-patients",
];
import type { ServiceId } from "@/content/services";

/**
 * Which guides belong to which service.
 *
 * One map drives both surfaces that connect a service to its guides:
 * the Service JSON-LD `isRelatedTo` citations and the visible
 * related-guides strip on the service page (and the matching strip on
 * facility pages, which reuse the transplant set). A service with an
 * empty list renders no strip and emits no guide citations.
 *
 * Order inside each list is reading order for the patient.
 */
export const SERVICE_RELATED_GUIDES: Record<ServiceId, GuideId[]> = {
  "liver-transplantation": [
    "who-can-be-a-living-donor",
    "transplant-law-foreign-patients",
    "ethics-commission-documents-approval",
    "kidney-transplant-turkey",
    "liver-transplant-turkey",
    ...COUNTRY_GUIDES,
  ],
  "kidney-transplantation": [
    "who-can-be-a-living-donor",
    "transplant-law-foreign-patients",
    "ethics-commission-documents-approval",
    "kidney-transplant-turkey",
    "liver-transplant-turkey",
    ...COUNTRY_GUIDES,
  ],
  "parkinsons-disease": ["parkinsons-disease-treatment-turkey", ...COUNTRY_GUIDES],
  "orthopedic-surgery": ["orthopedic-surgery-turkey", ...COUNTRY_GUIDES],
  neurosurgery: ["neurosurgery-turkey", ...COUNTRY_GUIDES],
  "urology-prostate": ["urology-prostate-treatment-turkey", ...COUNTRY_GUIDES],
  endocrinology: ["endocrinology-treatment-turkey", ...COUNTRY_GUIDES],
  gastroenterology: ["gastroenterology-treatment-turkey", ...COUNTRY_GUIDES],
  oncology: ["oncology-cancer-treatment-turkey", ...COUNTRY_GUIDES],
  cardiology: ["renal-artery-stenosis-turkey", "cardiology-treatment-turkey", ...COUNTRY_GUIDES],
  "rehabilitation-physiotherapy": ["rehabilitation-physiotherapy-turkey", ...COUNTRY_GUIDES],
  hematology: ["hematology-bone-marrow-transplant-turkey", ...COUNTRY_GUIDES],
};
