import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  Star,
  MessageCircle,
  Search,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Share2,
  Calendar,
  X,
  Plus,
  ArrowRight,
  ShieldCheck,
  Award,
  AlertCircle,
  ExternalLink,
  CheckCircle,
  Stethoscope,
  Users,
} from "lucide-react";

const SITE_TITLE = "Patient Testimonials & Reviews — DFJ Clinics | Dr. Farha Javaid";
const SITE_DESC =
  "Read verified patient reviews, success stories, and clinical treatment feedback for Dr. Farha Javaid's aesthetic and gynecological therapies in Wah Cantt.";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESC },
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESC },
    ],
    links: [{ rel: "canonical", href: "/testimonials" }],
  }),
  component: TestimonialsComponent,
});

const display = { fontFamily: "'Outfit', sans-serif" };

const TABS = [
  { id: "all", label: "All Reviews" },
  { id: "aesthetic", label: "Aesthetic Medicine" },
  { id: "gynecology", label: "Gynecological Concerns" },
  { id: "obstetrics", label: "Obstetrics Care" },
  { id: "aesthetic-gynecology", label: "Aesthetic Gynecology" },
];

const reviews = [
  {
    id: 1,
    name: "Zainab Fatima",
    category: "gynecology",
    categoryLabel: "Gynecology",
    title: "Remarkable PCOS Recovery Journey",
    excerpt:
      "I am highly satisfied with the doctor. For years I struggled with irregular cycles and weight gain. Dr. Farha's structured plan regulated my cycle...",
    text: "I am highly satisfied with the doctor. For years I struggled with irregular cycles and weight gain. Dr. Farha's structured plan helped me regulate my cycle and balance my hormones safely. She took the time to explain the root causes of PCOS and didn't just prescribe temporary pills. The lifestyle changes, combined with gentle clinical therapies, worked wonders. Highly recommend!",
    rating: 5,
    date: "Dec 14, 2025",
    tagColor: "bg-navy/10 text-navy",
    avatar: "/avatar_fatima.webp",
    verified: true,
  },
  {
    id: 2,
    name: "Mahreen K.",
    category: "aesthetic",
    categoryLabel: "Aesthetics",
    title: "Complete Acne Treatment Success",
    excerpt:
      "I took different combinations related to acne and I got very good results. My active breakout spots cleared up completely under her care...",
    text: "I took different combinations related to acne and I got very good results. My active breakout spots cleared up completely under her care. The doctor guided me every step of the way with expert advice. Highly recommended. I had severe hormonal breakouts that left dark spots, but the custom facial therapies and chemical peels did absolute magic for my skin confidence.",
    rating: 5,
    date: "Jan 03, 2026",
    tagColor: "bg-gold/15 text-[#8B6914]",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120&h=120",
    verified: true,
  },
  {
    id: 3,
    name: "Sana Khan",
    category: "aesthetic-gynecology",
    categoryLabel: "Aesthetic Gynecology",
    title: "Comfortable Vaginal Rejuvenation",
    excerpt:
      "Very satisfying... I highly recommend DFJ Clinic. The laser tightening procedure was completely pain-free, done in a highly private setting...",
    text: "Very satisfying... I highly recommend DFJ Clinic. The laser tightening procedure was completely pain-free, done in a highly private and comfortable setting. You should definitely visit. The staff was incredibly discreet and respectful of my privacy. The clinical standard is top-notch and comparable to international centers.",
    rating: 5,
    date: "Feb 18, 2026",
    tagColor: "bg-navy/5 border border-navy/20 text-navy",
    avatar: "/avatar_sana.webp",
    verified: true,
  },
  {
    id: 4,
    name: "Fatima Zahra",
    category: "aesthetic-gynecology",
    categoryLabel: "Aesthetic Gynecology",
    title: "Transformative PRP Care & Recovery",
    excerpt:
      "Another satisfied client at DFJ Clinics. Visible transformation through expert vaginal PRP care. Relieved deep irritation issues that I felt...",
    text: "Another satisfied client at DFJ Clinics. Visible transformation through expert vaginal PRP care. Relieved deep irritation and dryness issues that I felt for months. Highly recommend her services! The staff was supportive and made sure I felt comfortable throughout.",
    rating: 5,
    date: "Mar 10, 2026",
    tagColor: "bg-navy/5 border border-navy/20 text-navy",
    avatar: "/avatar-fatima.webp",
    verified: true,
  },
  {
    id: 5,
    name: "Muhammad Harris",
    category: "obstetrics",
    categoryLabel: "Obstetrics",
    title: "Safe and Guided Delivery Support",
    excerpt:
      "I am satisfied with the doctor. Best Gynecologist in Wah Cantt. Great Experience. Good Staff. They managed our delivery care with absolute safety...",
    text: "I am satisfied with the doctor. Best Gynecologist in Wah Cantt. Great Experience. Good Staff. Good Clinic. They managed our delivery care with absolute safety and provided warm encouragement at every stage of labor.",
    rating: 5,
    date: "Nov 22, 2025",
    tagColor: "bg-[#334D66]/10 text-navy",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=120&h=120",
    verified: true,
  },
  {
    id: 6,
    name: "Hamza Ali",
    category: "aesthetic",
    categoryLabel: "Aesthetics",
    title: "Advanced Carbon Laser Peel Result",
    excerpt:
      "I got very good results for active acne and scar reduction using their carbon laser peel. The staff is very friendly and the clinic environment is premium...",
    text: "I got very good results for active acne and scar reduction using their carbon laser peel. The staff is very friendly and the clinic environment is premium. The laser device used is modern and results were visible from the second session itself.",
    rating: 5,
    date: "Mar 28, 2026",
    tagColor: "bg-gold/15 text-[#8B6914]",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120&h=120",
    verified: true,
  },
  {
    id: 7,
    name: "Ayesha Bibi",
    category: "gynecology",
    categoryLabel: "Gynecology",
    title: "Chronic UTI Control & Prevention",
    excerpt:
      "I was suffering from repeated bladder infections for over two years. Dr. Farha's targeted diagnostics and prevention guidelines broke the cycle...",
    text: "I was suffering from repeated bladder infections for over two years. Dr. Farha's targeted urinalysis, lifestyle counseling, and prevention guidelines broke the cycle of pain. I am so grateful to have a doctor who looks at long-term recovery instead of just prescribing random antibiotics.",
    rating: 5,
    date: "Jan 19, 2026",
    tagColor: "bg-navy/10 text-navy",
    avatar: "/avatar_maryam.webp",
    verified: true,
  },
  {
    id: 8,
    name: "Hina R.",
    category: "obstetrics",
    categoryLabel: "Obstetrics",
    title: "Painless Epidural Birth Experience",
    excerpt:
      "I was terrified of labor pains, but Dr. Farha's painless delivery service using an epidural was a dream. I was awake, active, and holding my baby...",
    text: "I was terrified of labor pains, but Dr. Farha's painless delivery service using an epidural was a dream. I was awake, active, and holding my baby with zero exhaustion. The medical monitoring was outstanding throughout the entire delivery process.",
    rating: 5,
    date: "May 02, 2026",
    tagColor: "bg-[#334D66]/10 text-navy",
    avatar: "/avatar-maryam.webp",
    verified: true,
  },
  {
    id: 9,
    name: "Sadia M.",
    category: "aesthetic-gynecology",
    categoryLabel: "Aesthetic Gynecology",
    title: "Outpatient Labiaplasty Surgery Care",
    excerpt:
      "I had a labiaplasty performed by Dr. Farha Javaid. She is extremely professional, patient, and made me feel safe. Dissolvable stitches healed perfectly...",
    text: "I had a labiaplasty performed by Dr. Farha Javaid. She is extremely professional, patient, and made me feel safe. The dissolvable stitches healed perfectly without scarring. Utmost privacy was maintained throughout my clinical journey.",
    rating: 5,
    date: "Feb 05, 2026",
    tagColor: "bg-navy/5 border border-navy/20 text-navy",
    avatar:
      "https://images.unsplash.com/photo-1594744803329-e58b31de215f?auto=format&fit=crop&q=80&w=120&h=120",
    verified: true,
  },
  {
    id: 10,
    name: "Naila K.",
    category: "gynecology",
    categoryLabel: "Gynecology",
    title: "Uterine Fibroid Medical Plan",
    excerpt:
      "Excellent surgical care. My fibroid pressure issues were treated via conservative medical therapies first, then safe outpatient care...",
    text: "Excellent surgical care. My fibroid pressure issues were treated via conservative medical therapies first, then safe outpatient care. Highly recommend her clinical diagnostics and conservative approach to surgery.",
    rating: 5,
    date: "Jun 11, 2026",
    tagColor: "bg-navy/10 text-navy",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120&h=120",
    verified: true,
  },
  {
    id: 11,
    name: "Zoya Ahmed",
    category: "aesthetic",
    categoryLabel: "Aesthetics",
    title: "High Grade HydraFacial Skin Treatment",
    excerpt:
      "Amazing HydraFacial. It cleaned out all blackheads and gave an instant radiant glow. The therapist was gentle and used authentic medical boosters...",
    text: "Amazing HydraFacial. It cleaned out all blackheads and gave an instant radiant glow. The therapist was gentle and used authentic medical boosters. The clinic environment is so clean and peaceful, it feels like a luxury retreat.",
    rating: 5,
    date: "Jun 18, 2026",
    tagColor: "bg-gold/15 text-[#8B6914]",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=120&h=120",
    verified: true,
  },
  {
    id: 12,
    name: "Maryam W.",
    category: "obstetrics",
    categoryLabel: "Obstetrics",
    title: "Successful Fertility Support Journey",
    excerpt:
      "After 2 years of struggle, we visited Dr. Farha Javaid for fertility tracking. Her precise ovulation management and dietary guidance worked...",
    text: "After 2 years of struggle, we visited Dr. Farha Javaid for fertility tracking. Her precise ovulation management and dietary guidance worked. We are holding our baby now and couldn't be happier with our treatment experience!",
    rating: 5,
    date: "Apr 29, 2026",
    tagColor: "bg-[#334D66]/10 text-navy",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120&h=120",
    verified: true,
  },
];

