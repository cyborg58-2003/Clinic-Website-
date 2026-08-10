import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { InteractiveAccreditationMarquee } from "../components/InteractiveAccreditationMarquee";
import {
  Calendar,
  MessageCircle,
  Shield,
  Heart,
  Award,
  GraduationCap,
  Globe,
  ArrowRight,
  Target,
  Eye,
  Sparkles,
  Baby,
  Landmark,
  Clock,
  Users,
  CheckCircle2,
  UserCheck,
  Crown,
  Mic,
  FileCheck,
  Stethoscope,
  Handshake,
  Infinity,
  Star,
  Wand2,
  Building2,
  Quote,
  HeartPulse,
  Dna,
} from "lucide-react";

const SITE_TITLE = "About Dr. Farha Javaid | DFJ Clinics";
const SITE_DESC =
  "Learn about Dr. Farha Javaid, Pakistan's pioneer certified Aesthetic Gynecologist, and the mission of DFJ Clinics to provide premium women's healthcare.";
const WA = "https://wa.me/923415555223";



const display = {
  fontFamily: "'Outfit', sans-serif"
};

const CustomShieldBell = ({ size = 60, className = "", strokeWidth = 1.2 }: any) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 26 s 10 -5 10 -12 V 7 l -10 -4 l -10 4 v 11 c 0 7 10 12 10 12 z" />
    <path d="M 16 10.5 L 12 14.5 H 13.5 C 13.5 17 11.5 19.5 10.5 21 H 21.5 C 20.5 19.5 18.5 17 18.5 14.5 H 20 Z" />
    <path d="M 13.5 14.5 Q 16 12.5 18.5 14.5" />
  </svg>
);

const CustomShieldStarRibbon = ({ size = 60, className = "", strokeWidth = 1.2 }: any) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M 11 21.5 L 7 29 L 11 26.5 L 14.5 29 L 13 23" />
    <path d="M 21 21.5 L 25 29 L 21 26.5 L 17.5 29 L 19 23" />
    <path d="M16 24 s 9 -4 9 -10 V 6 l -9 -4 l -9 4 v 8 c 0 6 9 10 9 10 z" />
    <polygon points="16,8 17.5,11.5 21,12 18.5,14.5 19,18 16,16.5 13,18 13.5,14.5 11,12 14.5,11.5" />
  </svg>
);

const accreditationLogos = [
  {
    name: "ABCC",
    title: "American Board of Cosmetic Surgery",
    src: "/Accreditations/badges/ABCC.webp",
  },
  {
    name: "AECS",
    title: "Aesthetic Education & Consulting Services",
    src: "/Accreditations/badges/AECS.webp",
  },
  {
    name: "American Aesthetic Association",
    title: "American Aesthetic Association",
    src: "/Accreditations/badges/America-Aesthetic-Association.webp",
  },
  {
    name: "ISAGSS",
    title: "International Society of Aesthetic Genital Surgery & Sexology",
    src: "/Accreditations/badges/ISAGSS.webp",
  },
  {
    name: "ISPP",
    title: "International Society for Pelviperineology",
    src: "/Accreditations/badges/ISPP.webp",
  },
  {
    name: "PAOG",
    title: "Pakistan Association of Obstetricians and Gynaecologists",
    src: "/Accreditations/badges/PAOG.webp",
  },
  {
    name: "PTGiEIR",
    title: "Polish Society of Aesthetic & Reconstructive Gynecology",
    src: "/Accreditations/badges/PTGiER.webp",
  },
  {
    name: "Royal Academy of Facial Aesthetics",
    title: "Royal Academy of Facial Aesthetics",
    src: "/Accreditations/badges/royal_academy-of-facial-aesthetics.webp",
  },
  {
    name: "UK-SH",
    title: "Universitätsklinikum Schleswig-Holstein",
    src: "/Accreditations/badges/UK-SH.webp",
  },
  {
    name: "IAAGW",
    title: "International Association of Aesthetic Gynaecology and Wellbeing",
    src: "/Accreditations/badges/IAAGW.jpg",
  },
  {
    name: "PAAG",
    title: "Pakistan Association of Aesthetic Gynaecology",
    src: "/Accreditations/badges/PAAG.jpg",
  },
  {
    name: "ISOG",
    title: "International Society of Obstetrics & Gynaecology",
    src: "/Accreditations/badges/ISOG.png",
  },
];

