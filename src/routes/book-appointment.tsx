import { createFileRoute } from "@tanstack/react-router";
import BookAppointmentPage from "../pages/BookAppointmentPage";

export const Route = createFileRoute("/book-appointment")({
  head: () => ({
    meta: [
      { title: "Book Appointment — DFJ Clinics | Dr. Farha Javaid" },
      { name: "description", content: "Schedule your consultation with Dr. Farha Javaid at DFJ Clinics, Wah Cantt. Select your service, date, and preferred time slot." },
    ],
    links: [{ rel: "canonical", href: "/book-appointment" }],
  }),
  component: BookAppointmentPage,
});