const FEATURED_REVIEWS = [
  {
    quote:
      "Very satisfying... I highly recommend DFJ Clinic. The laser tightening procedure was completely pain-free, done in a highly private and comfortable setting. You should definitely visit.",
    name: "Sana Khan",
    treatment: "Aesthetic Gynecology Client",
    stars: 5,
    badge: "Featured Success Story",
    avatar: "/avatar_sana.webp",
    category: "aesthetic-gynecology",
    reviewId: 3,
  },
  {
    quote:
      "I took different combinations related to acne and I got very good results. My active breakout spots cleared up completely under her care. The doctor guided me every step of the way.",
    name: "Mahreen K.",
    treatment: "Aesthetic Dermatology Client",
    stars: 5,
    badge: "Clinical Skin Transformation",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150",
    category: "aesthetic",
    reviewId: 2,
  },
  {
    quote:
      "I am highly satisfied with the doctor. For years I struggled with irregular cycles and weight gain. Dr. Farha's structured plan helped me regulate my cycle and balance my hormones safely.",
    name: "Zainab Fatima",
    treatment: "PCOS Care Patient",
    stars: 5,
    badge: "Hormonal Health Recovery",
    avatar: "/avatar_fatima.webp",
    category: "gynecology",
    reviewId: 1,
  },
];

