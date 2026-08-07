import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect, useRef, useCallback } from "react";
import {
  Phone,
  MessageCircle,
  Star,
  Calendar,
  Globe,
  Trophy,
  Users,
  Shield,
  Heart,
  Stethoscope,
  Microscope,
  Baby,
  ArrowRight,
  Lock,
  User,
  Search,
  List,
  Sparkles,
} from "lucide-react";

import { treatmentsData } from "../lib/treatments";
import { getTreatmentImage } from "../lib/treatmentImages";
import TrustCards from "../components/TrustCards";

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

const C = {
  primary: "var(--color-navy)", // deep steel blue
  primaryDark: "#1F334A", // darker steel blue
  secondary: "var(--color-gold)", // warm gold
  accent: "#4A7FA5", // medium blue
  bg: "var(--color-background)", // very light blue-grey
  altBg: "#EEF2F6", // slightly deeper cool grey
  white: "#FFFFFF",
  textDark: "#1A2B3C", // dark navy charcoal
  textMuted: "var(--color-text-body)", // blue-grey muted
  border: "#D0DAE6", // cool blue-grey border
  goldTint: "#FDF6E3", // very light gold
  goldDark: "#8B6914", // dark gold
  wa: "#4CAF7D",
};

const display = { fontFamily: "'Outfit', sans-serif" };
const body = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

const TEL = "tel:+923415555223";
const WA = "https://wa.me/923415555223";

const getDeptLabel = (deptId: string): string => {
  switch (deptId) {
    case "aesthetic":
      return "Aesthetic";
    case "gynecology":
      return "Gynecology";
    case "obstetrics":
      return "Obstetrics";
    case "aesthetic-gynecology":
      return "Aesthetic Gynecology";
    case "dermatology":
      return "Dermatology";
    default:
      return "Treatment";
  }
};

const getTreatmentMedia = (
  slug: string,
  department: string,
): { type: "image"; src: string } | { type: "icon"; icon: any } => {
  return { type: "image", src: getTreatmentImage(slug, department) };
};

const BA_CASES = [
  { treatment: "Tattoo Removal", image: "/ba-tattoo-removal.jpg" },
  { treatment: "Hair Restoration", image: "/ba-hair-restoration.jpg" },
  { treatment: "Acne Scar Treatment", image: "/ba-acne-scar.jpg" },
  { treatment: "Mole Removal", image: "/ba-mole-removal.jpg" },
  { treatment: "Scalp Treatment", image: "/ba-scalp-treatment.jpg" },
  { treatment: "Rosacea Treatment", image: "/ba-rosacea-treatment.jpg" },
  { treatment: "Body Contouring", image: "/ba-body-contouring.jpg" },
  { treatment: "Laser Hair Removal", image: "/ba-laser-hair-removal.jpg" },
  { treatment: "Vitiligo Treatment", image: "/ba-vitiligo-treatment.jpg" },
  { treatment: "Skin Rejuvenation", image: "/ba-skin-rejuvenation.jpg" },
];

