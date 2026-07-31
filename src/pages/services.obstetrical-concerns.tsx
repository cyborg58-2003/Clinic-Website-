import { createFileRoute } from "@tanstack/react-router";
import { ServiceCategoryPage } from "../components/ServiceCategoryPage";

export const Route = createFileRoute("/services/obstetrical-concerns")({
  component: ObstetricalConcernsPage,
});

// Subservices list defined here so content can be edited easily
const services = [
  "Normal Vaginal Delivery",
  "Painless Vaginal Delivery",
  "Cesarean Section",
  "Recurrent Miscarriages",
  "Pre & Post Pregnancy",
  "Infertility Concerns",
];

function ObstetricalConcernsPage() {
  return <ServiceCategoryPage title="Obstetrical Concerns" services={services} />;
}
