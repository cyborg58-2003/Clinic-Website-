import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  Calendar,
  MessageCircle,
  Clock,
  Activity,
  Heart,
  CheckCircle,
  ChevronDown,
  ArrowRight,
  Shield,
  Phone,
  Check,
  Sparkles,
} from "lucide-react";
import { Treatment, treatmentsData, departments } from "../lib/treatments";
import { getTreatmentImage } from "../lib/treatmentImages";
import { getTypeTagStyle } from "../lib/badgeUtils";

const getDeptLabel = (deptId: string): string => {
  const found = departments.find((d) => d.id === deptId);
  return found ? found.label : "Treatments";
};

const C = {
  primary: "var(--color-navy)", // deep steel blue
  secondary: "var(--color-gold)", // warm gold
  textDark: "#1E2D3D", // dark navy charcoal
  textMuted: "var(--color-text-body)", // blue-grey muted
  bg: "var(--color-background)", // very light blue-grey
  white: "#FFFFFF",
  goldTint: "#FDF6E3", // very light gold
  goldDark: "#8B6914", // dark gold
  border: "#EAE6DF", // premium grey border
  wa: "#4CAF7D",
};

const display = { fontFamily: "'Outfit', sans-serif" };
const body = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

interface TemplateProps {
  treatment: Treatment;
}

const getBadgeText = (t: Treatment) => {
  if (t.typeTag) return t.typeTag;
  const name = t.name.toLowerCase();
  if (name.includes("mole")) return "SURGICAL";
  if (name.includes("laser") || name.includes("hifu")) return "ADVANCED TECH";
  if (name.includes("botox") || name.includes("filler") || name.includes("prp") || name.includes("microneedling") || name.includes("thread")) return "MINIMALLY INVASIVE";
  if (t.department === "gynecology") return "SPECIALIST CARE";
  if (t.department === "obstetrics") return "EXPERT CARE";
  if (t.department === "aesthetic") return "NON-SURGICAL";
  return "SIGNATURE";
};

// Helper to extract a title from a step string if it contains a colon
const parseStep = (stepStr: string, idx: number) => {
  if (stepStr.includes(":")) {
    const [title, ...rest] = stepStr.split(":");
    return { title: title.trim(), desc: rest.join(":").trim() };
  }
  // Default fallback titles if no colon is present
  const defaultTitles = [
    "Initial Consultation",
    "Preparation & Mapping",
    "The Procedure",
    "Post-Care & Recovery",
    "Follow-up",
  ];
  const title = defaultTitles[idx] || `Phase ${idx + 1}`;
  return { title, desc: stepStr };
};