const CREDENTIAL_TABS = [
  "Medical Qualifications",
  "Certifications",
  "Clinical Roles",
  "Specialties",
  "Advanced Training",
  "Workshops & Development",
  "Academic & Speaking"
];

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState(CREDENTIAL_TABS[0]);
  const [touchStart, setTouchStart] = useState(0);

  const handleTouchStart = (e: React.TouchEvent) => setTouchStart(e.touches[0].clientX);
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart) return;
    const touchEnd = e.changedTouches[0].clientX;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
    
    const currentIndex = CREDENTIAL_TABS.indexOf(activeTab);
    if (isLeftSwipe && currentIndex < CREDENTIAL_TABS.length - 1) {
      setActiveTab(CREDENTIAL_TABS[currentIndex + 1]);
    }
    if (isRightSwipe && currentIndex > 0) {
      setActiveTab(CREDENTIAL_TABS[currentIndex - 1]);
    }
    setTouchStart(0);
  };
  
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(".reveal-section");
  }, []);

  return (
    <div className="bg-background text-navy font-sans min-h-screen pb-0">
      {/* 1. HERO SECTION */}
      <section id="bio" className="w-full flex justify-center overflow-hidden">
        <div className="w-full max-w-[1400px] mx-auto px-[24px] py-[40px] lg:px-[60px] lg:py-[80px]">
          
          <div className="flex flex-col lg:grid lg:grid-cols-[520px_1fr] gap-[40px] lg:gap-[70px] items-center">
            
            {/* LEFT COLUMN — Portrait Card */}
            <div className="w-[82%] mx-auto lg:w-full shrink-0 rounded-[32px] overflow-hidden shadow-[0_30px_60px_rgba(27,58,92,0.15)] flex justify-center items-center bg-transparent -mt-2 lg:-mt-12">
               <img 
                 src="/dr_hero_card.jpeg" 
                 alt="Dr. Farha Javaid Qualifications" 
                 className="w-full object-contain object-cover object-top scale-[1.06] translate-x-[1%] " 
               />
            </div>

            {/* RIGHT COLUMN — Content */}
            <div className="w-full flex flex-col -mt-4 lg:-mt-10">
              
              {/* Eyebrow */}
              <div className="flex items-center gap-[14px] mb-[24px]">
                <div className="w-[40px] h-[3px] bg-[#C9A24B]"></div>
                <span className="font-[800] uppercase text-[#C9A24B]" style={{ fontSize: "13px", letterSpacing: "0.16em" }}>ABOUT THE DOCTOR</span>
              </div>

              {/* Headline */}
              <h1 
                className="font-semibold text-[#1B3A5C] leading-[1.1] mb-[4px] whitespace-nowrap"
                style={{ fontFamily: "'Fraunces', 'Playfair Display', serif", fontSize: "clamp(32px, 3.2vw, 52px)" }}
              >
                Dr. Farha Javaid
              </h1>

              {/* Tagline */}
              <p className="font-[700] text-[#C9A24B] uppercase mb-[28px] text-[12px] md:text-[14px]" style={{ letterSpacing: "0.1em" }}>
                A LEADER. A HEALER. A TRUSTED PARTNER IN MENS & WOMEN'S HEALTH.
              </p>

              {/* Bio */}
              <div 
                className="text-[#55636F] flex flex-col"
                style={{ fontFamily: "'Manrope', 'Inter', sans-serif", fontSize: "16px", lineHeight: "1.75", maxWidth: "620px", gap: "18px" }}
              >
                <p>
                  <span className="font-bold text-[#1B3A5C]">Dr. Farha Javaid</span> is an internationally trained <span className="font-bold text-[#1B3A5C]">Aesthetic Physician</span> and <span className="font-bold text-[#1B3A5C]">Consultant Obstetrician & Gynecologist</span> with over <span className="font-bold text-[#1B3A5C]">13 years of clinical experience</span>. As the <span className="font-bold text-[#1B3A5C]">Founder and Medical Director of DFJ Clinics</span>, she provides expert care in <span className="font-bold text-[#1B3A5C]">aesthetic medicine for both women and men</span>, alongside specialized services in <span className="font-bold text-[#1B3A5C]">women's health, pregnancy care, fertility, and reproductive medicine</span>.
                </p>
                <p>
                  With <span className="font-bold text-[#1B3A5C]">advanced international training</span> and a <span className="font-bold text-[#1B3A5C]">patient-centered approach</span>, Dr. Farha combines clinical expertise with the latest evidence-based techniques to deliver <span className="font-bold text-[#1B3A5C]">safe, personalized, and natural-looking treatments</span> tailored to each patient's unique needs and goals.
                </p>
                <p>
                  Known for her <span className="font-bold text-[#1B3A5C]">commitment to excellence</span> and <span className="font-bold text-[#1B3A5C]">compassionate care</span>, Dr. Farha is dedicated to enhancing <span className="font-bold text-[#1B3A5C]">health, confidence, and overall well-being</span> through ethical, personalized, and evidence-based medical care.
                </p>
              </div>

              {/* Quote box */}
              <div className="mt-[36px] w-full border-l-[6px] border-[#C9A24B] py-[16px] px-[32px] md:px-[40px] relative overflow-hidden flex flex-col" style={{ background: "linear-gradient(135deg, #F8ECD4 0%, #F1DFB8 100%)", borderRadius: "0 24px 24px 0", maxWidth: "620px" }}>
                <span 
                  className="absolute z-0 pointer-events-none"
                  style={{ fontFamily: "serif", fontSize: "160px", color: "rgba(201,162,75,0.2)", top: "-20px", right: "24px" }}
                >
                  "
                </span>
                <p 
                  className="relative z-10 italic font-[600] text-[#1B3A5C] mb-[8px]"
                  style={{ fontFamily: "'Fraunces', serif", fontSize: "22px", lineHeight: "1.4", maxWidth: "480px" }}
                >
                  "Empowering women through expert care, advanced treatments, and a personal touch."
                </p>
                <div className="relative z-10 self-end flex items-center gap-[12px]">
                  <div className="w-[24px] h-[2px] bg-[#C9A24B]"></div>
                  <span className="font-[800] text-[#1B3A5C] tracking-[0.1em] uppercase" style={{ fontSize: "12px", fontFamily: "'Manrope', 'Inter', sans-serif" }}>
                    Dr. Farha Javaid
                  </span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 2. QUALIFICATIONS & CREDENTIALS SECTION */}
      <section id="qualifications" className="py-20 md:py-24 bg-background border-b border-border-subtle w-full">
        <div className="max-w-[1200px] w-full mx-auto px-6 reveal-base">
          <div className="text-center mb-16">
            <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase text-gold mb-4 flex items-center justify-center gap-3">
              <span className="w-8 h-[2px] bg-gold"></span> PROFESSIONAL PROFILE <span className="w-8 h-[2px] bg-gold"></span>
            </span>
            <h2 className="text-[2.5rem] md:text-[3rem] font-bold text-navy leading-tight" style={display}>
              Qualifications & Credentials
            </h2>
          </div>

          <div className="bg-surface rounded-3xl border border-gold/30 shadow-lg overflow-hidden max-w-5xl mx-auto flex flex-col">
            {/* Desktop Tab Bar */}
            <div className="hidden md:flex w-full overflow-x-auto border-b border-gold/20 scrollbar-hide bg-surface/50">
              {CREDENTIAL_TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 min-w-[200px] md:min-w-0 py-5 px-4 text-[14px] font-bold text-center transition-all duration-300 ${
                    activeTab === tab
                      ? "bg-gold text-white"
                      : "text-navy/70 hover:bg-gold/10 hover:text-navy"
                  }`}
                >
                  {tab === "Medical Qualifications" ? (
                    <>
                      <span className="block">Medical</span>
                      <span className="block">Qualifications</span>
                    </>
                  ) : (
                    tab
                  )}
                </button>
              ))}
            </div>

            {/* Mobile Tab UI */}
            <div className="md:hidden flex flex-col items-center justify-center py-6 px-4 border-b border-gold/20 bg-surface/50">
               <h3 className="text-gold font-bold text-[16px] uppercase tracking-widest text-center mb-3">
                 {activeTab}
               </h3>
               
               {/* Indicators */}
               <div className="flex gap-2 mb-3">
                 {CREDENTIAL_TABS.map((tab) => (
                   <button 
                     key={tab}
                     onClick={() => setActiveTab(tab)}
                     aria-label={`Go to ${tab} section`}
                     className={`h-1.5 rounded-full transition-all duration-300 ${
                       activeTab === tab ? "w-6 bg-gold" : "w-3 bg-navy/20"
                     }`}
                   />
                 ))}
               </div>
               
               <p className="text-[11px] text-navy/50 uppercase tracking-widest font-medium">
                 Swipe left or right • {CREDENTIAL_TABS.indexOf(activeTab) + 1} of {CREDENTIAL_TABS.length}
               </p>
            </div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
              <motion.div 
                key={activeTab}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="p-8 md:p-12 lg:p-14 flex-1"
                aria-live="polite"
              >
              <div className={`grid grid-cols-1 md:grid-cols-2 ${(activeTab === "Certifications" || activeTab === "Clinical Roles" || activeTab === "Workshops & Development") ? "lg:grid-cols-3 lg:gap-x-10 xl:gap-x-12" : ""} gap-x-16 gap-y-10`}>
                {activeTab === "Certifications" && [
                  { 
                    title: "Advanced Dermal Fillers Training (Basic & Advanced)", 
                    desc: "United Kingdom (UK)" 
                  },
                  { 
                    title: "Certification in Injectable Botulinum Toxin (Botox) & Dermal Fillers", 
                    desc: "United Kingdom (UK)" 
                  },
                  { 
                    title: "Advanced Thread Lift Training – Basic to Advanced Techniques", 
                    desc: "United Kingdom (UK)" 
                  },
                  { 
                    title: "Certification in PRP (Platelet-Rich Plasma), PRGF (Plasma Rich in Growth Factors), Microneedling & Mesotherapy", 
                    desc: "United Kingdom (UK)" 
                  },
                  { 
                    title: "Advanced Reproductive Health Training (BACME, UK)", 
                    desc: "Simulations & Clinical Training",
                    subItems: [
                      "Ovum Pick-Up (OPU) Simulation",
                      "Embryo Transfer (ET) Simulation",
                      "Laparoscopy Simulation"
                    ]
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-5">
                    <div className="w-9 h-9 rounded-full border border-gold flex items-center justify-center text-gold bg-gold/10 shrink-0 mt-0.5">
                        <CheckCircle2 size={18} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-navy text-[16px] leading-[1.3]">{item.title}</h4>
                      <p className="text-navy/60 text-[14px] mt-1.5 leading-[1.5]">{item.desc}</p>
                      {item.subItems && (
                        <ul className="mt-2.5 space-y-1.5">
                          {item.subItems.map((sub, sIdx) => (
                            <li key={sIdx} className="flex items-center gap-2 text-[13px] text-navy/80 font-medium">
                              <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                              <span>{sub}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}

                {activeTab === "Clinical Roles" && [
                  { title: "Chief Executive Officer", desc: "DFJ Clinics | 2023–Present" },
                  { title: "Consultant Aesthetic & Regenerative Gynaecologist", desc: "DFJ Clinics | 2023–Present" },
                  { title: "Consultant Obstetrician & Gynaecologist", desc: "SAUH | 2016–Present" },
                  { title: "Medical Laser Specialist", desc: "2022–Present" },
                  { title: "Consultant Aesthetic Physician", desc: "3D Lifestyle | 2022–2023" },
                  { title: "Senior Registrar, Obstetrics & Gynaecology", desc: "2012–2016" },
                  { title: "Medical Intern", desc: "Obstetrics & Gynaecology & Radiology | 2011–2012" },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-5">
                    <div className="w-9 h-9 rounded-full border border-gold flex items-center justify-center text-gold bg-gold/10 shrink-0 mt-0.5">
                        <CheckCircle2 size={18} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-navy text-[16px] leading-[1.3]">{item.title}</h4>
                      <p className="text-navy/60 text-[14px] mt-1.5 leading-[1.5]">{item.desc}</p>
                    </div>
                  </div>
                ))}

                {activeTab === "Medical Qualifications" && [
                  { title: "MBBS", desc: "University of Health Sciences (UHS)" },
                  { title: "MCPS (Obstetrics & Gynaecology)", desc: "College of Physicians & Surgeons Pakistan (CPSP)" },
                  { title: "Registered Medical Practitioner", desc: "Pakistan Medical & Dental Council (PMDC)" },
                  { title: "Professional Diploma in Regenerative Medicine", desc: "United Kingdom" },
                  { title: "Professional Diploma in Aesthetic Gynaecology", desc: "United Kingdom" },
                  { title: "Master in IVF & Reproductive Medicine", desc: "Advanced Training in PCOS Management – University of Kiel, Germany" },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-5">
                    <div className="w-9 h-9 rounded-full border border-gold flex items-center justify-center text-gold bg-gold/10 shrink-0 mt-0.5">
                        <CheckCircle2 size={18} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-navy text-[16px] leading-[1.3]">{item.title}</h4>
                      <p className="text-navy/60 text-[14px] mt-1.5 leading-[1.5]">{item.desc}</p>
                    </div>
                  </div>
                ))}

                {activeTab === "Specialties" && [
                  { title: "IVF & Reproductive Medicine", desc: "University Hospital Schleswig-Holstein, Germany" },
                  { title: "Aesthetic Gynecology", desc: "IAAGSW, United Kingdom" },
                  { title: "Facial & Body Aesthetic Medicine", desc: "United Kingdom" },
                  { title: "High-Risk Pregnancy Care", desc: "Comprehensive Antenatal Management" },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-5">
                    <div className="w-9 h-9 rounded-full border border-gold flex items-center justify-center text-gold bg-gold/10 shrink-0 mt-0.5">
                        <CheckCircle2 size={18} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-navy text-[16px] leading-[1.3]">{item.title}</h4>
                      <p className="text-navy/60 text-[14px] mt-1.5 leading-[1.5]">{item.desc}</p>
                    </div>
                  </div>
                ))}

                {activeTab === "Advanced Training" && [
                  { title: "Advanced Dermal Fillers Training", desc: "Basic & Advanced Techniques (UK)" },
                  { title: "Advanced Thread Lift Training", desc: "Basic to Advanced Techniques (UK)" },
                  { title: "Advanced Reproductive Health Training", desc: "BACME, UK – Ovum Pick-Up (OPU), Embryo Transfer (ET) & Laparoscopy Simulation" },
                  { title: "Exosome & PLLA Biostimulators", desc: "Cellular Rejuvenation & Collagen Restoration" },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-5">
                    <div className="w-9 h-9 rounded-full border border-gold flex items-center justify-center text-gold bg-gold/10 shrink-0 mt-0.5">
                        <CheckCircle2 size={18} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-navy text-[16px] leading-[1.3]">{item.title}</h4>
                      <p className="text-navy/60 text-[14px] mt-1.5 leading-[1.5]">{item.desc}</p>
                    </div>
                  </div>
                ))}

                {activeTab === "Workshops & Development" && [
                  { title: "Basic Life Support (BLS)", desc: "College of Physicians & Surgeons Pakistan (CPSP)" },
                  { title: "Aesthetic Dermatology", desc: "Workshop" },
                  { title: "Breast Cancer Symposium", desc: "Scientific Symposium" },
                  { title: "Sexually Transmitted Diseases (STDs)", desc: "Seminar" },
                  { title: "Women's Health Awareness", desc: "Leaflet Competition" },
                  { title: "Pakistan Association of Dermatologists (PAD)", desc: "Workshop" },
                  { title: "Emergency Obstetric Skills", desc: "Workshop" },
                  { title: "16th Biennial Scientific Conference", desc: "Society of Obstetricians & Gynaecologists of Pakistan (SOGP)" },
                  { title: "Hepatitis C – Prognosis & Management", desc: "Workshop on Advances" },
                  { title: "Primary Surgical Skills", desc: "Workshop" },
                  { title: "Communication Skills", desc: "Workshop" },
                  { title: "Introduction to Computer & Internet Skills", desc: "Skill Development" },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-5">
                    <div className="w-9 h-9 rounded-full border border-gold flex items-center justify-center text-gold bg-gold/10 shrink-0 mt-0.5">
                        <CheckCircle2 size={18} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-navy text-[16px] leading-[1.3]">{item.title}</h4>
                      <p className="text-navy/60 text-[14px] mt-1.5 leading-[1.5]">{item.desc}</p>
                    </div>
                  </div>
                ))}

                {activeTab === "Academic & Speaking" && [
                  { title: "Faculty Member & Speaker", desc: "AASP × AAWC, 2025" },
                  { title: "Faculty Member", desc: "42nd PADCON, 2023" },
                  { title: "Invited Speaker", desc: "2nd RAFA Summit, 2025" },
                  { title: "Organizer", desc: "Professional Diploma in Facial Aesthetics (AACME), 2023" },
                  { title: "Guest Speaker", desc: "Breast Cancer Awareness Session, 2022" },
                  { title: "Master Trainer", desc: "IVF, Reproductive Medicine & PCOS, UKSH, Germany, 2024" },
                  { title: "Speaker & Chairperson", desc: "5th Global Conference on Gynaecology & Obstetrics, Malaysia, 2026" },
                  { title: "American Board-Certified International Speaker & Trainer", desc: "Regenerative, Functional & Cosmetic Gynaecology (2024–Present) — delivering three international hands-on training programs annually for healthcare professionals" },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-5">
                    <div className="w-9 h-9 rounded-full border border-gold flex items-center justify-center text-gold bg-gold/10 shrink-0 mt-0.5">
                        <CheckCircle2 size={18} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-navy text-[16px] leading-[1.3]">{item.title}</h4>
                      <p className="text-navy/60 text-[14px] mt-1.5 leading-[1.5]">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 3. SURGICAL TRAINING & PROCEDURAL EXPERTISE (Horizontal Timeline) */}
      <section className="py-20 md:py-24 bg-surface border-b border-border-subtle w-full">
        <div className="max-w-[1200px] w-full mx-auto px-6 reveal-base">
          <div className="text-center mb-16 md:mb-20">
            <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase text-gold mb-4 flex items-center justify-center gap-3">
              <span className="w-8 h-[2px] bg-gold"></span> SURGICAL TRAINING & EXPERTISE <span className="w-8 h-[2px] bg-gold"></span>
            </span>
            <h2 className="text-[2.5rem] md:text-[3rem] font-bold text-navy leading-tight" style={display}>
              Surgical Training & Procedural Expertise
            </h2>
          </div>

          <div className="relative max-w-5xl mx-auto">
            {/* Desktop Horizontal Line */}
            <div className="hidden md:block absolute top-[36px] left-[12.5%] right-[12.5%] h-[2px] bg-gold/40 z-0" />
            
            {/* Mobile Vertical Line */}
            <div className="md:hidden absolute top-0 bottom-0 left-[35px] w-[2px] bg-gold/40 z-0" />

            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 relative z-10 w-full">
              {[
                { title: "Comprehensive Surgical Training", desc: "Advanced training in obstetrics and gynecology", icon: Target },
                { title: "Minimally Invasive Procedures", desc: "Specialization in laparoscopic & hysteroscopic surgeries", icon: Eye },
                { title: "Advanced Gynecological Surgical Practice", desc: "Expertise in complex women's health conditions", icon: Users },
                { title: "Current Practice & Innovation", desc: "Continuing education and adoption of modern techniques", icon: Star },
              ].map((item, idx) => (
                <div key={idx} className="flex flex-row md:flex-col items-center md:items-center text-left md:text-center w-full">
                  <div className="w-[72px] h-[72px] rounded-full bg-navy border-[4px] border-[#FDF8EE] shadow-[0_0_0_2px_rgba(201,168,76,0.4)] flex items-center justify-center shrink-0 mb-0 md:mb-8 mr-6 md:mr-0 z-10 relative">
                    <item.icon size={26} className="text-gold" />
                  </div>
                  <div className="flex-1 w-full">
                    <h3 className="font-bold text-navy text-[17px] mb-3 leading-tight" style={display}>{item.title}</h3>
                    <p className="text-navy/75 text-[14px] leading-[1.6] max-w-[220px] mx-auto md:mx-auto">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR STORY & VISION SECTION */}
      <section id="story" className="py-20 md:py-24 bg-background border-b border-border-subtle w-full">
        <div className="max-w-[1200px] w-full mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-20 items-start reveal-base">
            {/* Left Content */}
            <div className="w-full lg:w-[50%] flex flex-col text-left">
              <span className="text-[10px] sm:text-[11px] font-[800] tracking-[0.2em] uppercase text-[#C9A24B] mb-4 flex items-center gap-3">
                <span className="w-8 h-[2px] bg-[#C9A24B]"></span> OUR STORY
              </span>
              <h2 className="text-[2.75rem] md:text-[3.5rem] font-[800] text-[#1B3A5C] mb-8 leading-[1.1]" style={display}>
                Our Story & Vision
              </h2>

              <div className="space-y-5 text-[#55636F] text-[15px] md:text-[16px] leading-[1.75] mb-10 text-left">
                <p>
                  Dr Farha Javaid Clinics (DFJ Clinics) was founded with a vision to deliver world-class, evidence-based healthcare by seamlessly integrating <span className="font-bold text-[#1B3A5C]">Aesthetic Medicine, Women's Health, Obstetrics & Gynecology, Aesthetic & Regenerative Gynecology, Dermatology, and Wellness</span> under one roof. The clinic was built on the belief that every individual deserves to feel healthy, confident, and empowered in their own skin.
                </p>
                <p>
                  At DFJ Clinics, we combine advanced medical expertise with state-of-the-art technology to deliver safe, evidence-based, and minimally invasive treatments tailored to every individual. Our focus is not just treatment — it's complete transformation of health, beauty, and self-confidence.
                </p>
              </div>



              {/* Our Promise Box */}
              <div className="w-full rounded-[24px] border border-[#EBE3D5] flex flex-col sm:flex-row items-center sm:items-start p-6 mb-10 bg-[#FFFFFF] shadow-sm text-center sm:text-left gap-5">
                <div className="w-[54px] h-[54px] rounded-full flex items-center justify-center shrink-0" style={{ background: "linear-gradient(135deg, #C9A24B 0%, #B38F3A 100%)" }}>
                  <Handshake size={24} className="text-[#FFFFFF]" />
                </div>
                <p className="text-[#55636F] text-[15px] leading-[1.6]">
                  <span className="font-[800] text-[#1B3A5C]">Our Promise:</span> To provide internationally inspired healthcare with uncompromising clinical excellence, ethical practice, innovation, privacy, and compassionate, patient-centered care.
                </p>
              </div>

              {/* Quote */}
              <div className="border-l-[4px] border-[#C9A24B] pl-5 py-1">
                <p className="italic text-[#55636F] text-[16px] font-[600] leading-[1.5]">
                  “Confidence is the best outfit, but healthy skin and wellness are the best accessories.” <span className="text-[#C9A24B] font-[700] not-italic">— Dr. Farha Javaid & Team DFJ Clinics</span>
                </p>
              </div>
            </div>

            {/* Right Content: Staggered Cards */}
            <div className="w-full lg:w-[50%] flex flex-col items-start w-full">
               
               <span className="text-[10px] sm:text-[11px] font-[800] tracking-[0.2em] uppercase text-[#C9A24B] mb-8 z-10 flex items-center gap-3">
                  <span className="w-6 h-[2px] bg-[#C9A24B]"></span> OUR VALUES
               </span>

               <div className="relative w-full lg:w-[120%] xl:w-[700px] lg:min-h-[760px] flex flex-col gap-6 lg:block">
                 {[
                   { id: "01", title: "Patient-First Care", desc: "Every treatment plan is designed around your health, comfort, and goals.", icon: HeartPulse, pos: "lg:absolute lg:top-0 lg:left-0", z: "z-10" },
                   { id: "02", title: "Absolute Discretion", desc: "Your privacy and trust are treated with the highest level of confidentiality.", icon: CustomShieldBell, pos: "lg:absolute lg:top-[180px] lg:right-0", z: "z-20" },
                   { id: "03", title: "Evidence-Based Excellence", desc: "We rely on proven science, modern technology, and global standards to ensure the best outcomes.", icon: CustomShieldStarRibbon, pos: "lg:absolute lg:top-[380px] lg:left-0", z: "z-30" }
                 ].map((val, idx) => (
                   <div key={idx} className={`bg-white rounded-[16px] w-full lg:w-[48%] shadow-[0_10px_30px_rgba(0,0,0,0.06)] relative flex flex-col items-center justify-start px-5 xl:px-8 pt-[50px] pb-8 lg:h-[350px] transition-transform hover:-translate-y-1 ${val.pos} ${val.z}`}>
                      {/* Dog-ear corner flag */}
                      <div className="absolute top-0 left-0 bg-[#C9A24B] w-[70px] h-[70px] rounded-tl-[16px] rounded-br-[40px] flex items-start justify-start pt-3 pl-4 shadow-sm z-10">
                         <span className="text-white font-[800] text-[24px] leading-none">{val.id}</span>
                      </div>
                      
                      <val.icon size={60} className="text-[#C9A24B] mb-5" strokeWidth={1.2} />
                      <h3 className="text-[#1B3A5C] font-[800] text-[22px] xl:text-[24px] mb-3 leading-tight text-center" style={display}>{val.title}</h3>
                      <p className="text-[#55636F] text-[15px] xl:text-[16px] leading-[1.6] text-center line-clamp-3">{val.desc}</p>
                   </div>
                 ))}
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. MILESTONES OF CARE */}
      <section className="py-20 md:py-24 bg-surface border-b border-border-subtle w-full">
        <div className="max-w-[1200px] w-full mx-auto px-6 reveal-base">
          <div className="text-center mb-16 md:mb-20">
            <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase text-gold mb-4 flex items-center justify-center gap-3">
              <span className="w-8 h-[2px] bg-gold"></span> OUR GROWTH JOURNEY <span className="w-8 h-[2px] bg-gold"></span>
            </span>
            <h2 className="text-[2.5rem] md:text-[3rem] font-bold text-navy leading-tight" style={display}>
              Milestones of Care
            </h2>
          </div>

          <div className="relative mt-8 md:mt-16 max-w-6xl mx-auto">
            {/* Horizontal Line Desktop */}
            <div className="hidden md:block absolute top-[70px] left-[12.5%] right-[12.5%] h-[2px] bg-gold/40 z-0" />

            {/* Vertical Line Mobile */}
            <div className="md:hidden absolute top-0 bottom-0 left-[70px] w-[2px] bg-gold/40 z-0" />

            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 relative z-10 w-full">
              {[
                { year: "2009", title: "Practice Founded", desc: "Started with a vision to provide quality care", img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=253&auto=format&fit=crop" },
                { year: "2016", title: "Aesthetic Expansion", desc: "Expanded into advanced aesthetic treatments", img: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=253&auto=format&fit=crop" },
                { year: "2022", title: "DFJ Flagship Center", desc: "Opened our state-of-the-art flagship clinic", img: "/images/flagship-center.jpg" },
                { year: "Future", title: "Continued Innovation", desc: "Committed to learning and elevating patient care", img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=253&auto=format&fit=crop" },
              ].map((item, i) => (
                <div key={i} tabIndex={0} className="flex flex-row md:flex-col items-center md:items-center text-left md:text-center group w-full cursor-pointer focus:outline-none">
                   
                   {/* Node with Photo */}
                   <div className="relative z-10 shrink-0 mr-8 md:mr-0 mb-0 md:mb-8">
                      <div className="w-[140px] h-[140px] rounded-full border-[5px] border-surface shadow-[0_0_0_3px_rgba(201,168,76,0.5)] overflow-hidden bg-background">
                         <img src={item.img} alt={item.title} className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-focus:grayscale-0 group-focus:opacity-100 group-active:grayscale-0 group-active:opacity-100 transition-all duration-500" />
                      </div>
                   </div>

                   {/* Content */}
                   <div className="flex flex-col text-left md:items-center md:text-center flex-1 w-full">
                      <span className="text-[16px] font-bold text-navy mb-2">{item.year}</span>
                      <h3 className="text-[17px] font-bold text-navy mb-2.5 leading-tight" style={display}>{item.title}</h3>
                      <p className="text-[14px] text-navy/70 leading-[1.6] max-w-[220px] mx-auto md:mx-auto">{item.desc}</p>
                   </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE DFJ CLINICS SECTION */}
      <section className="py-20 md:py-24 bg-background border-b border-border-subtle w-full">
        <div className="max-w-[1200px] w-full mx-auto px-6 reveal-base">
          <div className="text-center mb-16 md:mb-20">
            <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase text-gold mb-4 flex items-center justify-center gap-3">
              <span className="w-8 h-[2px] bg-gold"></span> WHY CHOOSE US <span className="w-8 h-[2px] bg-gold"></span>
            </span>
            <h2 className="text-[2.5rem] md:text-[3rem] font-bold text-navy leading-tight" style={display}>
              Why Choose Dr. Farha Javaid Clinics
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-8">
            {[
              { icon: Infinity, title: "Proven Expertise", desc: "Years of clinical experience in gynecology, fertility, and aesthetics." },
              { icon: Crown, title: "International Standards", desc: "Globally recognized training and certifications ensure world-class care." },
              { icon: Star, title: "Personalized Care", desc: "Every patient receives individual attention and a customized plan." },
              { icon: Wand2, title: "Comprehensive Services", desc: "All women's health and aesthetic solutions under one trusted roof." },
              { icon: Building2, title: "Trusted Flagship Center", desc: "A modern, patient-friendly clinic built on trust, excellence, and results." },
            ].map((item, idx) => (
              <div key={idx} className="bg-surface rounded-3xl border border-gold/20 p-8 flex flex-col items-center text-center shadow-sm hover:shadow-lg hover:border-gold/50 transition-all duration-300">
                <div className="w-16 h-16 rounded-full bg-[#FDF8EE] border border-gold/30 flex items-center justify-center mb-5 shrink-0">
                  <item.icon size={28} className="text-gold" />
                </div>
                <h3 className="text-[17px] font-bold text-navy mb-3 leading-snug" style={display}>{item.title}</h3>
                <p className="text-[14px] text-navy/70 leading-[1.6]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. NEW SECTION: PROUDLY RECOGNIZED & TRUSTED (Auto-Scrolling Logo Carousel) */}
      <section className="py-16 md:py-20 bg-white border-b border-border-subtle w-full overflow-hidden">
        <div className="max-w-[1300px] w-full mx-auto px-4 md:px-6 reveal-base">
          <div className="text-center mb-10 md:mb-14">
            <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase text-gold mb-3 flex items-center justify-center gap-3">
              <span className="w-8 h-[2px] bg-gold"></span> CERTIFIED EXCELLENCE <span className="w-8 h-[2px] bg-gold"></span>
            </span>
            <h2 className="text-[2.2rem] md:text-[2.8rem] font-bold text-navy leading-[1.1] mb-2" style={display}>
              Accreditations & Affiliations
            </h2>
          </div>
          
          {/* Interactive Physics Auto-Scrolling Logo Marquee */}
          <InteractiveAccreditationMarquee logos={accreditationLogos} />
        </div>
      </section>

      {/* 8. FINAL CTA BANNER */}
      <section className="py-20 md:py-24 bg-background w-full">
        <div className="max-w-[1200px] w-full mx-auto px-6 reveal-base">
          <div className="bg-navy rounded-3xl p-10 md:p-16 border border-gold/30 relative overflow-hidden flex flex-col md:flex-row items-center justify-between text-left w-full shadow-2xl">
            
            {/* Decorative Graphic Background */}
            <div className="absolute inset-0 pointer-events-none opacity-20"
                 style={{ backgroundImage: 'radial-gradient(circle at 100% 100%, #C9A84C 0%, transparent 40%)' }}>
            </div>
            {/* Wave / Line Graphic (Simulated with SVG) */}
            <svg className="absolute -bottom-12 -right-12 w-80 h-80 text-gold/20 pointer-events-none" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0,100 C30,70 70,70 100,100" stroke="currentColor" strokeWidth="2.5" fill="none"/>
              <path d="M0,80 C30,50 70,50 100,80" stroke="currentColor" strokeWidth="2.5" fill="none"/>
              <path d="M0,60 C30,30 70,30 100,60" stroke="currentColor" strokeWidth="2.5" fill="none"/>
            </svg>

            <div className="relative z-10 w-full md:w-[55%] mb-10 md:mb-0">
              <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase text-gold mb-5 flex items-center gap-3">
                <span className="w-8 h-[2px] bg-gold"></span> TAKE THE NEXT STEP
              </span>
              <h2 className="text-[2.5rem] md:text-[3rem] lg:text-[3.5rem] font-bold text-white mb-6 leading-[1.1]" style={display}>
                Ready to take the first step toward better health?
              </h2>
              <p className="text-[15px] md:text-[16px] text-white/85 leading-[1.7] max-w-xl">
                Schedule a consultation with Dr. Farha Javaid to discuss your goals and create a personalized plan tailored to your needs.
              </p>
            </div>
            
            <div className="relative z-10 w-full md:w-[45%] flex flex-col sm:flex-row md:flex-col lg:flex-row gap-5 justify-end">
              <Link to="/book-appointment" className="bg-gold hover:bg-gold/90 text-navy font-bold py-4 px-8 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-md text-[15px] w-full sm:w-auto">
                <Calendar size={20} />
                Book Consultation
              </Link>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="bg-[#25D366] hover:bg-[#20b858] text-white font-bold py-4 px-8 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-md text-[15px] w-full sm:w-auto">
                <MessageCircle size={20} />
                Message Us
              </a>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
