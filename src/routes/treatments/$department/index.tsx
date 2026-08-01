import { createFileRoute } from "@tanstack/react-router";
import DepartmentTreatmentsPage from "../../../pages/DepartmentTreatmentsPage";

function getDeptTitle(dept: string): string {
  switch (dept) {
    case "aesthetic":
      return "Aesthetic Treatments";
    case "gynecology":
      return "Gynecological Concerns";
    case "obstetrics":
      return "Obstetrics Care";
    case "aesthetic-gynecology":
      return "Aesthetic Gynecology";
    case "dermatology":
      return "Dermatology Treatments";
    default:
      return "Treatments";
  }
}

function getDeptIntro(dept: string): string {
  switch (dept) {
    case "aesthetic":
      return "Rejuvenate your skin and body with our advanced, internationally certified aesthetic procedures. Under the expert care of Dr. Farha Javaid, we combine state-of-the-art technology with customized therapy plans to restore your youthful confidence.";
    case "gynecology":
      return "Comprehensive, confidential care for women's general health. From hormonal balance and PCOS management to chronic infection screening, we provide evidence-based, compassionate consultations.";
    case "obstetrics":
      return "Your journey to motherhood, supported by world-class clinical expertise. We provide comprehensive antenatal monitoring, safe birthing plans, painless deliveries, and dedicated postnatal recovery care.";
    case "aesthetic-gynecology":
      return "Reclaim your intimate confidence and well-being. Dr. Farha Javaid is Pakistan's first certified pioneer in aesthetic gynecology, offering discreet, advanced non-surgical and surgical rejuvenation procedures.";
    case "dermatology":
      return "Comprehensive dermatological care for skin, hair, and scalp — accurate diagnosis, evidence-based treatment plans, and long-term skin health management.";
    default:
      return "Explore our range of specialized healthcare treatments.";
  }
}

export const Route = createFileRoute("/treatments/$department/")({
  head: ({ params }) => {
    const title = getDeptTitle(params.department);
    return {
      meta: [
        { title: `${title} — DFJ Clinics | Dr. Farha Javaid` },
        { name: "description", content: getDeptIntro(params.department) },
      ],
      links: [{ rel: "canonical", href: `/treatments/${params.department}` }],
    };
  },
  component: DepartmentTreatmentsPage,
});