function TestimonialsComponent() {
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [visibleCount, setVisibleCount] = useState(6);
  const [selectedReview, setSelectedReview] = useState<(typeof reviews)[0] | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % FEATURED_REVIEWS.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % FEATURED_REVIEWS.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + FEATURED_REVIEWS.length) % FEATURED_REVIEWS.length);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top <= 0) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
    );
  }, [visibleCount, activeTab, searchQuery, sortBy]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedReview(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filtered = reviews.filter((r) => {
    const matchesTab = activeTab === "all" ? true : r.category === activeTab;
    const matchesSearch =
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "newest") return b.id - a.id;
    if (sortBy === "oldest") return a.id - b.id;
    return a.title.localeCompare(b.title);
  });

  const displayedReviews = sorted.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 6);
  };

  const handleShare = (rev: (typeof reviews)[0], platform: "whatsapp" | "facebook") => {
    const shareText = `Check out this patient success story at DFJ Clinics: "${rev.title}" - ${rev.excerpt}`;
    const pageUrl = window.location.href;
    if (platform === "whatsapp") {
      window.open(
        `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + " " + pageUrl)}`,
        "_blank",
      );
    } else {
      window.open(
        `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`,
        "_blank",
      );
    }
  };

  return (
    <div className="bg-background text-navy font-sans min-h-screen pb-20 md:pb-24">
      <style>{`
 .reveal {
 opacity: 0;
 transform: translateY(15px);
 transition: opacity 0.5s ease-out, transform 0.5s ease-out;
 }
 .reveal.visible {
 opacity: 1;
 transform: translateY(0);
 }
 .reveal-delay-100 { transition-delay: 100ms; }
 .reveal-delay-200 { transition-delay: 200ms; }
 .reveal-delay-300 { transition-delay: 300ms; }
 .reveal-delay-400 { transition-delay: 400ms; }
 
 .form-input {
 border: 1.5px solid #EAE6DF;
 border-radius: 6px;
 padding: 12px 14px;
 font-size: 13px;
 background-color: #FFFFFF;
 color: #2D4A6B;
 outline: none;
 transition: all 0.2s ease-in-out;
 }
 .form-input:focus {
 border-color: #C9A84C;
 box-shadow: 0 0 0 3px rgba(201,168,76,0.1);
 }
 .hide-scrollbar::-webkit-scrollbar {
 display: none;
 }
 .hide-scrollbar {
 -ms-overflow-style: none;
 scrollbar-width: none;
 }
 `}</style>

      {/* HERO SECTION */}
      <section className="relative w-full pt-16 pb-12 md:pt-24 md:pb-20 overflow-hidden bg-background flex items-center md:min-h-[500px] lg:min-h-[550px]">
        {/* Subtle background element behind text */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/4 w-[150%] h-[150%] bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.06)_0%,rgba(248,245,240,0)_70%)] rounded-full -z-10 pointer-events-none" />

        <div className="max-w-[1200px] w-full mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-10 md:gap-12 lg:gap-16">
            {/* HERO TEXT: Left aligned */}
            <div className="w-full md:w-[55%] flex flex-col items-start text-left relative pt-6 md:pt-0">
              {/* Optional Breadcrumb */}
              <nav
                aria-label="Breadcrumb"
                className="mb-4 flex items-center gap-2 text-[10px] md:text-xs text-navy/40 font-medium"
              >
                <Link to="/" className="hover:text-navy transition-colors duration-200">
                  Home
                </Link>
                <span>/</span>
                <span className="text-navy/60">Testimonials</span>
              </nav>

              <span className="reveal-base text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase text-gold mb-5 flex items-center gap-3">
                <span className="w-8 h-[1px] bg-gold"></span> PATIENT SUCCESS STORIES
              </span>
              <h1
                className="reveal-base text-[2.5rem] sm:text-[3.25rem] md:text-[3.5rem] lg:text-[4rem] font-bold text-navy leading-[1.1] mb-5 max-w-[600px]"
                data-delay="100ms"
                style={display}
              >
                Real Stories, Real Results
              </h1>
              <p
                className="reveal-base text-[14px] md:text-[16px] text-navy/70 leading-relaxed mb-8 max-w-md md:max-w-[460px] lg:max-w-[500px] text-left"
                data-delay="200ms"
              >
                Empathetic care, restorative therapies, and clinical excellence. Read verified
                reviews from women who have trusted Dr. Farha Javaid with their journeys.
              </p>

              <div
                className="reveal-base flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-2"
                data-delay="300ms"
              >
                <Link to="/book-appointment" className="btn-primary">
                  <Calendar size={18} />
                  Book Consultation
                </Link>
              </div>
            </div>

            {/* HERO RIGHT: Trust Stat Card */}
            <div
              className="w-full md:w-[45%] flex justify-start lg:justify-end reveal-base "
              data-delay="400ms"
            >
              <div className="card-standard flex flex-col gap-8 relative overflow-hidden">
                {/* Decorative background accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-bl-[100px] pointer-events-none" />

                <div className="flex flex-col gap-2 relative z-10">
                  <div className="flex gap-1 text-gold mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={20} fill="currentColor" />
                    ))}
                  </div>
                  <h4 className="text-[1.75rem] font-bold text-navy mb-2" style={display}>
                    4.9/5 Rating
                  </h4>
                  <p className="text-[14px] text-navy/70 leading-relaxed text-left">
                    From 200+ verified patient cases across obstetrics, gynecology, and aesthetic
                    treatments.
                  </p>
                </div>

                <div className="w-full h-[1px] bg-[#EAE6DF]" />

                <div className="flex flex-col gap-2 relative z-10">
                  <div className="flex items-center gap-2 text-gold mb-1">
                    <ShieldCheck size={22} />
                    <span className="text-[11px] font-bold uppercase tracking-widest text-navy/50">
                      Clinical Standard
                    </span>
                  </div>
                  <h4 className="text-[1.3rem] font-bold text-navy mb-1" style={display}>
                    Trusted Feedback
                  </h4>
                  <p className="text-[13px] text-navy/70 leading-relaxed text-left">
                    Every review represents a real, verified patient journey at DFJ Clinics,
                    ensuring absolute transparency.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED CAROUSEL SECTION */}
      <section className="py-12 md:py-20 bg-background border-b border-border-subtle w-full">
        <div className="max-w-[1200px] w-full mx-auto px-6 reveal-base">
          <div className="mb-10 text-left">
            <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase text-gold block text-left mb-2 flex items-center gap-3">
              <span className="w-6 h-[1px] bg-gold"></span> SPOTLIGHT STORIES
            </span>
            <h2
              className="text-[1.75rem] md:text-3xl lg:text-4xl font-bold text-navy text-left"
              style={display}
            >
              Featured Patient Experiences
            </h2>
          </div>

          <div className="card-standard relative overflow-hidden">
            {/* Decorative Gold Quotation Mark in Background */}
            <span className="absolute top-4 right-8 text-[12rem] text-gold/5 font-serif pointer-events-none leading-none select-none">
              “
            </span>

            <div className="relative min-h-[360px] md:min-h-[220px] flex items-center justify-center w-full">
              {FEATURED_REVIEWS.map((slide, idx) => {
                const isActive = currentSlide === idx;
                return (
                  <div
                    key={idx}
                    className={`transition-all duration-300er ease-in-out absolute w-full flex flex-col md:flex-row gap-6 md:gap-10 items-start text-left ${isActive ? "opacity-100 relative z-10" : "opacity-0 pointer-events-none z-0"}`}
                  >
                    <div className="shrink-0 relative">
                      <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-[3px] border-white shadow-md bg-background">
                        <img
                          src={slide.avatar}
                          alt={slide.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>
                      {/* Anchored correctly to bottom-right curve */}
                      <span className="absolute bottom-1 right-2 bg-[#25D366] text-white rounded-full p-1.5 border-[2px] border-white shadow-sm flex items-center justify-center">
                        <ShieldCheck size={14} />
                      </span>
                    </div>

                    <div className="flex-1 text-left relative w-full pt-2">
                      <span className="text-[9px] font-bold tracking-widest uppercase px-2.5 py-1 rounded border border-navy/10 bg-navy/5 text-navy inline-block mb-4">
                        {slide.badge}
                      </span>
                      <blockquote
                        className="text-[15px] md:text-[18px] italic text-navy/90 leading-relaxed font-medium mb-6 relative z-10"
                        style={display}
                      >
                        "{slide.quote}"
                      </blockquote>
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-t border-border-subtle pt-4 text-left">
                        <div>
                          <span className="text-[13px] font-bold text-navy block">
                            {slide.name}
                          </span>
                          <span className="text-[10px] text-navy/50 font-semibold uppercase tracking-wider block mt-0.5">
                            {slide.treatment}
                          </span>
                        </div>
                        <div className="flex text-gold gap-0.5">
                          {[...Array(slide.stars)].map((_, i) => (
                            <Star key={i} size={14} fill="currentColor" />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Ghost Carousel Arrows */}
            <div className="flex justify-start md:justify-end items-center gap-3 mt-8 md:mt-6 pt-4 border-t border-border-subtle md:border-t-0 md:pt-0">
              <button
                onClick={handlePrevSlide}
                className="w-10 h-10 rounded-full flex items-center justify-center bg-surface border border-border-subtle text-navy/50 hover:border-gold hover:text-gold hover:bg-background transition-all shadow-sm focus:outline-none"
              >
                <ChevronLeft size={18} />
              </button>
              <div className="flex items-center gap-2 mx-2">
                {FEATURED_REVIEWS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${currentSlide === idx ? "w-6 bg-gold" : "w-2 bg-[#EAE6DF] hover:bg-navy/30"}`}
                  />
                ))}
              </div>
              <button
                onClick={handleNextSlide}
                className="w-10 h-10 rounded-full flex items-center justify-center bg-surface border border-border-subtle text-navy/50 hover:border-gold hover:text-gold hover:bg-background transition-all shadow-sm focus:outline-none"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FILTER & SEARCH */}
      <section className="py-6 bg-background sticky top-[60px] md:top-[72px] w-full z-40 shadow-[0_4px_20px_rgba(45,74,107,0.03)] border-b border-border-subtle">
        <div className="max-w-[1200px] w-full mx-auto px-6 flex flex-col gap-6">
          <div className="flex overflow-x-auto hide-scrollbar gap-2 md:gap-3 pb-2 md:pb-0">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setVisibleCount(6);
                  }}
                  className={`shrink-0 px-5 py-2.5 rounded-full text-[11px] font-bold tracking-wide uppercase transition-all duration-200 border ${
                    isActive
                      ? "bg-navy text-white border-navy"
                      : "bg-surface text-navy/60 border-border-subtle hover:border-gold hover:text-navy hover:shadow-sm"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col md:flex-row gap-4 items-center justify-between w-full pb-2 md:pb-0">
            <div className="relative w-full md:max-w-md">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-navy/40">
                <Search size={16} />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(6);
                }}
                placeholder="Search reviews by condition, treatment, or name..."
                className="input-standard w-full !pl-10"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-navy/40 hover:text-navy"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <div className="w-full md:w-auto flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-3">
              <label
                htmlFor="sort-reviews"
                className="text-[11px] font-bold uppercase tracking-wider text-navy/50 shrink-0 hidden md:block"
              >
                Sort By
              </label>
              <div className="relative w-full md:w-[200px]">
                <select
                  id="sort-reviews"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="input-standard"
                >
                  <option value="newest">Newest Patient Cases</option>
                  <option value="oldest">Older Patient Cases</option>
                  <option value="alphabetical">Alphabetical (Title)</option>
                </select>
                <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-navy/50">
                  <ChevronDown size={16} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEW CARDS GRID */}
      <section className="py-12 w-full">
        <div className="max-w-[1200px] w-full mx-auto px-6">
          {filtered.length === 0 ? (
            <div className="text-center py-16 bg-surface border border-border-subtle rounded-xl max-w-lg mx-auto shadow-sm">
              <AlertCircle size={36} className="mx-auto text-navy/20 mb-3" />
              <h3 className="text-lg font-bold text-navy mb-2" style={display}>
                No Reviews Found
              </h3>
              <p className="text-[13px] text-navy/60 leading-relaxed px-6">
                We couldn't find any patient stories matching your search.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
              {displayedReviews.map((rev, i) => (
                <article
                  key={rev.id}
                  className="card-standard reveal-base flex flex-col justify-between h-full group text-left cursor-pointer relative overflow-hidden"
                  style={{ transitionDelay: `${(i % 6) * 80}ms` }}
                  onClick={() => setSelectedReview(rev)}
                >
                  {/* Decorative faint quote mark top right corner */}
                  <div className="absolute top-4 right-4 text-slate-100 group-hover:text-gold/5 transition-colors duration-300 pointer-events-none">
                    <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 32 32">
                      <path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H6c0-2.2 1.8-4 4-4V8zm18 0c-3.3 0-6 2.7-6 6v10h10V14H24c0-2.2 1.8-4 4-4V8z" />
                    </svg>
                  </div>

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-5 flex-wrap gap-2">
                      <span
                        className={`text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded ${rev.tagColor}`}
                      >
                        {rev.categoryLabel}
                      </span>
                      <div className="flex text-gold gap-0.5">
                        {[...Array(rev.rating)].map((_, idx) => (
                          <Star key={idx} size={13} fill="currentColor" />
                        ))}
                      </div>
                    </div>
                    <h3
                      className="text-[16px] font-bold text-navy leading-snug mb-3 group-hover:text-gold transition-colors"
                      style={display}
                    >
                      "{rev.title}"
                    </h3>
                    <p className="text-[13px] text-navy/70 leading-relaxed italic line-clamp-4 text-left">
                      "{rev.excerpt}"
                    </p>
                    <button className="text-[11px] font-bold text-gold uppercase tracking-widest mt-5 border-b border-transparent group-hover:border-gold transition-colors pb-0.5 inline-flex items-center gap-1.5 text-left">
                      Read Full Story{" "}
                      <Plus
                        size={12}
                        className="group-hover:rotate-90 transition-transform duration-300"
                      />
                    </button>
                  </div>

                  <div className="mt-8 pt-5 border-t border-border-subtle flex items-center justify-between relative z-10">
                    <div className="flex items-center gap-3">
                      <div className="relative shrink-0">
                        <div className="w-10 h-10 rounded-full overflow-hidden border border-border-subtle bg-background">
                          <img
                            src={rev.avatar}
                            alt={rev.name}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>
                        <span className="absolute -bottom-0.5 -right-0.5 bg-[#25D366] text-white rounded-full p-0.5 border-[1.5px] border-white shadow-sm flex items-center justify-center">
                          <CheckCircle size={9} fill="currentColor" />
                        </span>
                      </div>
                      <div className="text-left">
                        <span className="text-[13px] font-bold text-navy block">{rev.name}</span>
                        <span className="text-[9px] text-navy/50 uppercase tracking-widest font-semibold flex items-center gap-1 mt-0.5">
                          <ShieldCheck size={11} className="text-[#25D366]" /> Verified
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleShare(rev, "whatsapp");
                        }}
                        className="p-1.5 rounded bg-background hover:bg-surface border border-transparent hover:border-border-subtle hover:text-[#25D366] transition-all shadow-sm"
                      >
                        <MessageCircle size={14} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {filtered.length > visibleCount && (
            <div className="mt-14 text-center reveal-base">
              <button onClick={handleLoadMore} className="btn-secondary">
                Load More Reviews
              </button>
            </div>
          )}
        </div>
      </section>

      {/* SHARE CTA */}
      <section className="py-8 md:py-12 w-full reveal-base">
        <div className="max-w-[1200px] w-full mx-auto px-6">
          <div className="card-standard text-left relative overflow-hidden flex flex-col items-start w-full">
            <div className="flex gap-4 items-start mb-6">
              <div className="relative shrink-0">
                <div className="absolute inset-0 bg-gold/20 rounded-full blur-md" />
                <div className="relative bg-surface border border-border-subtle rounded-full p-3 shadow-sm">
                  <Award className="text-gold" size={28} />
                </div>
              </div>
              <div className="pt-1">
                <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase text-gold block mb-2 flex items-center gap-3">
                  <span className="w-6 h-[1px] bg-gold"></span> GET INVOLVED
                </span>
                <h3 className="text-[1.75rem] md:text-3xl font-bold text-navy" style={display}>
                  Share Your Personal Story
                </h3>
              </div>
            </div>

            <p className="text-[13px] md:text-[15px] text-navy/70 leading-relaxed max-w-2xl mb-8">
              Your journey could provide the guidance and encouragement another woman needs. If you
              have been treated by Dr. Farha Javaid, please consider sharing your clinical
              experience with the community.
            </p>

            <div className="flex flex-col sm:flex-row justify-start gap-4 w-full">
              <a
                href="https://www.google.com/maps/place/Dr+Farha+Javaid+Clinics"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Write Review on Google
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FULL STORY DETAIL MODAL */}
      {selectedReview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-all"
          onClick={() => setSelectedReview(null)}
        >
          <div
            className="bg-surface rounded-none border-t-[3px] border-gold w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 md:p-10 shadow-2xl relative text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedReview(null)}
              className="absolute top-4 right-4 p-2 rounded-full border border-border-subtle hover:bg-background text-navy/50 hover:text-navy transition-colors focus:outline-none"
            >
              <X size={16} />
            </button>

            <div className="flex items-center gap-4 flex-wrap pb-6 border-b border-border-subtle">
              <div className="relative shrink-0">
                <div className="w-14 h-14 rounded-full overflow-hidden border border-border-subtle bg-background">
                  <img
                    src={selectedReview.avatar}
                    alt={selectedReview.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="text-left">
                <h4 className="text-[15px] font-bold text-navy flex items-center gap-1.5 mb-1">
                  {selectedReview.name}
                  <span className="badge-standard !text-[#25D366] !bg-[#25D366]/10 !border-[#25D366]/20 flex items-center gap-1">
                    <ShieldCheck size={10} /> Verified
                  </span>
                </h4>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded ${selectedReview.tagColor}`}
                  >
                    {selectedReview.categoryLabel}
                  </span>
                  <span className="text-[10px] text-navy/50 flex items-center gap-1 font-semibold">
                    <Calendar size={11} />
                    {selectedReview.date}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-6 relative">
              <div className="flex text-gold gap-0.5 mb-4 text-left">
                {[...Array(selectedReview.rating)].map((_, i) => (
                  <Star key={i} size={15} fill="currentColor" />
                ))}
              </div>
              <h3
                className="text-xl md:text-2xl font-bold text-navy leading-snug mb-5"
                style={display}
              >
                "{selectedReview.title}"
              </h3>
              <div className="relative text-left">
                <span className="absolute -top-6 -left-3 text-6xl text-gold/10 font-serif pointer-events-none select-none">
                  “
                </span>
                <p className="text-[14px] md:text-[15px] text-navy/80 leading-relaxed relative z-10 italic">
                  {selectedReview.text}
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-border-subtle flex flex-col sm:flex-row justify-end gap-3 w-full">
              <button
                onClick={() => setSelectedReview(null)}
                className="btn-secondary w-full sm:w-auto text-[11px] uppercase tracking-widest"
              >
                Close Story
              </button>
              <Link
                to="/book-appointment"
                onClick={() => setSelectedReview(null)}
                className="btn-primary w-full sm:w-auto text-[11px] uppercase tracking-widest text-center"
              >
                Book Consultation
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
