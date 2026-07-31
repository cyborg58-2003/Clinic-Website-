import { createFileRoute } from "@tanstack/react-router";
import { ServiceCategoryPage } from "../components/ServiceCategoryPage";

export const Route = createFileRoute("/services/aesthetic-gynae-concerns")({
  component: AestheticGynaeConcernsPage,
});

// Subservices list defined here so content can be edited easily
const services = [
  "Botox for Vaginismus",
  "Painful Intercourse",
  "Vaginal Tightening",
  "Vaginal Prolapse",
  "PRP for Dry Vagina",
  "Loss of Sensation",
  "Intimate Peel",
  "Fillers for Loose Private Parts",
  "Vaginoplasty",
  "Labioplasty",
  "Hymenoplasty",
];

function AestheticGynaeConcernsPage() {
  return <ServiceCategoryPage title="Aesthetic Gynae Concerns" services={services} />;
}
