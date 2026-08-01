import { createFileRoute } from "@tanstack/react-router";
import AboutPage from "../pages/AboutPage";

const SITE_TITLE = "About Dr. Farha Javaid | DFJ Clinics";
const SITE_DESC =
  "Learn about Dr. Farha Javaid, Pakistan's pioneer certified Aesthetic Gynecologist, and the mission of DFJ Clinics to provide premium women's healthcare.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESC },
      { property: "og:image", content: "/drAbout.webp" },
    ],
  }),
  component: AboutPage,
});
