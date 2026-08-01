import { createFileRoute } from "@tanstack/react-router";
import HomePage from "../pages/HomePage";

const SITE_TITLE = "Dr Farha Javaid Clinics | AGW | Aesthetic Gynecologist Wah Cantt";
const SITE_DESC =
  "Dr Farha Javaid Clinics | AGW - Pakistan's first certified Aesthetic Gynecologist offering world-class care in Gynecology, Obstetrics & Aesthetic Medicine in Wah Cantt.";

const LOCAL_BUSINESS_JSONLD = {
  "@context": "https://schema.org",
  "@type": ["MedicalClinic", "LocalBusiness"],
  name: "Dr Farha Javaid Clinics | AGW",
  description: SITE_DESC,
  url: "/",
  telephone: "+92-341-5555223",
  image: "https://picsum.photos/seed/drfarha/400/480",
  priceRange: "$$",
  medicalSpecialty: ["Gynecologic", "Obstetric", "PlasticSurgery"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Near Police Line, Main GT Road",
    addressLocality: "Wah Cantt",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "11:30",
      closes: "14:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "16:30",
      closes: "20:00",
    },
  ],
  sameAs: [
    "https://www.instagram.com/dfjclinics/",
    "https://www.facebook.com/DFJCLINICS/",
    "https://www.youtube.com/@DFJCLINICS",
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.85",
    bestRating: "5",
    ratingCount: "200",
  },
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESC },
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { property: "og:image", content: "/dr.webp" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SITE_TITLE },
      { name: "twitter:description", content: SITE_DESC },
      { name: "twitter:image", content: "/dr.webp" },
    ],
    links: [
      { rel: "canonical", href: "/" },
      {
        rel: "preload",
        as: "image",
        href: "/hero-bg.webp",
        type: "image/webp",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(LOCAL_BUSINESS_JSONLD),
      },
    ],
  }),
  component: HomePage,
});
