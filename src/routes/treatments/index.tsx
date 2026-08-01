import { createFileRoute } from "@tanstack/react-router";
import TreatmentsHubPage from "../../pages/TreatmentsHubPage";

export const Route = createFileRoute("/treatments/")({
  head: () => ({
    meta: [
      { title: "Clinical Treatments & Specialties — DFJ Clinics | Dr. Farha Javaid" },
      { name: "description", content: "Explore advanced aesthetic procedures, gynecological concerns, obstetrics care, and clinical dermatology treatments." },
    ],
    links: [{ rel: "canonical", href: "/treatments" }],
  }),
  component: TreatmentsHubPage,
});
