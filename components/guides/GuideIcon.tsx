import { Accessibility, Activity, Bone, Brain, ClipboardList, Droplets, FileText, Heart, HeartPulse, Ribbon, Scale, Stethoscope, Users } from "lucide-react";
import type { GuideId } from "@/content/guides";

type Props = {
  id: GuideId;
  className?: string;
};

/**
 * Icon system for the guides (lucide, uniform strokeWidth={1.75}):
 * law → Scale, living-donor rules → Users, ethics-commission file → ClipboardList,
 * per-country document guides → FileText.
 */
export function GuideIcon({ id, className = "h-6 w-6" }: Props) {
  switch (id) {
    case "transplant-law-foreign-patients":
      return <Scale className={className} strokeWidth={1.75} aria-hidden="true" />;
    case "who-can-be-a-living-donor":
      return <Users className={className} strokeWidth={1.75} aria-hidden="true" />;
    case "kidney-transplant-turkey":
      return <Activity className={className} strokeWidth={1.75} aria-hidden="true" />;
    case "liver-transplant-turkey":
      return <Stethoscope className={className} strokeWidth={1.75} aria-hidden="true" />;
    case "renal-artery-stenosis-turkey":
      return <HeartPulse className={className} strokeWidth={1.75} aria-hidden="true" />;
    case "ethics-commission-documents-approval":
      return <ClipboardList className={className} strokeWidth={1.75} aria-hidden="true" />;
    case "documents-tunisian-patients":
    case "documents-algerian-patients":
    case "documents-moroccan-patients":
    case "documents-libyan-patients":
    case "documents-comparison-maghreb":
    case "documents-iraqi-patients":
    case "documents-saudi-gulf-patients":
    case "documents-egyptian-patients":
      return <FileText className={className} strokeWidth={1.75} aria-hidden="true" />;
    case "hematology-bone-marrow-transplant-turkey":
      return <Droplets className={className} strokeWidth={1.75} aria-hidden="true" />;
    case "cardiology-treatment-turkey":
      return <Heart className={className} strokeWidth={1.75} aria-hidden="true" />;
    case "oncology-cancer-treatment-turkey":
      return <Ribbon className={className} strokeWidth={1.75} aria-hidden="true" />;
    case "orthopedic-surgery-turkey":
      return <Bone className={className} strokeWidth={1.75} aria-hidden="true" />;
    case "neurosurgery-turkey":
      return <Brain className={className} strokeWidth={1.75} aria-hidden="true" />;
    case "gastroenterology-treatment-turkey":
      return <Activity className={className} strokeWidth={1.75} aria-hidden="true" />;
    case "parkinsons-disease-treatment-turkey":
      return <HeartPulse className={className} strokeWidth={1.75} aria-hidden="true" />;
    case "rehabilitation-physiotherapy-turkey":
      return <Accessibility className={className} strokeWidth={1.75} aria-hidden="true" />;
    default:
      return <Scale className={className} strokeWidth={1.75} aria-hidden="true" />;
  }
}