function BeforeAfterCarousel() {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [slideDir, setSlideDir] = useState<"left" | "right">("left");
  const touchStartX = useRef(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((idx: number, dir: "left" | "right" = "left") => {
    if (isTransitioning) return;
    setSlideDir(dir);
    setIsTransitioning(true);
    setTimeout(() => {
      setActive(idx);
      setTimeout(() => setIsTransitioning(false), 50);
    }, 150);
  }, [isTransitioning]);

  const goNext = useCallback(() => {
    const next = (active + 1) % BA_CASES.length;
    goTo(next, "left");
  }, [active, goTo]);

  const goPrev = useCallback(() => {
    const prev = (active - 1 + BA_CASES.length) % BA_CASES.length;
    goTo(prev, "right");
  }, [active, goTo]);

  useEffect(() => {
    if (isPaused) return;
    intervalRef.current = setInterval(goNext, 4000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isPaused, goNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goNext();
      else goPrev();
    }
  };

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span
            className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase block mb-4 flex items-center justify-center gap-3"
            style={{ color: "var(--color-gold)" }}
          >
            <span className="w-8 h-[1px] bg-gold"></span>
            REAL RESULTS
            <span className="w-8 h-[1px] bg-gold"></span>
          </span>
          <h2
            className="text-3xl md:text-[2.75rem] font-bold mt-3 text-navy leading-tight"
            style={{ ...display }}
          >
            Before & After
          </h2>
          <p className="text-text-body text-[15px] mt-4 max-w-lg mx-auto">
            See the real transformations our patients have achieved
          </p>
        </div>

        {/* Carousel */}
        <div
          className="max-w-[700px] mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={(e) => { setIsPaused(true); handleTouchStart(e); }}
          onTouchEnd={(e) => { handleTouchEnd(e); setIsPaused(false); }}
          aria-live="polite"
        >
          <div
            className="overflow-hidden relative bg-white"
            style={{ borderRadius: "14px", boxShadow: "0 4px 16px rgba(31,58,95,0.08)" }}
          >
            <div
              className="transition-all duration-300 ease-out"
              style={{
                opacity: isTransitioning ? 0 : 1,
                transform: isTransitioning
                  ? `translateX(${slideDir === "left" ? "-30px" : "30px"})`
                  : "translateX(0)",
              }}
            >
              {/* Image with gold border + corner brackets */}
              <div className="p-4 md:p-5">
                <div className="relative">
                  {/* Corner brackets */}
                  <span className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-gold rounded-tl-[4px] z-10" />
                  <span className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-gold rounded-tr-[4px] z-10" />
                  <span className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-gold rounded-bl-[4px] z-10" />
                  <span className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-gold rounded-br-[4px] z-10" />
                  <div className="w-full overflow-hidden border-2 border-gold" style={{ borderRadius: "10px", aspectRatio: "16/10" }}>
                    <img
                      src={BA_CASES[active].image}
                      alt={`${BA_CASES[active].treatment} before and after results`}
                      className="w-full h-full object-cover object-top block"
                      draggable={false}
                    />
                  </div>
                </div>
              </div>
            </div>
            {/* Caption with flanking gold lines */}
            <div className="px-6 py-4 text-center">
              <div className="flex items-center justify-center gap-3">
                <span className="w-4 h-[1px] bg-gold"></span>
                <h4
                  className="text-[16px] md:text-[18px] font-bold text-navy"
                  style={{ ...display }}
                >
                  {BA_CASES[active].treatment}
                </h4>
                <span className="w-4 h-[1px] bg-gold"></span>
              </div>
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {BA_CASES.map((c, idx) => (
              <button
                key={idx}
                onClick={() => goTo(idx, idx > active ? "left" : "right")}
                aria-label={`Go to ${c.treatment} results`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === active
                    ? "w-6 bg-gold"
                    : "w-2 bg-navy/20 hover:bg-navy/40"
                }`}
              />
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <Link to="/book-appointment" className="btn-primary">
            Book Your Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}

function AnimatedNumber({
  target,
  suffix = "",
  decimals = 0,
  duration = 1500,
  style,
  className,
}: {
  target: number;
  suffix?: string;
  decimals?: number;
  duration?: number;
  style?: React.CSSProperties;
  className?: string;
}) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf: number;
    let started = false;
    const io = new IntersectionObserver(
      (entries) => {
        if ((entries[0].isIntersecting || entries[0].boundingClientRect.top <= 0) && !started) {
          started = true;
          io.disconnect();
          const startTime = performance.now();
          const tick = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(eased * target);
            if (progress < 1) {
              raf = requestAnimationFrame(tick);
            }
          };
          raf = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [target, duration]);

  return (
    <span ref={ref} style={style} className={className}>
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function HomePage() {
  const [activeTreatmentIndex, setActiveTreatmentIndex] = useState(0);
  const [activeTestimonialIndex, setActiveTestimonialIndex] = useState(0);
  const [activeDept, setActiveDept] = useState("aesthetic");
  const [searchQuery, setSearchQuery] = useState("");
  const [isFading, setIsFading] = useState(false);
  const [displayDept, setDisplayDept] = useState("aesthetic");
  const [displayQuery, setDisplayQuery] = useState("");

  useEffect(() => {
    setIsFading(true);
    const timer = setTimeout(() => {
      setDisplayDept(activeDept);
      setDisplayQuery(searchQuery);
      setIsFading(false);
    }, 100);
    return () => clearTimeout(timer);
  }, [activeDept, searchQuery]);

  useEffect(() => {
    // Scroll reveal handled globally by initScrollReveal()
  }, []);

  return (
    <div className="pb-16 md:pb-0" style={{ ...body, backgroundColor: C.bg, color: C.textDark }}>
      {/* 1. HERO SECTION */}
      {/* Mobile Hero (visible on screens < 768px / < 1024px) */}
      <section
        className="block md:hidden relative overflow-hidden text-[#2D4A6B] pt-5 px-4.5 pb-6 flex flex-col justify-between"
        style={{
          backgroundImage: "url(/bg_hero.jpeg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundColor: "#FAF7F2",
          minHeight: "calc(100vh - 65px)",
        }}
      >
        {/* Doctor Image pinned to bottom right corner */}
        <img
          src="/Dr.png"
          alt="Dr. Farha Javaid"
          className="absolute bottom-0 right-0 max-w-[95%] xs:max-w-[70%] sm:max-w-[65%] h-auto object-contain pointer-events-none z-0 select-none"
        />
        {/* Top Badge — Center aligned top pill */}
        <div className="relative z-10 flex justify-center pt-2 mb-6">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A84C]/60 bg-white/95 backdrop-blur-md px-4 py-1.5 shadow-sm max-w-full">
            <div className="w-4 h-4 rounded-full bg-[#C9A84C]/20 flex items-center justify-center flex-shrink-0">
              <Shield className="w-2.5 h-2.5 text-[#C9A84C]" />
            </div>
            <span className="text-[11px] xs:text-xs font-semibold text-[#2D4A6B] leading-tight text-center">
              Pioneers in Aesthetic Gynaecology & Regenerative Medicine
            </span>
          </div>
        </div>

        {/* Main Content Column — Generous vertical gaps & breathing room */}
        <div className="relative z-10 flex-1 flex flex-col justify-between pt-7 pb-6">
          <div className="flex flex-col items-start text-left max-w-[56%] xs:max-w-[54%]">
            
            {/* Category Tagline */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-4 h-[1.5px] bg-[#C9A84C]" />
              <span className="text-[10px] xs:text-[10.5px] font-bold tracking-[0.16em] uppercase text-[#C9A84C]">
                SCIENCE. CARE. CONFIDENCE.
              </span>
            </div>

            {/* Headline — Exactly 2 Clean Lines */}
            <h1
              className="font-bold text-[22px] xs:text-[24px] sm:text-[26px] leading-[1.25] tracking-tight mb-2"
              style={{ ...display, color: "#2D4A6B" }}
            >
              Advancing Health. Restoring Confidence. <br />
              <span style={{ color: "#C9A84C" }}>
                Where Science Meets Life.
              </span>
            </h1>

            {/* Thin Accent Gold Line */}
            <div className="w-11 h-[1.5px] bg-[#C9A84C] my-5" />

            {/* Description Paragraph — Horizontally Squeezed & Larger Text */}
            {/* <p className="text-[13.5px] xs:text-[14.5px] text-[#2C3E50]/90 leading-[1.55] font-medium mb-5 max-w-[65%] xs:max-w-[60%]">
              Combining advanced regenerative medicine, aesthetic excellence, and expert OB-GYN care to support your health and well-being.
            </p> */}

            {/* Micro Feature Icons Row (Star, Heart, Shield) — Compact horizontally */}
            {/* <div className="flex items-center gap-2 xs:gap-3 my-5 py-2 px-1 border-y border-[#C9A84C]/30 text-center max-w-max">
              <div className="flex flex-col items-center px-1">
                <Star className="w-3.5 h-3.5 text-[#C9A84C] mb-1" />
                <span className="text-[9px] xs:text-[9.5px] font-semibold text-[#2D4A6B] leading-tight">Advanced<br/>Care</span>
              </div>
              <div className="w-px h-7 bg-[#C9A84C]/30 flex-shrink-0" />
              <div className="flex flex-col items-center px-1">
                <Heart className="w-3.5 h-3.5 text-[#C9A84C] mb-1" />
                <span className="text-[9px] xs:text-[9.5px] font-semibold text-[#2D4A6B] leading-tight">Personalized<br/>Approach</span>
              </div>
              <div className="w-px h-7 bg-[#C9A84C]/30 flex-shrink-0" />
              <div className="flex flex-col items-center px-1">
                <Shield className="w-3.5 h-3.5 text-[#C9A84C] mb-1" />
                <span className="text-[9px] xs:text-[9.5px] font-semibold text-[#2D4A6B] leading-tight">Trusted<br/>Expertise</span>
              </div>
            </div> */}

            {/* CTA Buttons — Prominent Book Appointment & Explore Treatments (Pushed down) */}
            <div className="flex flex-col items-start gap-2 w-full max-w-[165px] xs:max-w-[175px] mt-9 xs:mt-11 mb-2">
              {/* Button 1: Book Appointment (Glassy Transparent) */}
              <Link
                to="/book-appointment"
                className="btn-primary shimmer-btn-primary flex items-center justify-between rounded-lg px-3.5 py-3.5 font-bold text-white text-[10.5px] xs:text-[11px] leading-none bg-[#C9A84C]/75 backdrop-blur-md border border-white/40 shadow-md transition-all duration-200 active:scale-[0.98] w-full hover:bg-[#C9A84C]/85"
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  <Calendar className="w-3.5 h-3.5 text-white flex-shrink-0" />
                  <span className="whitespace-nowrap leading-none">Book Appointment</span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-white flex-shrink-0 ml-1" />
              </Link>

              {/* Button 2: Explore Treatments (Secondary) */}
              <Link
                to="/treatments"
                className="btn-secondary inline-flex items-center justify-between rounded-lg px-3 py-2 font-semibold text-[#2D4A6B] text-[9px] xs:text-[9.5px] leading-none border border-gold bg-white/95 shadow-sm transition-all duration-200 active:scale-[0.98] self-start"
              >
                <span className="whitespace-nowrap leading-none">Explore Treatments</span>
                <ArrowRight className="w-2.5 h-2.5 text-[#2D4A6B] flex-shrink-0 ml-1.5" />
              </Link>
            </div>

          </div>
        </div>

        {/* Bottom Stats Bar */}
        <div className="relative z-10 mt-auto pt-3 pb-2 px-1">
          <div className="flex items-center justify-evenly gap-2 bg-white/90 backdrop-blur-md rounded-2xl border border-[#C9A84C]/40 py-3 px-3.5 shadow-sm">
            {/* Stat 1: 15+ Years */}
            <div className="flex flex-col items-center text-center flex-1">
              <span className="text-[12px] xs:text-[13px] font-bold text-[#2D4A6B] leading-none whitespace-nowrap">15+ Years</span>
              <span className="text-[10px] xs:text-[10.5px] text-[#C9A84C] font-medium leading-tight mt-0.5">Experience</span>
            </div>

            <div className="w-px h-6 bg-[#C9A84C]/40 flex-shrink-0" />

            {/* Stat 2: FCPS, MRCOG */}
            <div className="flex flex-col items-center text-center flex-1">
              <span className="text-[12px] xs:text-[13px] font-bold text-[#2D4A6B] leading-none whitespace-nowrap">FCPS, MRCOG</span>
              <span className="text-[10px] xs:text-[10.5px] text-[#C9A84C] font-medium leading-tight mt-0.5">UK Certified</span>
            </div>

            <div className="w-px h-6 bg-[#C9A84C]/40 flex-shrink-0" />

            {/* Stat 3: 5000+ */}
            <div className="flex flex-col items-center text-center flex-1">
              <span className="text-[12px] xs:text-[13px] font-bold text-[#2D4A6B] leading-none whitespace-nowrap">5000+</span>
              <span className="text-[10px] xs:text-[10.5px] text-[#C9A84C] font-medium leading-tight mt-0.5">Patients</span>
            </div>
          </div>
        </div>
      </section>

      {/* Desktop Hero (visible on screens >= 1024px) */}
      <section
        className="hidden md:flex relative overflow-hidden flex items-center bg-no-repeat bg-cover hero-bg-animate"
        style={{
          backgroundImage: "url('/hero_back_with_dr.png')",
          backgroundPosition: "center center",
          backgroundSize: "100% 100%",
          backgroundColor: "#FAF7F2",
          height: "calc(100svh - 84px)",
          maxHeight: "720px",
          minHeight: "500px",
        }}
      >
        {/* Subtle gradient overlay to enhance readability of dark steel blue text */}
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to right, rgba(250, 247, 242, 0.95) 0%, rgba(250, 247, 242, 0.85) 40%, rgba(250, 247, 242, 0.2) 65%, rgba(250, 247, 242, 0) 80%)",
          }}
        />

        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 w-full relative z-10 py-10 lg:py-14">
          <div className="max-w-[540px] xl:max-w-[580px] flex flex-col items-start">
            {/* Badge */}
            <div className="w-full flex justify-center lg:justify-start">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/95 border border-[#DFAD56]/60 text-[#1A2B3C] shadow-sm text-center">
                <div className="w-4 h-4 rounded-full bg-[#DFAD56]/20 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-2.5 h-2.5 text-[#DFAD56]" />
                </div>
                Pakistan's Pioneers in Aesthetic Gynaecology & Regenerative Medicine
              </span>
            </div>

            {/* Headline */}
            <h1
              className="text-3xl md:text-4xl lg:text-[42px] xl:text-[46px] font-bold mt-5 leading-[1.18] tracking-tight"
              style={{ ...display, color: "var(--color-navy)" }}
            >
              Advancing Health. <br />
              Restoring Confidence. <br />
              <span style={{ color: "var(--color-gold)" }}>Where Science Meets Life.</span>
            </h1>

            {/* Description */}
            <p className="mt-4 text-[15px] text-[#2C3E50] leading-[1.65] max-w-[460px] font-medium">
              Combining advanced regenerative medicine, aesthetic excellence, and expert OB-GYN care
              to support the health and well-being of women and men.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                to="/book-appointment"
                className="btn-primary shimmer-btn-primary px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-md transition-transform active:scale-95"
                style={{ backgroundColor: C.secondary }}
              >
                <Calendar className="w-4 h-4" />
                Book Appointment
              </Link>
              <Link
                to="/treatments"
                className="btn-secondary px-6 py-3 rounded-xl font-semibold flex items-center gap-2 border border-[#DFAD56] bg-white/90 text-[#1A2B3C] shadow-sm hover:bg-white transition-transform active:scale-95"
              >
                Explore Treatments
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <TrustCards />

      {/* 2. COMPREHENSIVE CARE, TAILORED (TABS & 4-CARD GRID) */}
      <section className="specialties-section" style={{ backgroundColor: "#F5F7FA" }}>
        <style>{`
      .specialties-section {
        padding: 96px 0;
      }
      @media (max-width: 1024px) {
        .specialties-section {
          padding: 56px 0 !important;
        }
      }
      @media (max-width: 640px) {
        .specialties-section {
          padding: 40px 0 !important;
        }
      }
      .specialties-search-input {
        width: 100%;
        height: 52px;
        padding-left: 48px;
        padding-right: 48px;
        border-radius: 12px;
        border: 1px solid #ECEEF1;
        background-color: #FFFFFF;
        color: #2D4A6B;
        font-size: 15px;
        outline: none;
        transition: border-color 150ms ease, box-shadow 150ms ease;
      }
      .specialties-search-input::placeholder {
        color: #9AA3AF;
      }
      .specialties-search-input:focus {
        border-color: #2D4A6B !important;
        box-shadow: 0 0 0 3px rgba(45,74,107,0.08) !important;
      }
      .specialties-pill {
        height: 44px;
        padding: 0 20px;
        border-radius: 999px;
        border: 1px solid #ECEEF1;
        background-color: #FFFFFF;
        color: #2D4A6B;
        font-size: 14px;
        font-weight: 500;
        display: flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        transition: border-color 150ms ease, background-color 150ms ease, color 150ms ease;
        white-space: nowrap;
      }
      .specialties-pill:not(.active):hover {
        border-color: rgba(45, 74, 107, 0.3) !important;
      }
      .specialties-pill.active {
        background-color: #2D4A6B;
        color: #FFFFFF;
        border-color: #2D4A6B;
      }
      .specialties-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 24px;
        align-items: stretch;
      }
      @media (max-width: 1024px) {
        .specialties-grid {
          grid-template-columns: repeat(2, 1fr);
        }
      }
      @media (max-width: 640px) {
        .specialties-grid {
          grid-template-columns: 1fr;
        }
      }
      .specialties-card {
        border-radius: 16px;
        background-color: #FFFFFF;
        border: 1px solid #ECEEF1;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        transition: transform 200ms ease, box-shadow 200ms ease, border-color 200ms ease;
        position: relative;
        text-decoration: none;
      }
      .specialties-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 12px 24px rgba(45,74,107,0.08);
        border-color: transparent;
      }
      .specialties-card-img-wrap {
        width: 100%;
        aspect-ratio: 16/10;
        overflow: hidden;
        position: relative;
        border-radius: 16px 16px 0 0;
      }
      .specialties-card-img-wrap::after {
        content: "";
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(10,24,40,0.05) 0%, rgba(10,24,40,0.45) 100%);
        pointer-events: none;
        transition: opacity 300ms ease;
        z-index: 2;
      }
      .specialties-card-img {
        width: 100%;
        height: 100%;
        min-width: 100%;
        min-height: 100%;
        object-fit: cover;
        object-position: center;
        transition: transform 500ms cubic-bezier(0.16, 1, 0.3, 1), filter 500ms ease;
        display: block;
      }
      .specialties-card:hover .specialties-card-img {
        transform: scale(1.06);
        filter: brightness(1.03);
      }
      .specialties-card-icon-wrap {
        width: 100%;
        aspect-ratio: 16/10;
        overflow: hidden;
        position: relative;
        border-radius: 16px 16px 0 0;
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: #F5F7FA;
      }
      .specialties-card-icon {
        color: #2D4A6B;
        transition: transform 400ms ease;
      }
      .specialties-card:hover .specialties-card-icon {
        transform: scale(1.05);
      }
      .specialties-card-desc {
        font-size: 14px;
        color: #5B6472;
        line-height: 1.5;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        min-height: 42px;
      }
      .specialties-card-arrow {
        display: inline-block;
        transition: transform 150ms ease;
      }
      .specialties-card:hover .specialties-card-arrow {
        transform: translateX(4px);
      }
      .specialties-bottom-cta {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background-color: #C9A84C;
        color: #2D4A6B;
        padding: 14px 32px;
        border-radius: 10px;
        font-size: 14px;
        font-weight: 600;
        text-decoration: none;
        transition: background-color 200ms ease;
        cursor: pointer;
        border: none;
      }
      .specialties-bottom-cta:hover {
        background-color: #B8973F !important;
      }
      @media (max-width: 640px) {
        .specialties-card-mobile-hide {
          display: none !important;
        }
      }
    `}</style>

        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
          {/* 3. EYEBROW + HEADING + SUBHEADING */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "12px",
              }}
            >
              <span style={{ width: "24px", height: "1px", backgroundColor: "#C9A84C" }} />
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#C9A84C",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}
              >
                OUR SPECIALTIES
              </span>
              <span style={{ width: "24px", height: "1px", backgroundColor: "#C9A84C" }} />
            </div>

            <h2
              style={{
                fontSize: "32px",
                fontWeight: 700,
                color: "#2D4A6B",
                letterSpacing: "-0.01em",
                textAlign: "center",
                marginTop: "8px",
                fontFamily: "'Outfit', sans-serif",
                lineHeight: 1.2,
              }}
            >
              Comprehensive Care, Tailored
            </h2>

            <p
              style={{
                fontSize: "16px",
                fontWeight: 400,
                color: "#5B6472",
                lineHeight: 1.6,
                textAlign: "center",
                maxWidth: "560px",
                margin: "16px auto 0",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
            >
              Find exactly what you are looking for with our complete range of clinical services.
            </p>
          </div>

          {/* 4. SEARCH BAR */}
          <div
            style={{
              position: "relative",
              maxWidth: "480px",
              width: "100%",
              margin: "40px auto 0",
            }}
          >
            <Search
              size={18}
              style={{
                position: "absolute",
                left: "16px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#9AA3AF",
                pointerEvents: "none",
              }}
            />
            <input
              type="text"
              placeholder="Search treatments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="specialties-search-input"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                style={{
                  position: "absolute",
                  right: "16px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  color: "#9AA3AF",
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Clear
              </button>
            )}
          </div>

          {/* 5. FILTER PILLS */}
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              gap: "12px",
              justifyContent: "center",
              flexWrap: "wrap",
              marginTop: "32px",
            }}
          >
            {[
              { id: "aesthetic", label: "Aesthetic Treatments" },
              { id: "gynecology", label: "Gynecological Concerns" },
              { id: "obstetrics", label: "Obstetrics Care" },
              { id: "aesthetic-gynecology", label: "Aesthetic Gynecology" },
              { id: "dermatology", label: "Dermatology Treatments" },
            ].map((dept) => {
              const isActive = activeDept === dept.id;
              return (
                <button
                  key={dept.id}
                  onClick={() => setActiveDept(dept.id)}
                  className={`specialties-pill${isActive ? " active" : ""}`}
                >
                  {isActive && (
                    <span
                      style={{
                        width: "6px",
                        height: "6px",
                        borderRadius: "50%",
                        backgroundColor: "#C9A84C",
                        display: "inline-block",
                      }}
                    />
                  )}
                  {dept.label}
                </button>
              );
            })}
          </div>

          {/* 6. CARD GRID */}
          {(() => {
            const deptTreatments = treatmentsData.filter((t) => t.department === displayDept);
            const filtered = deptTreatments.filter((t) => {
              if (!displayQuery) return true;
              return (
                t.name.toLowerCase().includes(displayQuery.toLowerCase()) ||
                t.shortDescription.toLowerCase().includes(displayQuery.toLowerCase())
              );
            });

            if (filtered.length === 0) {
              return (
                <div
                  style={{
                    textAlign: "center",
                    padding: "80px 20px",
                    color: "#5B6472",
                    fontSize: "15px",
                    opacity: isFading ? 0 : 1,
                    transition: "opacity 100ms ease-in-out",
                  }}
                >
                  No treatments match your search in this category.
                </div>
              );
            }

            let displayed = filtered.slice(0, 4);
            if (displayDept === "dermatology" && !displayQuery) {
              const repSlugs = ["acne-vulgaris", "melasma", "psoriasis", "alopecia-hair-loss"];
              displayed = filtered.filter((t) => repSlugs.includes(t.slug)).slice(0, 4);
            }

            const getBadgeText = (t: (typeof displayed)[0]): string => {
              if (t.name.toLowerCase().includes("laser")) return "Advanced Tech";
              if (t.name.toLowerCase().includes("botox") || t.name.toLowerCase().includes("filler"))
                return "Most Booked";
              if (t.department === "gynecology") return "Specialist Care";
              if (t.department === "obstetrics") return "Expert Care";
              return "Signature";
            };

            const getBadgeType = (t: (typeof displayed)[0]): "navy" | "gold" => {
              const text = getBadgeText(t).toLowerCase();
              if (text.includes("most booked")) return "navy";
              return "gold";
            };

            return (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "48px",
                  marginTop: "48px",
                  opacity: isFading ? 0 : 1,
                  transition: "opacity 100ms ease-in-out",
                }}
              >
                <div className="specialties-grid">
                  {displayed.map((t, index) => {
                    const media = getTreatmentMedia(t.slug, t.department);
                    const badgeText = getBadgeText(t);
                    const badgeType = getBadgeType(t);

                    return (
                      <Link
                        key={t.slug}
                        to="/treatments/$department/$slug"
                        params={{ department: t.department, slug: t.slug }}
                        className={`specialties-card${index >= 3 ? " specialties-card-mobile-hide" : ""}`}
                      >
                        {media.type === "image" ? (
                          <div className="specialties-card-img-wrap">
                            {media.src ? (
                              <img
                                src={media.src}
                                alt={t.name}
                                className="specialties-card-img"
                                loading="lazy"
                              />
                            ) : (
                              /* Blank placeholder — no matching image yet */
                              <div
                                className="specialties-card-img"
                                style={{ background: "rgba(10,24,40,0.6)" }}
                              />
                            )}
                            <span
                              style={{
                                position: "absolute",
                                top: "12px",
                                left: "12px",
                                zIndex: 10,
                                padding: "6px 12px",
                                borderRadius: "8px",
                                fontSize: "11px",
                                fontWeight: 700,
                                textTransform: "uppercase",
                                letterSpacing: "0.06em",
                                backdropFilter: "blur(8px)",
                                WebkitBackdropFilter: "blur(8px)",
                                backgroundColor:
                                  badgeType === "navy"
                                    ? "rgba(10,24,40,0.85)"
                                    : "rgba(201,168,76,0.92)",
                                color: badgeType === "navy" ? "#FFFFFF" : "#1A2E40",
                                border:
                                  badgeType === "navy"
                                    ? "1px solid rgba(255,255,255,0.2)"
                                    : "1px solid rgba(255,255,255,0.4)",
                                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                              }}
                            >
                              {badgeText}
                            </span>
                          </div>
                        ) : (
                          <div className="specialties-card-icon-wrap">
                            <media.icon
                              size={48}
                              strokeWidth={1.5}
                              className="specialties-card-icon"
                            />
                            <span
                              style={{
                                position: "absolute",
                                top: "12px",
                                left: "12px",
                                zIndex: 10,
                                padding: "6px 12px",
                                borderRadius: "6px",
                                fontSize: "11px",
                                fontWeight: 600,
                                textTransform: "uppercase",
                                letterSpacing: "0.05em",
                                backdropFilter: "blur(4px)",
                                backgroundColor:
                                  badgeType === "navy"
                                    ? "rgba(45,74,107,0.85)"
                                    : "rgba(201,168,76,0.9)",
                                color: badgeType === "navy" ? "#FFFFFF" : "#1A2E40",
                              }}
                            >
                              {badgeText}
                            </span>
                          </div>
                        )}

                        <div
                          style={{
                            padding: "20px 20px 24px",
                            display: "flex",
                            flexDirection: "column",
                            flexGrow: 1,
                          }}
                        >
                          <h3
                            style={{
                              fontSize: "18px",
                              fontWeight: 700,
                              color: "#2D4A6B",
                              marginBottom: "8px",
                              textAlign: "left",
                              lineHeight: 1.3,
                              fontFamily: "'Outfit', sans-serif",
                            }}
                          >
                            {t.name}
                          </h3>
                          <p className="specialties-card-desc">{t.shortDescription}</p>
                          <div
                            style={{
                              height: "1px",
                              backgroundColor: "#ECEEF1",
                              margin: "16px 0",
                              width: "100%",
                            }}
                          />
                          <div
                            style={{
                              marginTop: "auto",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "flex-start",
                            }}
                          >
                            <span
                              className="specialties-card-cta"
                              style={{
                                fontSize: "14px",
                                fontWeight: 600,
                                color: "#C9A84C",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "4px",
                                transition: "color 150ms ease",
                              }}
                            >
                              Explore Treatment
                              <span className="specialties-card-arrow">→</span>
                            </span>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>

                <div
                  style={{
                    textAlign: "center",
                    marginTop: "0px",
                  }}
                >
                  <Link
                    to="/treatments/$department"
                    params={{ department: displayDept }}
                    className="specialties-bottom-cta"
                  >
                    View All {getDeptLabel(displayDept)} Treatments
                  </Link>
                </div>
              </div>
            );
          })()}
        </div>
      </section>
      {/* 3. ADVANCED SOLUTIONS (BENTO GRID) */}
      <section className="py-20 md:py-28 bg-surface">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span
              className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase block mb-4 flex items-center justify-center gap-3"
              style={{ color: "var(--color-gold)" }}
            >
              <span className="w-8 h-[1px] bg-gold"></span>
              ADVANCED TREATMENTS
              <span className="w-8 h-[1px] bg-gold"></span>
            </span>
            <h2
              className="text-3xl md:text-[2.75rem] font-bold mt-3 text-navy leading-tight"
              style={{ ...display }}
            >
              Advanced Solutions
            </h2>
            <p className="text-text-body text-[15px] mt-4 max-w-lg mx-auto">
              The treatments our patients trust most for noticeable, natural-looking results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-6">
            {/* Top Left - Wide Card */}
            <Link
              to="/treatments/$department/$slug"
              params={{ department: "aesthetic", slug: "botox" }}
              className="card-standard reveal-base group relative overflow-hidden h-[300px] md:h-[380px] md:col-span-7 flex flex-col justify-end p-8"
            >
              <img
                src="/botox.webp"
                alt="Botox"
                className="absolute inset-0 w-full h-full object-cover transition-transform ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1828]/90 via-[#0A1828]/30 to-transparent" />
              <div className="absolute top-6 left-6 bg-surface/20 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/30 text-[9px] font-extrabold tracking-widest text-white uppercase">
                AESTHETIC
              </div>
              <div className="relative z-10">
                <h3
                  className="text-2xl md:text-3xl font-bold text-white mb-2"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Botox (Face & Body)
                </h3>
                <p className="text-white/80 text-[13px] md:text-[14px]">
                  Reduce fine lines and wrinkles for a smoother look.
                </p>
              </div>
            </Link>

            {/* Top Right - Square Card */}
            <Link
              to="/treatments/$department/$slug"
              params={{ department: "aesthetic", slug: "hydrafacial" }}
              className="card-standard reveal-base group relative overflow-hidden h-[300px] md:h-[380px] md:col-span-5 flex flex-col justify-end p-8"
              style={{ transitionDelay: "100ms" }}
            >
              <img
                src="/hydrafacial.webp"
                alt="Hydrafacial"
                className="absolute inset-0 w-full h-full object-cover transition-transform ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1828]/90 via-[#0A1828]/30 to-transparent" />
              <div className="absolute top-6 left-6 bg-surface/20 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/30 text-[9px] font-extrabold tracking-widest text-white uppercase">
                AESTHETIC
              </div>
              <div className="relative z-10">
                <h3
                  className="text-2xl font-bold text-white mb-2"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Medical Grade HydraFacials
                </h3>
              </div>
            </Link>

            {/* Bottom Left - Square Card */}
            <Link
              to="/treatments/$department/$slug"
              params={{ department: "aesthetic", slug: "laser-hair-removal" }}
              className="card-standard reveal-base group relative overflow-hidden h-[300px] md:h-[380px] md:col-span-5 flex flex-col justify-end p-8"
            >
              <img
                src="/laser.webp"
                alt="Laser Hair Removal"
                className="absolute inset-0 w-full h-full object-cover transition-transform ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1828]/90 via-[#0A1828]/30 to-transparent" />
              <div className="absolute top-6 left-6 bg-surface/20 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/30 text-[9px] font-extrabold tracking-widest text-white uppercase">
                AESTHETIC
              </div>
              <div className="relative z-10">
                <h3
                  className="text-2xl font-bold text-white mb-2"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Laser Hair Removal
                </h3>
              </div>
            </Link>

            {/* Bottom Right - Wide Card */}
            <Link
              to="/treatments/$department/$slug"
              params={{ department: "aesthetic", slug: "fillers" }}
              className="card-standard reveal-base group relative overflow-hidden h-[300px] md:h-[380px] md:col-span-7 flex flex-col justify-end p-8"
              style={{ transitionDelay: "100ms" }}
            >
              <img
                src="/dermal_fillers.webp"
                alt="Dermal Fillers"
                className="absolute inset-0 w-full h-full object-cover transition-transform ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1828]/90 via-[#0A1828]/30 to-transparent" />
              <div className="absolute top-6 left-6 bg-surface/20 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/30 text-[9px] font-extrabold tracking-widest text-white uppercase">
                AESTHETIC
              </div>
              <div className="relative z-10">
                <h3
                  className="text-2xl md:text-3xl font-bold text-white mb-2"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Dermal Fillers
                </h3>
                <p className="text-white/80 text-[13px] md:text-[14px]">
                  Restore lost volume and enhance your natural contours.
                </p>
              </div>
            </Link>
          </div>

          <div className="text-center mt-12">
            <Link to="/treatments" className="btn-primary">
              View All Treatments
            </Link>
          </div>
        </div>
      </section>


      {/* 4. BEFORE & AFTER RESULTS */}
      <BeforeAfterCarousel />

      {/* 5. PATIENT STORIES */}
      <section className="py-20 md:py-28 bg-surface">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="text-left reveal-base">
              <span
                className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase block mb-4 flex items-center gap-3"
                style={{ color: "var(--color-gold)" }}
              >
                PATIENT STORIES
              </span>
              <h2
                className="text-3xl md:text-[2.75rem] font-bold mt-3 text-navy leading-tight"
                style={{ ...display }}
              >
                Trusted by Patients Like You
              </h2>
            </div>
            <Link to="/testimonials" className="btn-primary">
              Read More Stories
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-6">
            {[
              {
                quote:
                  "Dr. Farha is incredibly kind and professional. She made me feel comfortable and answered all my questions with patience.",
                name: "Sana Malik",
                city: "Wah Cantt",
                avatar: "/avatar-sana.webp",
              },
              {
                quote:
                  "The results exceeded my expectations! Highly recommend DFJ Clinics for anyone seeking aesthetic gynecology care.",
                name: "Maryam A.",
                city: "Islamabad",
                avatar: "/avatar-maryam.webp",
              },
              {
                quote:
                  "Every visit has been a positive experience. The clinic is modern, clean, and the staff is very caring.",
                name: "Fatima Zahra",
                city: "Taxila",
                avatar: "/avatar-fatima.webp",
              },
              {
                quote:
                  "Professional care and real results. The hair transplant consultation was thorough and the team made me feel comfortable throughout.",
                name: "Ahmed R.",
                city: "Wah Cantt",
                avatar: "/avatar-ahmed.webp",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="card-standard reveal-base flex flex-col justify-between h-full"
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div>
                  <div className="flex text-gold gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" className="text-gold" />
                    ))}
                  </div>
                  <p className="text-[14px] italic text-navy/80 leading-relaxed mb-8 font-medium">
                    "{item.quote}"
                  </p>
                </div>
                <div className="mt-auto pt-5 border-t border-[#D0DAE6] flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-[#D0DAE6]">
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[14px] font-bold text-[#1E2D3D] flex items-center gap-1">
                      {item.name}
                      <div className="w-3 h-3 rounded-full bg-[#4CAF7D] text-white flex items-center justify-center">
                        <svg
                          className="w-2 h-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="3"
                            d="M5 13l4 4L19 7"
                          ></path>
                        </svg>
                      </div>
                    </span>
                    <span className="text-[12px] text-text-body font-medium">{item.city}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FINAL CTA BANNER */}
      <section className="py-20 bg-surface">
        <div className="max-w-[1000px] mx-auto px-5">
          <div className="card-standard reveal-base relative overflow-hidden bg-navy !border-white/10">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,168,76,0.12)_0%,rgba(45,74,107,0)_60%)] pointer-events-none" />

            <div className="flex flex-col md:flex-row items-center justify-between p-10 md:p-16 relative z-10 gap-10">
              <div className="text-center md:text-left flex-1">
                <h2
                  className="text-3xl md:text-4xl font-bold text-white mb-8 leading-tight"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Your Journey to Confidence
                  <br className="hidden md:block" /> Starts Here
                </h2>

                <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                  <Link to="/book-appointment" className="btn-primary">
                    <Calendar size={16} />
                    Book Appointment
                  </Link>
                  <a href={WA} className="btn-whatsapp">
                    <MessageCircle size={16} />
                    Chat With Us on WhatsApp
                  </a>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-2 text-white/70 text-[10px] sm:text-xs font-semibold tracking-widest uppercase">
                  <div className="flex items-center gap-1.5">
                    <Lock size={14} className="text-gold" />
                    <span>Private & Confidential</span>
                  </div>
                  <span className="text-white/30 hidden sm:inline">•</span>
                  <div className="flex items-center gap-1.5">
                    <User size={14} className="text-gold" />
                    <span>Expert Care</span>
                  </div>
                </div>
              </div>

              <div className="hidden md:block w-40 h-40 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-white/10 shadow-2xl flex-shrink-0">
                <img src="/dr.webp" alt="Dr. Farha Javaid" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
