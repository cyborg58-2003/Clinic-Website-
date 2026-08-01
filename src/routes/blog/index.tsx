import { createFileRoute } from "@tanstack/react-router";
import BlogIndexPage from "../../pages/BlogIndexPage";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Health & Wellness Articles — DFJ Clinics Blog" },
      { name: "description", content: "Expert insights on Gynecology, Obstetrics, Aesthetic Medicine, and skin health from Dr. Farha Javaid." },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogIndexPage,
});