export default function TreatmentPageTemplate({ treatment }: TemplateProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  useEffect(() => {
    // Scroll to top on mount
    window.scrollTo(0, 0);
  }, [treatment.slug]);

  const toggleFaq = (idx: number) => {
    setOpenFaqIdx(openFaqIdx === idx ? null : idx);
  };

  // Get related treatments (fallback to same department if none explicitly defined)
  let relatedTreatments = treatmentsData.filter((t) => treatment.relatedSlugs?.includes(t.slug));
  if (relatedTreatments.length === 0) {
    relatedTreatments = treatmentsData
      .filter((t) => t.department === treatment.department && t.slug !== treatment.slug)
      .slice(0, 3);
  }

  const treatmentImg = getTreatmentImage(treatment.slug, treatment.department);
  const badgeText = getBadgeText(treatment);

  const deptLabel = getDeptLabel(treatment.department);

  // Split overview into paragraphs and insert a pull-quote if possible
  const overviewText = treatment.overview || treatment.shortDescription || "";
  const overviewParas = overviewText.split("\n").filter((p) => p.trim() !== "");
  const p1 = overviewParas[0] || overviewText;
  const p2 =
    overviewParas.length > 1
      ? overviewParas.slice(1).join(" ")
      : "Our approach ensures that every procedure is meticulously customized to your individual anatomy and aesthetic goals, prioritizing your safety and comfort at every step.";

  // Generate a dynamic pull quote based on the treatment name
  const pullQuote = `“We tailor every ${treatment.name.toLowerCase()} session to your unique anatomy, ensuring results that feel completely natural and true to you.”`;

  return (
    <div
      style={{ backgroundColor: C.white, color: C.textDark, ...body }}
      className="pb-0 overflow-hidden"
    >
      {/* 1. HERO SECTION */}
      <section className="pt-20 pb-8 md:pt-24 md:pb-10 border-b border-border-subtle overflow-hidden" style={{ backgroundColor: C.bg }}>
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Mobile Image (shows above text on mobile) */}
            <div className="lg:hidden w-full h-[240px] sm:h-[300px] rounded-xl overflow-hidden shadow-lg reveal-base mb-4">
              <img src={treatmentImg} alt={treatment.name} className="w-full h-full object-cover" />
            </div>

            <div className="flex flex-col items-start">
              {/* Breadcrumb */}
              <nav
                className="text-[12px] font-medium flex flex-wrap items-center gap-2 mb-3 text-text-body reveal-base delay-[50ms]"
                data-delay="50ms"
              >
                <Link to="/" className="hover:text-gold transition-colors">
                  Home
                </Link>
                <span>/</span>
                <Link to="/treatments" className="hover:text-gold transition-colors">
                  Treatments
                </Link>
                <span>/</span>
                <Link
                  to="/treatments/$department"
                  params={{ department: treatment.department }}
                  className="hover:text-gold transition-colors"
                >
                  {deptLabel}
                </Link>
                <span>/</span>
                <span className="text-gold font-semibold">{treatment.name}</span>
              </nav>

              {/* Eyebrow */}
              <span
                className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase block mb-2 flex items-center gap-3 reveal-base delay-[100ms]"
                data-delay="100ms"
                style={{ color: C.secondary }}
              >
                <span className="w-8 h-[1px]" style={{ backgroundColor: C.secondary }}></span>
                {deptLabel}
              </span>

              {/* Heading */}
              <h1
                className="text-3xl md:text-4xl lg:text-[42px] font-bold text-navy leading-[1.15] mb-3 reveal-base delay-[150ms]"
                data-delay="150ms"
                style={display}
              >
                {treatment.name}
              </h1>

              {/* Subtext */}
              <p
                className="text-[14px] md:text-[15px] text-text-body leading-relaxed mb-4 max-w-xl reveal-base delay-[200ms]"
                data-delay="200ms"
              >
                {treatment.heroSubtitle || treatment.shortDescription}
              </p>

              {/* Target Concern Badges */}
              {treatment.concerns && treatment.concerns.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 mb-3.5 reveal-base delay-[220ms]">
                  <span className="text-[12px] font-semibold text-text-body mr-1">Target Concerns:</span>
                  {treatment.concerns.map((concern, cIdx) => (
                    <span
                      key={cIdx}
                      className="px-2.5 py-0.5 text-[11px] rounded-full bg-gold/10 text-goldDark font-medium border border-gold/20"
                    >
                      {concern}
                    </span>
                  ))}
                </div>
              )}

              {/* Quick Facts Pills */}
              <div
                className="flex flex-wrap gap-2 mb-3.5 reveal-base delay-[250ms]"
                data-delay="250ms"
              >
                <div className="badge-standard !normal-case !text-[12px] !bg-surface !border-border-subtle !text-navy flex items-center gap-1.5 py-1">
                  <Clock size={13} className="text-gold" />
                  {treatment.duration}
                </div>
                {treatment.downtime &&
                  treatment.downtime !== "None" &&
                  treatment.downtime.trim() !== "" && (
                    <div className="badge-standard !normal-case !text-[12px] !bg-surface !border-border-subtle !text-navy flex items-center gap-1.5 py-1">
                      <Activity size={13} className="text-gold" />
                      {treatment.downtime}
                    </div>
                  )}
                {(() => {
                  const style = getTypeTagStyle(badgeText);
                  return (
                    <div
                      className="px-3 py-1 text-[11px] font-bold rounded-full uppercase tracking-wider transition-transform duration-200 hover:scale-105"
                      style={{
                        backgroundColor: style.bg,
                        color: style.color,
                        border: style.border,
                      }}
                    >
                      {badgeText}
                    </div>
                  );
                })()}
              </div>

              {/* Key Highlights */}
              {treatment.highlights && treatment.highlights.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4 reveal-base delay-[280ms]">
                  {treatment.highlights.map((hl) => (
                    <span
                      key={hl}
                      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white text-navy text-[11px] font-semibold border border-gold/40 shadow-2xs hover:border-gold hover:shadow-xs transition-all duration-200 cursor-default"
                    >
                      <Sparkles size={11} className="text-gold flex-shrink-0" />
                      <span>{hl}</span>
                    </span>
                  ))}
                </div>
              )}

              {/* CTA Buttons */}
              <div
                className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto reveal-base delay-[300ms]"
                data-delay="300ms"
              >
                <Link to="/book-appointment" className="btn-primary !py-2.5 !px-5 !text-[13px]">
                  <Calendar size={15} />
                  Book This Treatment
                </Link>
                <a href="https://wa.me/923415555223" className="btn-whatsapp !py-2.5 !px-5 !text-[13px]">
                  <MessageCircle size={15} className="text-[#4CAF7D]" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Desktop Image */}
            <div
              className="hidden lg:block w-full h-[400px] rounded-xl overflow-hidden shadow-lg reveal-base delay-[200ms] relative"
              data-delay="200ms"
            >
              <img src={treatmentImg} alt={treatment.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1828]/40 to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. MAIN CONTENT GRID (Overview, Process, Benefits, FAQs & Sidebar) */}
      <section className="py-16 md:py-28 relative">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Main Content (8 cols) */}
            <div className="lg:col-span-8 flex flex-col gap-20">
              {/* OVERVIEW */}
              <div className="reveal-base">
                <span
                  className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase block mb-4 flex items-center gap-3"
                  style={{ color: C.secondary }}
                >
                  <span className="w-8 h-[1px]" style={{ backgroundColor: C.secondary }}></span>
                  OVERVIEW
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-navy mb-8" style={display}>
                  What is {treatment.name}?
                </h2>

                <div className="flex flex-col gap-8 text-text-body text-[16px] leading-relaxed">
                  <p>{p1}</p>

                  {/* Editorial Pull Quote to break up the text */}
                  <div className="pl-6 border-l-2 border-gold py-2 my-2">
                    <p
                      className="text-2xl text-navy leading-tight"
                      style={{ ...display, fontStyle: "italic" }}
                    >
                      {pullQuote}
                    </p>
                  </div>

                  <p>{p2}</p>
                </div>
              </div>

              {/* SPECIALIZED PROCEDURES & VARIANTS */}
              {treatment.subTreatments && treatment.subTreatments.length > 0 && (
                <div className="reveal-base">
                  <span
                    className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase block mb-4 flex items-center gap-3"
                    style={{ color: C.secondary }}
                  >
                    <span className="w-8 h-[1px]" style={{ backgroundColor: C.secondary }}></span>
                    SPECIALIZED PROCEDURES & VARIANTS
                  </span>
                  <h2 className="text-3xl md:text-4xl font-bold text-navy mb-8" style={display}>
                    Available Options & Procedures
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {treatment.subTreatments.map((sub, idx) => {
                      const title = typeof sub === "string" ? sub : sub.title;
                      const desc = typeof sub === "string" ? undefined : sub.description;
                      return (
                        <div
                          key={idx}
                          className="p-5 rounded-xl border border-border-subtle bg-background hover:border-gold/50 transition-all duration-300 shadow-sm flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <CheckCircle size={16} className="text-gold flex-shrink-0" />
                              <h4 className="font-bold text-[16px] text-navy" style={display}>
                                {title}
                              </h4>
                            </div>
                            {desc && (
                              <p className="text-[14px] text-text-body leading-relaxed pl-6">
                                {desc}
                              </p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* THE PROCESS (Timeline) */}
              {treatment.procedureSteps && treatment.procedureSteps.length > 0 && (
                <div className="reveal-base">
                  <span
                    className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase block mb-4 flex items-center gap-3"
                    style={{ color: C.secondary }}
                  >
                    <span className="w-8 h-[1px]" style={{ backgroundColor: C.secondary }}></span>
                    THE PROCESS
                  </span>
                  <h2 className="text-3xl md:text-4xl font-bold text-navy mb-12" style={display}>
                    Step-by-Step Experience
                  </h2>
                  <div className="relative border-l-2 border-border-subtle ml-4 md:ml-6 space-y-12">
                    {/* Active gradient line overlay (aesthetic detail) */}
                    <div className="absolute top-0 bottom-0 -left-[2px] w-[2px] bg-gradient-to-b from-[#C9A84C] via-[#C9A84C]/50 to-transparent opacity-60"></div>

                    {treatment.procedureSteps.map((stepStr, idx) => {
                      const { title, desc } = parseStep(stepStr, idx);
                      return (
                        <div
                          key={idx}
                          className="relative pl-10 md:pl-12 group reveal-base"
                          style={{ transitionDelay: `${idx * 100}ms` }}
                        >
                          {/* Numbered Circle */}
                          <div className="absolute -left-[17px] md:-left-[17px] top-0 w-8 h-8 rounded-full bg-surface border-2 border-gold text-gold flex items-center justify-center font-bold text-sm shadow-sm group-hover:scale-110 group-hover:bg-gold group-hover:text-white transition-all duration-300">
                            {idx + 1}
                          </div>
                          <h3
                            className="text-[20px] font-bold text-[#1E2D3D] mb-3 group-hover:text-navy transition-colors"
                            style={display}
                          >
                            {title}
                          </h3>
                          <p className="text-[16px] text-text-body leading-relaxed">{desc}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* BENEFITS & CANDIDATES */}
              <div className="reveal-base grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
                {/* Benefits */}
                {treatment.benefits && treatment.benefits.length > 0 && (
                  <div>
                    <h3
                      className="text-2xl font-bold text-navy mb-6 border-b border-border-subtle pb-4"
                      style={display}
                    >
                      Key Benefits
                    </h3>
                    <ul className="space-y-4">
                      {treatment.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle size={20} className="text-gold mt-0.5 flex-shrink-0" />
                          <span className="text-[15px] text-text-body leading-relaxed">
                            {benefit}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {/* Candidates (Callout Card) */}
                <div>
                  <h3
                    className="text-2xl font-bold text-navy mb-6 border-b border-border-subtle pb-4"
                    style={display}
                  >
                    Good Candidate If...
                  </h3>
                  <div className="bg-background rounded-r-[16px] rounded-l-sm p-6 border border-border-subtle border-l-4 border-l-[#C9A84C] shadow-sm">
                    <p className="text-[15px] text-text-body leading-relaxed">
                      {treatment.candidates}
                    </p>
                  </div>
                </div>
              </div>

              {/* FAQ SECTION */}
              {treatment.faqs && treatment.faqs.length > 0 && (
                <div className="reveal-base">
                  <span
                    className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase block mb-4 flex items-center gap-3"
                    style={{ color: C.secondary }}
                  >
                    <span className="w-8 h-[1px]" style={{ backgroundColor: C.secondary }}></span>
                    TREATMENT FAQ
                  </span>
                  <h2 className="text-3xl md:text-4xl font-bold text-navy mb-8" style={display}>
                    Frequently Asked Questions
                  </h2>
                  <div className="flex flex-col gap-4">
                    {treatment.faqs.map((faq, idx) => {
                      const isOpen = openFaqIdx === idx;
                      return (
                        <div
                          key={idx}
                          className="border border-border-subtle rounded-lg overflow-hidden transition-all duration-300"
                          style={{ backgroundColor: isOpen ? "#FDF6E3" : "#FFFFFF" }}
                        >
                          <button
                            onClick={() => toggleFaq(idx)}
                            className="w-full text-left p-6 flex justify-between items-center gap-4 hover:bg-background transition-colors duration-200"
                          >
                            <span className="font-bold text-[16px] text-navy flex-1 leading-snug">
                              {faq.question}
                            </span>
                            <div
                              className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${isOpen ? "bg-gold text-white rotate-180" : "bg-background text-text-body"}`}
                            >
                              <ChevronDown size={18} />
                            </div>
                          </button>
                          <div
                            className={`px-6 transition-all duration-300 overflow-hidden ${isOpen ? "max-h-96 pb-6 opacity-100" : "max-h-0 py-0 opacity-0"
                              }`}
                          >
                            <div className="pt-4 border-t border-border-subtle/50 text-[15px] text-text-body leading-relaxed">
                              {faq.answer}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Sticky Key Details Sidebar (4 cols) */}
            <div className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-6 w-full mt-10 lg:mt-0 reveal-base">
              <div className="card-standard">
                <h3
                  className="text-2xl font-bold text-navy mb-8 pb-4 border-b border-border-subtle"
                  style={display}
                >
                  Key Details
                </h3>

                <div className="flex flex-col gap-6 mb-8">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-background text-gold flex items-center justify-center flex-shrink-0">
                      <Clock size={18} />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-text-body">
                        Duration
                      </div>
                      <div className="text-[15px] font-bold text-[#1E2D3D] mt-0.5">
                        {treatment.duration}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-background text-gold flex items-center justify-center flex-shrink-0">
                      <Activity size={18} />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-text-body">
                        Recovery / Downtime
                      </div>
                      <div className="text-[15px] font-bold text-[#1E2D3D] mt-0.5">
                        {treatment.downtime && treatment.downtime !== "None"
                          ? treatment.downtime
                          : "Minimal to no downtime"}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-background text-gold flex items-center justify-center flex-shrink-0">
                      <Heart size={18} />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-text-body">
                        Results Last For
                      </div>
                      <div className="text-[15px] font-bold text-[#1E2D3D] mt-0.5">
                        {treatment.resultsLast || "Varies by individual"}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-background text-gold flex items-center justify-center flex-shrink-0">
                      <Shield size={18} />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-text-body">
                        Consultation
                      </div>
                      <div className="text-[15px] font-bold text-[#1E2D3D] mt-0.5">
                        Required for exact pricing
                      </div>
                    </div>
                  </div>
                </div>

                <Link to="/book-appointment" className="btn-primary w-full">
                  <Calendar size={18} />
                  Book a Consultation
                </Link>
              </div>

              {/* Minimal Trust Line (No Photo) */}
              <div className="bg-background border border-border-subtle rounded-lg p-5 flex items-center gap-4 text-left group hover:-translate-y-1 hover:shadow-sm transition-all duration-300">
                <div className="w-10 h-10 rounded-full bg-surface flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Check size={18} className="text-gold" />
                </div>
                <div>
                  <h4 className="font-bold text-[14px] text-navy leading-snug">
                    Performed by Trained Specialists
                  </h4>
                  <p className="text-[12px] text-text-body leading-snug mt-0.5">
                    13+ years clinical experience.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. RELATED TREATMENTS SECTION */}
      {relatedTreatments.length > 0 && (
        <section className="py-20 md:py-28 bg-background border-t border-border-subtle">
          <div className="max-w-[1200px] mx-auto px-5">
            <div className="max-w-2xl mb-12 reveal-base">
              <span
                className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase block mb-4 flex items-center gap-3"
                style={{ color: C.secondary }}
              >
                <span className="w-8 h-[1px]" style={{ backgroundColor: C.secondary }}></span>
                YOU MAY ALSO LIKE
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-navy" style={display}>
                Related Treatments
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedTreatments.map((r, idx) => {
                const relImg = getTreatmentImage(r.slug, r.department);
                const relBadge = getBadgeText(r);
                return (
                  <Link
                    key={r.slug}
                    to="/treatments/$department/$slug"
                    params={{ department: r.department, slug: r.slug }}
                    className="reveal-base group bg-surface border border-border-subtle rounded-xl shadow-sm hover:shadow-md hover:-translate-y-1.5 transition-all duration-300 ease-out flex-col justify-start overflow-hidden h-full text-left"
                    style={{ transitionDelay: `${idx * 100}ms` }}
                  >
                    <div className="relative w-full aspect-[4/3] overflow-hidden bg-slate-100">
                      <img
                        src={relImg}
                        alt={r.name}
                        className="w-full h-full object-cover transition-transform ease-out group-hover:scale-[1.05]"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/5 to-transparent opacity-60 transition-opacity group-hover:opacity-80" />
                      <div className="absolute top-4 left-4 bg-surface/20 backdrop-blur-md border border-white/30 px-3 py-1.5 rounded-full shadow-sm text-[9px] font-extrabold tracking-widest text-white uppercase z-10">
                        {relBadge}
                      </div>
                    </div>
                    <div className="p-6 md:p-7 flex flex-col flex-1 relative z-10 bg-surface">
                      <h3
                        className="text-[18px] font-bold text-[#1E2D3D] mb-2.5 leading-snug group-hover:text-navy transition-colors line-clamp-2"
                        style={display}
                      >
                        {r.name}
                      </h3>
                      <p className="text-[13px] text-text-body leading-[1.6] line-clamp-2 mb-6">
                        {r.shortDescription}
                      </p>
                      <div className="mt-auto pt-5 border-t border-[#F0F2F5]">
                        <span className="inline-flex items-center gap-2 text-[13px] font-bold text-gold group-hover:text-[#B5943B] transition-colors">
                          Read treatment profile
                          <ArrowRight
                            size={14}
                            className="transition-transform duration-300 ease-out group-hover:translate-x-1.5"
                          />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 8. FINAL CTA BANNER (Edge-to-edge, Left-aligned, No Radius) */}
      <section className="bg-navy border-t border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,168,76,0.15)_0%,rgba(45,74,107,0)_60%)] pointer-events-none" />

        <div className="max-w-[1200px] mx-auto px-5 py-20 md:py-24 relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
          <div className="flex-1 reveal-base">
            <span
              className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase block mb-4"
              style={{ color: C.secondary }}
            >
              TAKE THE NEXT STEP
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight" style={display}>
              Ready to explore {treatment.name}?
            </h2>
            <p className="text-[15px] text-white/70 mt-4 max-w-lg leading-relaxed">
              Book a consultation to discuss your specific concerns and receive a personalized
              treatment plan from Dr. Farha Javaid.
            </p>
          </div>

          <div
            className="flex flex-col sm:flex-row gap-4 w-full md:w-auto reveal-base"
            style={{ transitionDelay: "100ms" }}
          >
            <Link to="/book-appointment" className="btn-primary">
              <Calendar size={18} />
              Book Appointment
            </Link>
            <a href="tel:+923415555223" className="btn-secondary-dark">
              <Phone size={18} />
              Call Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
