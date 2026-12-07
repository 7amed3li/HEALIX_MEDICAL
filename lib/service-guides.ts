import type { GuideId } from "@/content/guides";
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
  ],
  "kidney-transplantation": [
    "who-can-be-a-living-donor",
    "transplant-law-foreign-patients",
    "ethics-commission-documents-approval",
    "kidney-transplant-turkey",
    "liver-transplant-turkey",
  ],
  "parkinsons-disease": ["parkinsons-disease-treatment-turkey"],
  "orthopedic-surgery": ["orthopedic-surgery-turkey"],
  neurosurgery: ["neurosurgery-turkey"],
  "urology-prostate": ["urology-prostate-treatment-turkey"],
  endocrinology: ["endocrinology-treatment-turkey"],
  gastroenterology: ["gastroenterology-treatment-turkey"],
  oncology: ["oncology-cancer-treatment-turkey"],
  cardiology: ["renal-artery-stenosis-turkey", "cardiology-treatment-turkey"],
  "rehabilitation-physiotherapy": ["rehabilitation-physiotherapy-turkey"],
  hematology: ["hematology-bone-marrow-transplant-turkey"],
};
