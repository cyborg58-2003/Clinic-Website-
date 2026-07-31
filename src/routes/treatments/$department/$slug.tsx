import { createFileRoute } from "@tanstack/react-router";
import { treatmentsData } from "../../../lib/treatments";
import TreatmentPageTemplate from "../../../components/TreatmentPageTemplate";

// Helper to look up a treatment safely
function findTreatment(slug: string) {
  return treatmentsData.find((t) => t.slug === slug);
}

// Generate MedicalProcedure JSON-LD schema
function generateMedicalProcedureLD(
  treatmentName: string,
  desc: string,
  dept: string,
  results: string,
) {
  const isSurgical = [
    "labiaplasty",
    "vaginoplasty",
    "hymenoplasty",
    "hair-transplant",
    "c-section",
  ].includes(treatmentName.toLowerCase());
  const bodyLocation =
    dept === "aesthetic-gynecology" || dept === "gynecology" ? "Pelvic region" : "Face and Body";

  return {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: treatmentName,
    description: desc,
    procedureType: isSurgical ? "SurgicalProcedure" : "NoninvasiveProcedure",
    bodyLocation: bodyLocation,
    outcome: results || "Clinical enhancement and rejuvenation",
    provider: {
      "@type": "MedicalOrganization",
      name: "DFJ Clinics – Dr. Farha Javaid",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Wah Cantt",
        addressCountry: "PK",
      },
    },
  };
}

export const Route = createFileRoute("/treatments/$department/$slug")({
  head: ({ params }) => {
    const t = findTreatment(params.slug);
    const title = t
      ? `${t.name} — DFJ Clinics | Dr. Farha Javaid`
      : "Treatment Profile — DFJ Clinics";
    const desc = t
      ? t.shortDescription
      : "Learn more about our advanced medical and aesthetic procedures.";
    const schema = t
      ? generateMedicalProcedureLD(
        t.name,
        t.shortDescription,
        t.department,
        t.resultsLast || "Clinical enhancement",
      )
      : null;

    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
      ],
      links: [{ rel: "canonical", href: `/treatments/${params.department}/${params.slug}` }],
      scripts: schema
        ? [
          {
            type: "application/ld+json",
            children: JSON.stringify(schema),
          },
        ]
        : [],
    };
  },
  component: TreatmentDetailComponent,
});

function TreatmentDetailComponent() {
  const { slug } = Route.useParams();
  const treatment = findTreatment(slug);

  if (!treatment) {
    return (
      <div className="py-24 text-center">
        <h1 className="text-2xl font-bold text-slate-800">Treatment Not Found</h1>
        <p className="mt-4 text-text-body text-sm">
          The requested treatment could not be found. Please browse our specialties.
        </p>
      </div>
    );
  }

  return <TreatmentPageTemplate treatment={treatment} />;
}
