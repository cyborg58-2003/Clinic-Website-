import { createFileRoute } from "@tanstack/react-router";
import { ServiceCategoryPage } from "../components/ServiceCategoryPage";

export const Route = createFileRoute("/services/aesthetic-concerns")({
  component: AestheticConcernsPage,
});

// Subservices list defined here so content can be edited easily
const services = [
  "Medical Grade Hydrafacials",
  "Laser Hair Removal",
  "Q-Switch Laser Pigment and Tattoo Removal",
  "PRP/PRGF/Plasma Gel/Exosome (Face, Hair)",
  "Botox",
  "HIFU Face Lift",
  "Thread Facelift",
  "Filler (Face, Body)",
  "Profhilo",
  "Mesotherapy",
  "Derma Pen",
  "Microneedling Radiofrequency",
  "Mole Removal",
  "BB Glow",
  "LED Treatment",
  "Chemical Peeling",
  "Carbon Peeling",
  "DFJ Lightening Drips",
  "DFJ Weight Loss Drips",
  "DFJ Detox Therapy",
  "DFJ Vitamin Therapy",
  "Face & Body Contouring",
  "Fat Freezing (Cryolipolysis)",
  "Fat Loss Injections",
  "Hair Transplant",
];

function AestheticConcernsPage() {
  return <ServiceCategoryPage title="Aesthetic Concerns" services={services} />;
}
