import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Calendar, Clock, Search } from "lucide-react";
import { treatmentsData } from "../../../lib/treatments";
import { getTreatmentImage } from "../../../lib/treatmentImages";
import { getTypeTagStyle } from "../../../lib/badgeUtils";

// Helper function to get department title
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

// Helper function to get department intro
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
  component: DepartmentComponent,
});

const display = { fontFamily: "'Outfit', sans-serif" };
const body = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

const deptIconMap: Record<string, string> = {
  aesthetic: "/icon-aesthetic-treatment.webp",
  gynecology: "/icon-gynecological-care.webp",
  obstetrics: "/icon-obstetrics-care.webp",
  "aesthetic-gynecology": "/icon-aesthetic-gyne.webp",
  dermatology: "/icon-dermatology.webp",
};

function DepartmentComponent() {
  const { department } = Route.useParams();
  const title = getDeptTitle(department);
  const intro = getDeptIntro(department);
  const deptIcon = deptIconMap[department];

  const treatments = treatmentsData.filter((t) => t.department === department);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTreatments = treatments.filter(
    (t) =>
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const categoryNamesInDept = Array.from(
    new Set(filteredTreatments.map((t) => t.category).filter(Boolean)),
  ) as string[];

  const uncategorizedItems = filteredTreatments.filter((t) => !t.category);

  const groupedTreatments: { categoryName: string; items: typeof filteredTreatments }[] = [];

  if (categoryNamesInDept.length > 0) {
    categoryNamesInDept.forEach((cat) => {
      const items = filteredTreatments.filter((t) => t.category === cat);
      if (items.length > 0) {
        groupedTreatments.push({ categoryName: cat, items });
      }
    });
    if (uncategorizedItems.length > 0) {
      groupedTreatments.push({ categoryName: "General Treatments", items: uncategorizedItems });
    }
  } else if (filteredTreatments.length > 0) {
    groupedTreatments.push({ categoryName: title, items: filteredTreatments });
  }

  return (
    <div style={{ backgroundColor: "var(--color-background)", color: "#1A2B3C" }} className="pb-20">
      {/* ── HERO ── */}
      <section
        className="relative overflow-hidden py-16 md:py-20"
        style={{
          background: "linear-gradient(135deg, #0A1828 0%, #112239 50%, #1E3A5F 100%)",
        }}
      >
        {/* Decorative rings */}
        <div
          className="absolute -right-20 top-1/2 -translate-y-1/2 w-[340px] h-[340px] rounded-full pointer-events-none opacity-20"
          style={{ border: "1px solid #C9A84C" }}
        />
        <div
          className="absolute -right-10 top-1/2 -translate-y-1/2 w-[220px] h-[220px] rounded-full pointer-events-none opacity-10"
          style={{ border: "1px solid #C9A84C" }}
        />

        <div className="max-w-[1240px] mx-auto px-5 relative z-10">
          {/* Breadcrumb */}
          <div
            className="flex items-center gap-2 text-xs mb-6"
            style={{ color: "rgba(255,255,255,0.45)" }}
          >
            <Link to="/" className="hover:text-gold transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link to="/treatments" className="hover:text-gold transition-colors">
              Treatments
            </Link>
            <span>/</span>
            <span style={{ color: "var(--color-gold)" }}>{title}</span>
          </div>

          <div className="flex items-start justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-5 flex-wrap">
                <Link
                  to="/treatments"
                  className="inline-flex items-center gap-1.5 text-xs font-bold transition-colors hover:text-gold"
                  style={{ color: "rgba(255,255,255,0.6)" }}
                >
                  <ArrowLeft size={13} />
                  All Departments
                </Link>

                <span
                  className="badge-standard"
                  style={{
                    backgroundColor: "rgba(201,168,76,0.15)",
                    border: "1px solid rgba(201,168,76,0.35)",
                    color: "var(--color-gold)",
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                  {treatments.length} Treatments Available
                </span>
              </div>

              <h1
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-[1.1] max-w-[560px]"
                style={display}
              >
                {title}
              </h1>

              <p
                className="mt-4 text-sm md:text-base max-w-2xl leading-relaxed"
                style={{ color: "rgba(255,255,255,0.65)" }}
              >
                {intro}
              </p>
            </div>

            {/* Department icon */}
            {deptIcon && (
              <div
                className="hidden md:flex flex-shrink-0 w-28 h-28 rounded-3xl items-center justify-center p-4"
                style={{
                  backgroundColor: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                }}
              >
                <img src={deptIcon} alt={title} className="w-full h-full object-contain" />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── SEARCH BAR ── */}
      <section className="mt-8 -mb-4">
        <div className="max-w-[1240px] mx-auto px-5">
          <div
            className="relative flex items-center max-w-[520px] rounded-lg overflow-hidden"
            style={{
              boxShadow: "0 4px 18px rgba(10,24,40,0.05)",
            }}
          >
            <input
              type="text"
              placeholder={`Search ${title.toLowerCase()}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-standard w-full !pl-10"
            />
            <div className="absolute left-4 pointer-events-none" style={{ color: "#8A9BAC" }}>
              <Search size={18} />
            </div>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 text-xs font-semibold hover:text-gold transition-colors"
                style={{ color: "#8A9BAC" }}
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ── TREATMENT CARDS (CATEGORIZED) ── */}
      <section className="pt-14 pb-4">
        <div className="max-w-[1240px] mx-auto px-5">
          {groupedTreatments.length === 0 ? (
            <div
              className="text-center py-16 px-6 rounded-3xl"
              style={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #E2EAF4",
              }}
            >
              <p className="text-base font-medium" style={{ color: "var(--color-text-body)" }}>
                No treatments match your search criteria.
              </p>
              <button
                onClick={() => setSearchQuery("")}
                className="mt-4 text-sm font-bold underline transition-colors"
                style={{ color: "var(--color-navy)" }}
              >
                Reset search
              </button>
            </div>
          ) : (
            <div className="space-y-14">
              {groupedTreatments.map((group) => (
                <div key={group.categoryName} className="space-y-6">
                  {/* Category Header (only when department has distinct categories) */}
                  {categoryNamesInDept.length > 0 && (
                    <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                      <div className="flex items-center gap-3">
                        <span
                          className="w-1.5 h-6 rounded-full inline-block"
                          style={{ backgroundColor: "var(--color-gold)" }}
                        />
                        <h2
                          className="text-xl md:text-2xl font-extrabold"
                          style={{ ...display, color: "var(--color-navy)" }}
                        >
                          {group.categoryName}
                        </h2>
                      </div>
                      <span className="text-xs md:text-sm font-bold" style={{ color: "#8A9BAC" }}>
                        {group.items.length} Treatment{group.items.length > 1 ? "s" : ""}
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {group.items.map((t) => {
                      const treatmentImg = getTreatmentImage(t.slug, department);
                      const pointers =
                        t.highlights && t.highlights.length > 0
                          ? t.highlights
                          : t.subTreatments
                          ? t.subTreatments.map((s) => (typeof s === "string" ? s : s.title))
                          : [];

                      const cardInner = (
                        <>
                          {/* Card Header Image Band */}
                          <div className="relative overflow-hidden w-full aspect-[16/10]">
                            {treatmentImg ? (
                              <img
                                src={treatmentImg}
                                alt={t.name}
                                loading="lazy"
                                decoding="async"
                                width={640}
                                height={400}
                                className="absolute inset-0 w-full h-full min-w-full min-h-full object-cover object-center block transition-transform duration-500 ease-out group-hover:scale-106"
                              />
                            ) : (
                              /* Blank placeholder — no matching image yet */
                              <div
                                className="absolute inset-0 w-full h-full"
                                style={{ background: "rgba(10,24,40,0.6)" }}
                              />
                            )}
                            {/* Overlay */}
                            <div
                              className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                              style={{
                                background:
                                  "linear-gradient(180deg, rgba(10,24,40,0.05) 0%, rgba(10,24,40,0.6) 100%)",
                              }}
                            />
                            {/* Badge info */}
                            <div className="absolute top-2.5 left-2.5 flex justify-between items-center z-10 pointer-events-none">
                              {(() => {
                                const tagText = t.typeTag || "NON-SURGICAL";
                                const badgeStyle = getTypeTagStyle(tagText);
                                return (
                                  <span
                                    className="inline-block rounded-full px-2.5 py-0.5 text-[9.5px] font-extrabold uppercase tracking-wider shadow-sm transition-transform duration-200 group-hover:scale-105"
                                    style={{
                                      backgroundColor: badgeStyle.darkBg,
                                      color: badgeStyle.darkColor,
                                      border: badgeStyle.darkBorder,
                                      boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
                                    }}
                                  >
                                    {tagText}
                                  </span>
                                );
                              })()}
                              {t.downtime && t.downtime !== "None" && t.downtime.trim() !== "" && (
                                <span
                                  className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                                  style={{
                                    backgroundColor: "rgba(0,0,0,0.4)",
                                    color: "rgba(255,255,255,0.85)",
                                    backdropFilter: "blur(4px)",
                                  }}
                                >
                                  {t.downtime}
                                </span>
                              )}
                            </div>

                            {/* Title at bottom of image */}
                            <div className="absolute bottom-4 left-4 right-4">
                              <h3
                                className="text-base font-bold text-white leading-snug"
                                style={{
                                  fontFamily: "'Outfit', sans-serif",
                                  textShadow: "0 2px 4px rgba(0,0,0,0.6)",
                                }}
                              >
                                {t.name}
                              </h3>
                            </div>
                          </div>

                          {/* Card Body */}
                          <div className="flex flex-col flex-1 px-5 py-5">
                            <p
                              className="text-xs leading-relaxed flex-1 line-clamp-3"
                              style={{ color: "var(--color-text-body)" }}
                            >
                              {t.shortDescription}
                            </p>

                            {/* Pointer / Highlight Badges */}
                            {pointers.length > 0 && (
                              <div className="mt-3 flex flex-wrap gap-1.5">
                                {pointers.slice(0, 4).map((hl) => (
                                  <span
                                    key={hl}
                                    className="inline-flex items-center text-[10px] font-semibold px-2.5 py-0.5 rounded-md"
                                    style={{
                                      backgroundColor: "rgba(201,168,76,0.1)",
                                      color: "#8B6914",
                                      border: "1px solid rgba(201,168,76,0.25)",
                                    }}
                                  >
                                    {hl}
                                  </span>
                                ))}
                                {pointers.length > 4 && (
                                  <span
                                    className="text-[10px] font-semibold self-center"
                                    style={{ color: "#8A9BAC" }}
                                  >
                                    +{pointers.length - 4} more
                                  </span>
                                )}
                              </div>
                            )}

                            {/* Duration info */}
                            {t.duration && (
                              <div className="flex items-center gap-1.5 mt-4">
                                <Clock size={12} style={{ color: "var(--color-gold)" }} />
                                <span className="text-[11px] font-semibold" style={{ color: "#8B6914" }}>
                                  {t.duration}
                                </span>
                              </div>
                            )}

                            {/* Interactive Button */}
                            <div
                              className="mt-4 pt-4 flex items-center justify-between text-xs font-bold"
                              style={{ borderTop: "1px solid #F0F4F8", color: "var(--color-navy)" }}
                            >
                              <span className="group-hover:text-gold transition-colors duration-300">
                                Read treatment profile
                              </span>
                              <div
                                className="w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-gold"
                                style={{ backgroundColor: "var(--color-navy)" }}
                              >
                                <ArrowRight
                                  size={12}
                                  className="text-white group-hover:translate-x-0.5 transition-transform"
                                />
                              </div>
                            </div>
                          </div>

                          <div
                            className="h-[3px] w-0 group-hover:w-full transition-all"
                            style={{ backgroundColor: "var(--color-gold)" }}
                          />
                        </>
                      );

                      return (
                        <Link
                          key={t.slug}
                          to="/treatments/$department/$slug"
                          params={{ department: t.department, slug: t.slug }}
                          className="group relative overflow-hidden rounded-lg flex flex-col transition-all hover:-translate-y-1"
                          style={{
                            backgroundColor: "#FFFFFF",
                            border: "1px solid #E2EAF4",
                            boxShadow: "0 2px 16px rgba(10,24,40,0.06)",
                            cursor: "pointer",
                          }}
                        >
                          {cardInner}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section className="pt-16">
        <div className="max-w-[1240px] mx-auto px-5">
          <div
            className="rounded-xl overflow-hidden relative flex flex-col md:flex-row items-center justify-between gap-6 px-8 md:px-12 py-10"
            style={{
              background: "linear-gradient(135deg, #0A1828 0%, #112239 60%, #1E3A5F 100%)",
            }}
          >
            <div
              className="absolute right-0 top-0 w-64 h-64 rounded-full pointer-events-none opacity-20"
              style={{ border: "1px solid #C9A84C", transform: "translate(35%, -35%)" }}
            />

            <div className="relative z-10">
              <span
                className="text-xs font-bold tracking-widest uppercase"
                style={{ color: "var(--color-gold)" }}
              >
                Ready to get started?
              </span>
              <h3
                className="text-xl md:text-2xl font-bold text-white mt-2 leading-snug"
                style={display}
              >
                Book Your Consultation
              </h3>
              <p className="text-sm mt-2 max-w-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
                Our team will recommend the best treatment plan for your specific needs.
              </p>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row gap-3 flex-shrink-0">
              <Link
                to="/book-appointment"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold transition-all duration-200 hover:opacity-90 hover:scale-[1.02] active:scale-[0.98]"
                style={{ backgroundColor: "var(--color-gold)", color: "#0A1828" }}
              >
                <Calendar size={16} />
                Book Appointment
              </Link>
              <a
                href="https://wa.me/923415555223"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
                style={{
                  borderColor: "rgba(255,255,255,0.25)",
                  color: "#FFFFFF",
                  backgroundColor: "rgba(255,255,255,0.05)",
                }}
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
