import { createFileRoute } from "@tanstack/react-router";
import { ServiceCategoryPage } from "../components/ServiceCategoryPage";

export const Route = createFileRoute("/services/gynaecological-concerns")({
  component: GynaecologicalConcernsPage,
});

// Subservices list defined here so content can be edited easily
const services = [
  "Recurrent Vaginal Infection",
  "Repeated Urinary Tract Infection",
  "PCOS",
  "Fibroid",
  "Irregular Cycle",
  "Hormonal Issue",
];

function GynaecologicalConcernsPage() {
  return <ServiceCategoryPage title="Gynaecological Concerns" services={services} />;
}
