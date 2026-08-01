import { createFileRoute } from "@tanstack/react-router";
import TestimonialsPage from "../pages/TestimonialsPage";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Patient Reviews & Testimonials — DFJ Clinics | Dr. Farha Javaid" },
      { name: "description", content: "Read verified patient reviews and testimonials for Dr. Farha Javaid at DFJ Clinics Wah Cantt." },
    ],
    links: [{ rel: "canonical", href: "/testimonials" }],
  }),
  component: TestimonialsPage,
});
