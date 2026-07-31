import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { ArrowRight, Calendar, Phone, Users, Star, Award, ShieldCheck } from "lucide-react";
import { treatmentsData } from "../../lib/treatments";

const SITE_TITLE = "Treatments Hub — DFJ Clinics | Dr. Farha Javaid";
const SITE_DESC =
  "Browse our specialized departments: Aesthetic concerns, Gynecological health, Obstetrics, and Aesthetic Gynecology at DFJ Clinics Wah Cantt.";

export const Route = createFileRoute("/treatments/")({
  head: () => ({
    meta: [
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESC },
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESC },
    ],
    links: [{ rel: "canonical", href: "/treatments" }],
  }),
  component: TreatmentsComponent,
});

const display = { fontFamily: "'Outfit', sans-serif" };
const body = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

const departments = [
  {
    id: "aesthetic",
    name: "Aesthetic Treatments",
    image: "/dept-aesthetic.webp",
    icon: "/icon-aesthetic-treatment.webp",
    desc: "Advanced medical-grade facials, skin tightening, anti-aging therapies, and laser resurfacing for radiant, youthful skin.",
    highlight: "Most Popular",
  },
  {
    id: "gynecology",
    name: "Gynecological Concerns",
    image: "/dept-gynecology.webp",
    icon: "/icon-gynecological-care.webp",
    desc: "Private consultation and structured management plans for PCOS, UTIs, hormonal imbalances, and reproductive health.",
    highlight: "Confidential",
  },
  {
    id: "obstetrics",
    name: "Obstetrics Care",
    image: "/dept-obstetrics.webp",
    icon: "/icon-obstetrics-care.webp",
    desc: "Compassionate antenatal care, painless vaginal deliveries, and postnatal recovery support.",
    highlight: "Expecting Mothers",
  },
  {
    id: "aesthetic-gynecology",
    name: "Aesthetic Gynecology",
    image: "/dept-aesthetic-gynecology.webp",
    icon: "/icon-aesthetic-gyne.webp",
    desc: "Pakistan's first certified specialist offering vaginal rejuvenation and intimate aesthetic treatments.",
    highlight: "Pioneer Service",
  },
  {
    id: "dermatology",
    name: "Dermatology Treatments",
    image: "/dept-dermatology.webp",
    icon: "/icon-dermatology.webp",
    desc: "Expert diagnosis and treatment for skin, hair, and scalp conditions — from common concerns to chronic dermatological disorders.",
    highlight: "NEW",
  },
] as const;

