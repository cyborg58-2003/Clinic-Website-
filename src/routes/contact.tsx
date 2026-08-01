import { createFileRoute } from "@tanstack/react-router";
import ContactPage from "../pages/ContactPage";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — DFJ Clinics | Dr. Farha Javaid" },
      { name: "description", content: "Get in touch with DFJ Clinics in Wah Cantt. Book consultations, find clinic hours, phone numbers, and location details." },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});
