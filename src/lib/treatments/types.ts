export interface FAQ {
  question: string;
  answer: string;
}

export interface SubTreatment {
  title: string;
  description?: string;
}

export interface Treatment {
  slug: string;
  department: "aesthetic" | "gynecology" | "obstetrics" | "aesthetic-gynecology" | "dermatology";
  category?:
  | "Face & Body Procedures"
  | "Advanced Aesthetic Treatments"
  | "Hair Treatments"
  | "Advanced Hair Treatments";
  name: string;
  typeTag?: string;
  hasDedicatedPage: boolean;
  shortDescription: string;
  heroSubtitle?: string;
  duration?: string;
  downtime?: string;
  resultsLast?: string;
  overview?: string;
  benefits?: string[];
  candidates?: string;
  procedureSteps?: string[];
  recovery?: string;
  faqs?: FAQ[];
  relatedSlugs?: string[];
  showBeforeAfter?: boolean;
  subTreatments?: (string | SubTreatment)[];
  concerns?: string[];
  highlights?: string[];
}

export const departments = [
  { id: "aesthetic", label: "Aesthetic Treatments" },
  { id: "gynecology", label: "Gynecological Concerns" },
  { id: "obstetrics", label: "Obstetrics Care" },
  { id: "aesthetic-gynecology", label: "Aesthetic Gynecology" },
  { id: "dermatology", label: "Dermatology Treatments" },
] as const;