function TreatmentsComponent() {
  const getCount = (deptId: string) => treatmentsData.filter((t) => t.department === deptId).length;

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(".reveal-section");
  }, []);

  return (
    <div style={{ backgroundColor: "var(--color-background)", color: "#1A2B3C" }}>
      {/* ── HERO ── */}
      <section className="relative overflow-hidden w-full pt-20 pb-16 md:pt-32 md:pb-24 flex items-center md:min-h-[550px] lg:min-h-[600px]">
        {/* Full-bleed background image */}
        <img
          src="/hero-bg.webp"
          alt="DFJ Clinics Treatment Room"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Dark navy gradient overlay (strongest behind text) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(10,24,40,0.95) 0%, rgba(10,24,40,0.85) 45%, rgba(17,34,57,0.65) 100%)",
          }}
        />
        {/* Subtle bottom fade into the next section */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32"
          style={{
            background: "linear-gradient(to top, #F5F7FA 0%, transparent 100%)",
          }}
        />

        <div className="max-w-[1200px] w-full mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-10 md:gap-12 lg:gap-16">
            {/* HERO TEXT: Left aligned */}
            <div className="w-full md:w-3/4 flex flex-col items-start text-left relative pt-6 md:pt-0">
              <span
                className="reveal-base text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase text-gold mb-5 flex items-center gap-3"
                style={{ transitionDelay: "0ms" }}
              >
                <span className="w-8 h-[1px] bg-gold"></span> CLINICAL SPECIALTIES
              </span>
              <h1
                className="reveal-base text-[2.5rem] sm:text-[3.25rem] md:text-[3.5rem] lg:text-[4rem] font-bold text-white leading-[1.1] mb-5 max-w-[650px]"
                style={{ ...display, transitionDelay: "100ms" }}
              >
                Our Treatment <span style={{ color: "var(--color-gold)" }}>Departments</span>
              </h1>
              <p
                className="reveal-base text-[14px] md:text-[16px] text-white/70 leading-relaxed mb-0 max-w-md md:max-w-[460px] lg:max-w-[500px]"
                style={{ transitionDelay: "200ms" }}
              >
                Select a specialty below to explore our comprehensive range of clinically proven
                treatments delivered by Dr. Farha Javaid.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── DEPARTMENT CARDS ── */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            {departments.map((dept, idx) => {
              const count = getCount(dept.id);
              return (
                <Link
                  key={dept.id}
                  to="/treatments/$department"
                  params={{ department: dept.id }}
                  className="card-standard p-0 reveal-base group relative overflow-hidden flex flex-col"
                  style={{ transitionDelay: `${idx * 100}ms` }}
                >
                  {/* Card Image Header Band */}
                  <div className="relative overflow-hidden h-[220px] md:h-[240px]">
                    {/* Background image */}
                    <img
                      src={dept.image}
                      alt={dept.name}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                    />
                    {/* Dark overlay gradient (bottom-heavy) */}
                    <div
                      className="absolute inset-0 transition-opacity duration-300"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(10, 24, 40, 0.34) 0%, rgba(10,24,40,0.4) 60%, rgba(10,24,40,0.05) 100%)",
                      }}
                    />

                    {/* Text content */}
                    <div className="absolute inset-0 flex items-end justify-between p-6 md:p-8">
                      <div className="relative z-10 w-full pr-16">
                        <span
                          className="inline-block rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-xs"
                          style={{
                            backgroundColor: "#C9A84C",
                            border: "1px solid rgba(255, 255, 255, 0.45)",
                          }}
                        >
                          {dept.highlight}
                        </span>
                        <h2
                          className="text-2xl md:text-3xl font-bold text-white leading-tight"
                          style={{ ...display, textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}
                        >
                          {dept.name}
                        </h2>
                      </div>

                      {/* Icon badge */}
                      <div
                        className="absolute top-6 right-6 flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center p-2.5 backdrop-blur-md transition-transform duration-300 group-hover:scale-110"
                        style={{
                          backgroundColor: "rgba(255,255,255,0.15)",
                          border: "1px solid rgba(255,255,255,0.3)",
                        }}
                      >
                        <img
                          src={dept.icon}
                          alt={dept.name}
                          className="w-full h-full object-contain"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-col flex-1 px-6 py-8 md:px-8 flex-grow">
                    <p className="text-[14px] md:text-[15px] leading-relaxed flex-1 text-navy/70 line-clamp-3">
                      {dept.desc}
                    </p>

                    <div className="mt-8 flex items-center justify-between pt-6 border-t border-border-subtle">
                      <span
                        className="text-[11px] font-bold rounded-full px-3 py-1.5 flex items-center gap-1.5"
                        style={{
                          backgroundColor: "rgba(201,168,76,0.08)",
                          color: "#8B6914",
                        }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                        {count} {count === 1 ? "Treatment" : "Treatments"}
                      </span>

                      <div className="flex items-center gap-2 text-[13px] md:text-sm font-bold text-navy transition-all duration-200">
                        <span className="group-hover:text-gold transition-colors duration-200">
                          Explore
                        </span>
                        <div className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 group-hover:bg-[#B08D3A] bg-background group-hover:translate-x-1 shadow-sm">
                          <ArrowRight
                            size={14}
                            className="text-navy group-hover:text-white transition-colors duration-200"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── BOOKING CTA BANNER ── */}
      <section className="bg-background pb-16 md:pb-24">
        <div className="w-full">
          <div className="reveal-base relative flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16 px-6 lg:px-20 py-16 md:py-24 bg-navy overflow-hidden">
            {/* Texture/Glow behind CTA */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,168,76,0.12)_0%,rgba(45,74,107,0)_60%)] pointer-events-none" />
            <div
              className="absolute inset-0 opacity-[0.03] pointer-events-none"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(45deg, #FFF 0, #FFF 1px, transparent 1px, transparent 20px)",
              }}
            />

            <div className="relative z-10 w-full lg:w-auto text-center lg:text-left flex flex-col items-center lg:items-start max-w-2xl">
              <span className="text-[10px] md:text-[11px] font-bold tracking-[0.2em] uppercase text-gold mb-4 block">
                Not sure which specialty?
              </span>
              <h3
                className="text-3xl md:text-[2.5rem] font-bold text-white mb-4 leading-[1.15]"
                style={display}
              >
                Book a General Consultation
              </h3>
              <p className="text-[14px] md:text-[16px] text-white/70 max-w-[460px] leading-relaxed">
                Let Dr. Farha Javaid assess your concern and recommend the right treatment plan
                personalized for you.
              </p>
            </div>

            {/* Divider */}
            <div className="hidden lg:block w-[1px] h-28 bg-surface/10 relative z-10" />

            <div className="relative z-10 flex flex-col sm:flex-row gap-4 w-full lg:w-auto mt-4 lg:mt-0">
              <Link to="/book-appointment" className="btn-primary">
                <Calendar size={16} />
                Book Appointment
              </Link>
              <a href="tel:+923415555223" className="btn-secondary-dark">
                <Phone size={16} />
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
