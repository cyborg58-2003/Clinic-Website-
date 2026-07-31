import { Treatment, departments } from "./treatments/types";
import { aestheticTreatments } from "./treatments/aesthetic";
import { gynecologyTreatments } from "./treatments/gynecology";
import { obstetricsTreatments } from "./treatments/obstetrics";
import { aestheticgynecologyTreatments } from "./treatments/aesthetic-gynecology";
import { dermatologyTreatments } from "./treatments/dermatology";

export { departments };
export type { Treatment, FAQ, SubTreatment } from "./treatments/types";

export const treatmentsData: Treatment[] = [
  ...aestheticTreatments,
  ...gynecologyTreatments,
  ...obstetricsTreatments,
  ...aestheticgynecologyTreatments,
  ...dermatologyTreatments
];
