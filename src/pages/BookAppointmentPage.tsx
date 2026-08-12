import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  Calendar,
  Phone,
  MessageCircle,
  Clock,
  MapPin,
  CheckCircle,
  AlertCircle,
  ChevronDown,
  Star,
  ShieldCheck,
  User,
  Sparkles,
  Lock,
  ArrowRight,
  Check,
  Stethoscope,
  Sun,
  Sunrise,
  Moon,
  FileText,
  BookmarkCheck,
  Activity,
  HeartHandshake,
  Baby,
} from "lucide-react";
import { treatmentsData, departments } from "../lib/treatments";

const SITE_TITLE = "Book Appointment — DFJ Clinics | Dr. Farha Javaid";
const SITE_DESC =
  "Schedule a private clinical consultation or aesthetic procedure at DFJ Clinics Wah Cantt. Secure, confidential booking online.";

const CLINIC_WHATSAPP_NUMBER = "923415555223";



const display = { fontFamily: "'Outfit', sans-serif" };

const TIME_SLOTS = [
  { id: "morning", label: "Morning Slot", time: "10:00 AM – 02:00 PM", icon: Sunrise },
  { id: "afternoon", label: "Afternoon Slot", time: "02:00 PM – 05:00 PM", icon: Sun },
  { id: "evening", label: "Evening Slot", time: "05:00 PM – 08:00 PM", icon: Moon },
];

const DEPT_ICONS: Record<string, React.ElementType> = {
  aesthetic: Sparkles,
  gynecology: Activity,
  obstetrics: Baby,
  "aesthetic-gynecology": ShieldCheck,
  dermatology: HeartHandshake,
};

export default function BookAppointmentPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    department: "",
    treatment: "",
    date: "",
    timeSlot: "",
    message: "",
  });

  const [filteredTreatments, setFilteredTreatments] = useState<typeof treatmentsData>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  // Update treatments dropdown when department changes
  useEffect(() => {
    if (formData.department) {
      const filtered = treatmentsData.filter((t) => t.department === formData.department);
      setFilteredTreatments(filtered);
      setFormData((prev) => ({ ...prev, treatment: "" }));
    } else {
      setFilteredTreatments([]);
      setFormData((prev) => ({ ...prev, treatment: "" }));
    }
  }, [formData.department]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDepartmentSelect = (deptId: string) => {
    setFormData((prev) => ({ ...prev, department: deptId, treatment: "" }));
  };

  const handleTimeSlotSelect = (slotId: string) => {
    setFormData((prev) => ({
      ...prev,
      timeSlot: prev.timeSlot === slotId ? "" : slotId,
    }));
  };

  const setQuickDate = (offsetDays: number) => {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    const dateStr = d.toISOString().split("T")[0];
    setFormData((prev) => ({ ...prev, date: dateStr }));
  };

  const handleWhatsAppSubmit = () => {
    const lines: string[] = [
      "*New Appointment Request – DFJ Clinics*",
      "",
      `*Name:* ${formData.name.trim()}`,
      `*Phone:* ${formData.phone.trim()}`,
      `*Department:* ${selectedDeptLabel}`,
    ];

    if (selectedTreatmentName) {
      lines.push(`*Treatment:* ${selectedTreatmentName}`);
    }

    lines.push(`*Preferred Date:* ${formData.date}`);

    if (formData.timeSlot) {
      const slotLabel = TIME_SLOTS.find((s) => s.id === formData.timeSlot)?.label;
      if (slotLabel) {
        lines.push(`*Time Window:* ${slotLabel}`);
      }
    }

    if (formData.message.trim()) {
      lines.push(`*Notes:* ${formData.message.trim()}`);
    }

    const encoded = encodeURIComponent(lines.join("\n"));
    window.open(
      `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encoded}`,
      "_blank",
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim() || !formData.department || !formData.date) {
      setSubmitError("Please complete all required fields marked with an asterisk (*).");
      return;
    }

    const phoneDigits = formData.phone.replace(/\D/g, "");
    if (phoneDigits.length !== 11) {
      setSubmitError("Please enter a valid 11-digit phone number (e.g. 0341 5555223).");
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");

    setTimeout(() => {
      handleWhatsAppSubmit();
      setIsSubmitting(false);
      setSubmitSuccess(true);
    }, 1200);
  };

  const resetForm = () => {
    setSubmitSuccess(false);
    setFormData({
      name: "",
      phone: "",
      department: "",
      treatment: "",
      date: "",
      timeSlot: "",
      message: "",
    });
  };

  // Helper status flags for steps
  const isStep1Done = Boolean(formData.name.trim() && formData.phone.trim());
  const isStep2Done = Boolean(isStep1Done && formData.department);
  const isStep3Done = Boolean(isStep2Done && formData.date);

  const selectedDeptLabel = departments.find((d) => d.id === formData.department)?.label;
  const selectedTreatmentName = filteredTreatments.find((t) => t.slug === formData.treatment)?.name;

  return (
    <div style={{ backgroundColor: "var(--color-background)", color: "#1A2B3C" }} className="pb-20">
      {/* ── LUXURY HERO SECTION ── */}
      <section
        className="relative overflow-hidden pt-16 pb-16 md:pt-24 md:pb-20"
        style={{
          background: "linear-gradient(135deg, #0A1828 0%, #112239 50%, #1E3A5F 100%)",
        }}
      >
        {/* Ambient background glow rings */}
        <div
          className="absolute -right-24 top-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full pointer-events-none opacity-15"
          style={{ border: "1px solid #C9A84C" }}
        />
        <div
          className="absolute -right-12 top-1/2 -translate-y-1/2 w-[260px] h-[260px] rounded-full pointer-events-none opacity-10"
          style={{ border: "1px solid #C9A84C" }}
        />

        <div className="max-w-[1240px] mx-auto px-5 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">
            {/* Hero Left Content */}
            <div className="w-full lg:w-[58%] flex flex-col items-start text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold text-[11px] font-bold uppercase tracking-wider mb-6">
                <ShieldCheck size={14} className="text-gold" />
                <span>100% Confidential Female Specialist Consultation</span>
              </div>

              <h1
                className="text-3.5xl sm:text-4xl md:text-5xl lg:text-5.5xl font-bold text-white leading-[1.1] mb-6"
                style={display}
              >
                Schedule Your Private <br className="hidden sm:inline" />
                <span className="text-gold">Clinical Consultation</span>
              </h1>

              <p className="text-sm md:text-base text-white/75 leading-relaxed mb-8 max-w-xl">
                Take full control of your health, skin, and wellness. Reserve your appointment with
                <strong> Dr. Farha Javaid</strong> today for personalized, compassionate care.
              </p>

              {/* Quick Actions */}
              <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
                <a
                  href="#booking-form"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gold text-navy font-extrabold text-sm shadow-lg hover:bg-gold-light transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  <Calendar size={18} />
                  <span>Book Online Now</span>
                </a>
                <a
                  href="https://wa.me/923415555223?text=Hi%20DFJ%20Clinics%2C%20I%20would%20like%20to%20book%20an%20appointment."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 text-white font-bold text-sm border border-white/20 hover:bg-white/20 transition-all duration-300 backdrop-blur-sm"
                >
                  <MessageCircle size={18} className="text-[#25D366]" />
                  <span>WhatsApp Booking</span>
                </a>
              </div>
            </div>

            {/* Hero Right Trust Card */}
            <div className="w-full lg:w-[42%]">
              <div className="relative overflow-hidden rounded-3xl p-7 md:p-8 bg-white/5 border border-white/15 backdrop-blur-md shadow-2xl text-left">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-bl-[100px] pointer-events-none" />

                <div className="flex items-center gap-1.5 text-gold mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                  <span className="ml-2 text-xs font-bold text-white/90">5.0 Star Rated Care</span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-2" style={display}>
                  500+ Satisfied Patients
                </h3>
                <p className="text-xs md:text-sm text-white/70 leading-relaxed mb-6">
                  Trusted by women across Wah Cantt & Rawalpindi for discreet gynecological,
                  obstetrical, and advanced aesthetic care.
                </p>

                <div className="pt-5 border-t border-white/10 space-y-3 text-xs text-white/80">
                  <div className="flex items-center gap-3">
                    <CheckCircle size={16} className="text-gold shrink-0" />
                    <span>Direct Consultation with Senior Specialist</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle size={16} className="text-gold shrink-0" />
                    <span>Strict Doctor-Patient Confidentiality Guarantee</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle size={16} className="text-gold shrink-0" />
                    <span>Modern Medical Facility & Sterile Standard</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MAIN SCHEDULING SECTION ── */}
      <section id="booking-form" className="py-12 md:py-16">
        <div className="max-w-[1240px] mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* ── LEFT COLUMN: Breathtaking Appointment Form (7 cols) ── */}
            <div className="lg:col-span-7 bg-white rounded-3xl border-t-4 border-t-gold border-x border-b border-slate-200/80 shadow-xl p-6 sm:p-8 md:p-10 text-left relative">
              {/* Form Header */}
              <div className="mb-8">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-gold mb-2 block">
                  CONFIDENTIAL ONLINE SCHEDULING
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-navy" style={display}>
                  Book Your Clinical Consultation
                </h2>
                <p className="text-xs md:text-sm text-slate-500 mt-1">
                  Fill out your preferred details below to reserve a private slot with Dr. Farha Javaid.
                </p>
              </div>

              {/* Privacy Notice Banner */}
              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 mb-8">
                <div className="p-2 rounded-xl bg-gold/10 text-gold shrink-0 mt-0.5">
                  <Lock size={16} />
                </div>
                <div className="text-xs">
                  <h4 className="font-bold text-navy uppercase tracking-wider mb-0.5">
                    100% Protected Privacy
                  </h4>
                  <p className="text-slate-600 leading-relaxed">
                    All personal details, symptoms, and consultation records are strictly confidential.
                  </p>
                </div>
              </div>

              {/* Step Progress Bar */}
              <div className="mb-8 pb-6 border-b border-slate-100">
                <div className="flex items-center justify-between text-xs font-extrabold text-slate-500 mb-3">
                  <span className={`flex items-center gap-1.5 ${isStep1Done ? "text-emerald-600" : "text-navy"}`}>
                    {isStep1Done ? <CheckCircle size={14} /> : null}
                    1. Patient Information
                  </span>
                  <span className={`flex items-center gap-1.5 ${isStep2Done ? "text-emerald-600" : isStep1Done ? "text-navy" : "text-slate-400"}`}>
                    {isStep2Done ? <CheckCircle size={14} /> : null}
                    2. Service Selection
                  </span>
                  <span className={`flex items-center gap-1.5 ${isStep3Done ? "text-emerald-600" : isStep2Done ? "text-navy" : "text-slate-400"}`}>
                    {isStep3Done ? <CheckCircle size={14} /> : null}
                    3. Date & Time
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden flex">
                  <div
                    className="h-full bg-gradient-to-r from-navy via-navy-light to-gold transition-all duration-500 rounded-full"
                    style={{
                      width: submitSuccess ? "100%" : isStep3Done ? "100%" : isStep2Done ? "66%" : isStep1Done ? "33%" : "12%",
                    }}
                  />
                </div>
              </div>

              {submitSuccess ? (
                /* Success Screen */
                <div className="py-12 flex flex-col items-center text-center space-y-5 animate-in fade-in-50 duration-300">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shadow-md">
                    <CheckCircle size={36} />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-navy" style={display}>
                    Appointment Request Received!
                  </h3>
                  <p className="text-sm md:text-base text-slate-600 leading-relaxed max-w-md">
                    Thank you, <strong>{formData.name}</strong>. Our receptionist will contact you via phone or WhatsApp shortly to confirm your exact hour slot.
                  </p>

                  <div className="pt-4 flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                    <button
                      onClick={resetForm}
                      className="px-6 py-3.5 rounded-xl bg-slate-100 text-navy font-bold text-xs hover:bg-slate-200 transition-colors"
                    >
                      Book Another Appointment
                    </button>
                    <a
                      href={`https://wa.me/923415555223?text=Hi%20DFJ%20Clinics%2C%20I%20just%20submitted%20an%20appointment%20request%20for%20${encodeURIComponent(formData.name)}.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3.5 rounded-xl bg-[#25D366] text-white font-bold text-xs flex items-center justify-center gap-2 hover:bg-[#20ba5a] transition-colors shadow-md"
                    >
                      <MessageCircle size={16} />
                      Confirm Faster on WhatsApp
                    </a>
                  </div>
                </div>
              ) : (
                /* Main Form */
                <form onSubmit={handleSubmit} className="space-y-8">
                  {submitError && (
                    <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2.5">
                      <AlertCircle size={18} className="shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  {/* Section 1: Patient Details */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                      <div className="flex items-center gap-2.5">
                        <span className="w-6 h-6 rounded-full bg-gold/15 text-gold text-[11px] font-extrabold flex items-center justify-center">
                          01
                        </span>
                        <h3 className="text-xs font-extrabold uppercase tracking-widest text-navy">
                          Patient Information
                        </h3>
                      </div>
                      {isStep1Done && (
                        <span className="text-[11px] font-bold text-emerald-600 flex items-center gap-1 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                          <Check size={12} /> Completed
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Full Name Input */}
                      <div className="space-y-1.5">
                        <label htmlFor="name" className="text-xs font-bold text-navy block">
                          Full Name <span className="text-rose-500">*</span>
                        </label>
                        <div className="relative flex items-center rounded-xl overflow-hidden border border-slate-200/90 bg-slate-50/60 focus-within:bg-white focus-within:border-gold focus-within:ring-2 focus-within:ring-gold/20 transition-all duration-200">
                          <div className="absolute left-3.5 text-slate-400 pointer-events-none">
                            <User size={16} />
                          </div>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                            className="w-full py-3.5 pl-10 pr-4 text-xs md:text-sm bg-transparent outline-none text-slate-800 placeholder-slate-400 font-medium"
                            required
                          />
                        </div>
                      </div>

                      {/* Phone Number Input */}
                      <div className="space-y-1.5">
                        <label htmlFor="phone" className="text-xs font-bold text-navy block">
                          Phone / WhatsApp Number <span className="text-rose-500">*</span>
                        </label>
                        <div className="relative flex items-center rounded-xl overflow-hidden border border-slate-200/90 bg-slate-50/60 focus-within:bg-white focus-within:border-gold focus-within:ring-2 focus-within:ring-gold/20 transition-all duration-200">
                          <div className="absolute left-3.5 text-slate-400 pointer-events-none">
                            <Phone size={16} />
                          </div>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="e.g. 0341 5555223"
                            className="w-full py-3.5 pl-10 pr-4 text-xs md:text-sm bg-transparent outline-none text-slate-800 placeholder-slate-400 font-medium"
                            required
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Section 2: Department & Treatment Selection */}
                  <div className="space-y-4 pt-2">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                      <div className="flex items-center gap-2.5">
                        <span className="w-6 h-6 rounded-full bg-gold/15 text-gold text-[11px] font-extrabold flex items-center justify-center">
                          02
                        </span>
                        <h3 className="text-xs font-extrabold uppercase tracking-widest text-navy">
                          Specialization & Service
                        </h3>
                      </div>
                      {isStep2Done && (
                        <span className="text-[11px] font-bold text-emerald-600 flex items-center gap-1 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                          <Check size={12} /> Selected
                        </span>
                      )}
                    </div>

                    {/* Department Quick Selection Cards */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-navy block">
                        Select Department <span className="text-rose-500">*</span>
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {departments.map((d) => {
                          const isSelected = formData.department === d.id;
                          const treatmentCount = treatmentsData.filter((t) => t.department === d.id).length;
                          const IconComp = DEPT_ICONS[d.id] || Stethoscope;

                          return (
                            <button
                              key={d.id}
                              type="button"
                              onClick={() => handleDepartmentSelect(d.id)}
                              className={`p-3.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[82px] relative overflow-hidden ${isSelected
                                  ? "bg-navy text-white border-gold shadow-md scale-[1.02] ring-2 ring-gold/30"
                                  : "bg-slate-50/60 text-navy border-slate-200/90 hover:border-gold/60 hover:bg-white hover:scale-[1.01]"
                                }`}
                            >
                              <div className="flex items-start justify-between">
                                <div className="flex items-center gap-2">
                                  <IconComp size={16} className={isSelected ? "text-gold" : "text-slate-400"} />
                                  <span className={`text-xs font-extrabold ${isSelected ? "text-gold" : "text-navy"}`}>
                                    {d.label}
                                  </span>
                                </div>
                                {isSelected ? (
                                  <div className="w-5 h-5 rounded-full bg-gold text-navy flex items-center justify-center shrink-0">
                                    <Check size={12} strokeWidth={3} />
                                  </div>
                                ) : (
                                  <span className="text-[10px] font-bold text-slate-400">
                                    {treatmentCount} services
                                  </span>
                                )}
                              </div>
                              <span className={`text-[10px] mt-2 font-medium ${isSelected ? "text-white/70" : "text-slate-500"}`}>
                                {d.id === "aesthetic"
                                  ? "Face, Botox, Fillers & Body"
                                  : d.id === "gynecology"
                                    ? "Menopause, PCOS & Infection"
                                    : d.id === "obstetrics"
                                      ? "Pre/Post Pregnancy & Delivery"
                                      : d.id === "aesthetic-gynecology"
                                        ? "Vaginal PRP & Tightening"
                                        : "Acne, Laser & Skin Care"}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Specific Treatment Dropdown */}
                    <div className="space-y-1.5 pt-2">
                      <label htmlFor="treatment" className="text-xs font-bold text-navy block">
                        Select Specific Treatment (Optional)
                      </label>
                      <div className="relative flex items-center rounded-xl overflow-hidden border border-slate-200/90 bg-slate-50/60 focus-within:bg-white focus-within:border-gold focus-within:ring-2 focus-within:ring-gold/20 transition-all duration-200">
                        <div className="absolute left-3.5 text-slate-400 pointer-events-none">
                          <Sparkles size={16} />
                        </div>
                        <select
                          id="treatment"
                          name="treatment"
                          value={formData.treatment}
                          onChange={handleChange}
                          disabled={!formData.department}
                          className="w-full py-3.5 pl-10 pr-10 text-xs md:text-sm bg-transparent outline-none text-slate-800 font-medium appearance-none cursor-pointer disabled:opacity-50"
                        >
                          <option value="">-- General Consultation / Checkup --</option>
                          {filteredTreatments.map((t) => (
                            <option key={t.slug} value={t.slug}>
                              {t.name}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          size={16}
                          className="absolute right-4 pointer-events-none text-slate-400"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Section 3: Date & Time Window */}
                  <div className="space-y-4 pt-2">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                      <div className="flex items-center gap-2.5">
                        <span className="w-6 h-6 rounded-full bg-gold/15 text-gold text-[11px] font-extrabold flex items-center justify-center">
                          03
                        </span>
                        <h3 className="text-xs font-extrabold uppercase tracking-widest text-navy">
                          Preferred Schedule
                        </h3>
                      </div>
                      {isStep3Done && (
                        <span className="text-[11px] font-bold text-emerald-600 flex items-center gap-1 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                          <Check size={12} /> Set
                        </span>
                      )}
                    </div>

                    {/* Date Picker & Quick Shortcuts */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label htmlFor="date" className="text-xs font-bold text-navy block">
                          Preferred Date <span className="text-rose-500">*</span>
                        </label>
                        {/* Quick Date Shortcuts */}
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setQuickDate(0)}
                            className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-gold/20 hover:text-navy text-[10px] font-bold text-slate-600 transition-colors cursor-pointer"
                          >
                            Today
                          </button>
                          <button
                            type="button"
                            onClick={() => setQuickDate(1)}
                            className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-gold/20 hover:text-navy text-[10px] font-bold text-slate-600 transition-colors cursor-pointer"
                          >
                            Tomorrow
                          </button>
                        </div>
                      </div>

                      <div className="relative flex items-center rounded-xl overflow-hidden border border-slate-200/90 bg-slate-50/60 focus-within:bg-white focus-within:border-gold focus-within:ring-2 focus-within:ring-gold/20 transition-all duration-200">
                        <div className="absolute left-3.5 text-slate-400 pointer-events-none">
                          <Calendar size={16} />
                        </div>
                        <input
                          type="date"
                          id="date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          min={new Date().toISOString().split("T")[0]}
                          className="w-full py-3.5 pl-10 pr-4 text-xs md:text-sm bg-transparent outline-none text-slate-800 font-medium cursor-pointer"
                          required
                        />
                      </div>
                    </div>

                    {/* Interactive Time Slot Cards */}
                    <div className="space-y-2 pt-2">
                      <label className="text-xs font-bold text-navy block">
                        Preferred Time Window (Optional)
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {TIME_SLOTS.map((slot) => {
                          const IconComp = slot.icon;
                          const isSelected = formData.timeSlot === slot.id;

                          return (
                            <button
                              key={slot.id}
                              type="button"
                              onClick={() => handleTimeSlotSelect(slot.id)}
                              className={`p-3 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between ${isSelected
                                  ? "bg-navy text-white border-gold shadow-md ring-2 ring-gold/30"
                                  : "bg-slate-50/60 text-navy border-slate-200/90 hover:border-gold/60 hover:bg-white"
                                }`}
                            >
                              <div className="flex items-center gap-2 mb-1">
                                <IconComp size={15} className={isSelected ? "text-gold" : "text-slate-500"} />
                                <span className="text-xs font-bold">{slot.label}</span>
                              </div>
                              <span className={`text-[10px] font-medium ${isSelected ? "text-white/70" : "text-slate-500"}`}>
                                {slot.time}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Additional Notes */}
                    <div className="space-y-1.5 pt-2">
                      <label htmlFor="message" className="text-xs font-bold text-navy block">
                        Additional Notes / Symptoms (Optional)
                      </label>
                      <div className="relative flex items-start rounded-xl overflow-hidden border border-slate-200/90 bg-slate-50/60 focus-within:bg-white focus-within:border-gold focus-within:ring-2 focus-within:ring-gold/20 transition-all duration-200 p-3">
                        <FileText
                          size={16}
                          className="mt-0.5 mr-2.5 text-slate-400 pointer-events-none shrink-0"
                        />
                        <textarea
                          id="message"
                          name="message"
                          rows={3}
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Briefly describe your symptoms or specific preferences..."
                          className="w-full bg-transparent outline-none text-xs md:text-sm text-slate-800 placeholder-slate-400 font-medium resize-none border-0 focus:ring-0 p-0"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#D4B456] via-[#C9A84C] to-[#B3933B] text-navy font-black text-base shadow-lg hover:shadow-xl hover:scale-[1.005] active:scale-[0.995] transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>Submitting Your Request...</span>
                      ) : (
                        <>
                          <span>Submit Appointment Request</span>
                          <ArrowRight size={18} />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* ── RIGHT COLUMN: Sidebar & Digital Ticket Preview (5 cols) ── */}
            <div className="lg:col-span-5 space-y-6">
              {/* Digital Appointment Ticket Preview */}
              <div className="rounded-3xl bg-white border border-slate-200/90 shadow-md text-left overflow-hidden relative">
                <div className="bg-navy p-5 text-white flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BookmarkCheck size={18} className="text-gold" />
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-white" style={display}>
                      Appointment Preview
                    </h4>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gold/20 text-gold uppercase">
                    Live Draft
                  </span>
                </div>

                <div className="p-6 space-y-3.5 text-xs">
                  <div className="flex justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-500 font-medium">Patient:</span>
                    <span className="font-bold text-navy">{formData.name || "—"}</span>
                  </div>

                  <div className="flex justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-500 font-medium">Contact:</span>
                    <span className="font-bold text-navy">{formData.phone || "—"}</span>
                  </div>

                  <div className="flex justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-500 font-medium">Department:</span>
                    <span className="font-bold text-gold">{selectedDeptLabel || "Not selected"}</span>
                  </div>

                  {selectedTreatmentName && (
                    <div className="flex justify-between py-1.5 border-b border-slate-100">
                      <span className="text-slate-500 font-medium">Service:</span>
                      <span className="font-bold text-navy max-w-[180px] text-right truncate">{selectedTreatmentName}</span>
                    </div>
                  )}

                  <div className="flex justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-500 font-medium">Date:</span>
                    <span className="font-bold text-navy">{formData.date || "Not selected"}</span>
                  </div>

                  <div className="flex justify-between py-1.5">
                    <span className="text-slate-500 font-medium">Time Window:</span>
                    <span className="font-bold text-navy uppercase text-[11px]">
                      {formData.timeSlot ? TIME_SLOTS.find((s) => s.id === formData.timeSlot)?.label : "Any Time"}
                    </span>
                  </div>
                </div>
              </div>

              {/* WhatsApp Fast Booking Card */}
              <div className="rounded-3xl p-7 bg-navy text-white shadow-xl border border-gold/30 relative overflow-hidden text-left">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-bl-[100px] pointer-events-none" />

                <div className="flex items-center gap-2 text-gold text-xs font-bold uppercase tracking-wider mb-4">
                  <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
                  <span>Instant Response (Avg 5 mins)</span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-3" style={display}>
                  Need Faster Booking?
                </h3>
                <p className="text-xs md:text-sm text-white/70 leading-relaxed mb-6">
                  Skip online forms completely. Connect directly with Dr. Farha Javaid's reception team
                  on WhatsApp for instant slot availability.
                </p>

                <a
                  href="https://wa.me/923415555223?text=Hi%20DFJ%20Clinics%2C%20I%20would%20like%20to%20book%20an%20appointment%20slot."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 rounded-2xl bg-[#25D366] text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#20ba5a] transition-all shadow-lg transform hover:-translate-y-0.5"
                >
                  <MessageCircle size={18} />
                  <span>Message WhatsApp Support</span>
                </a>
              </div>

              {/* Clinic Timings & Location Card */}
              <div className="rounded-3xl p-7 bg-white border border-slate-200 shadow-md space-y-6 text-left">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-gold/10 text-gold shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-1">
                      Clinic Operating Hours
                    </h4>
                    <p className="text-sm font-bold text-navy">
                      Monday – Saturday: <span className="text-slate-600 font-medium">10:00 AM – 08:00 PM</span>
                    </p>
                    <p className="text-xs font-semibold text-gold mt-1">Sunday: Closed</p>
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-100 flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-gold/10 text-gold shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-1">
                      Clinic Location
                    </h4>
                    <p className="text-xs md:text-sm text-navy/80 leading-relaxed font-medium">
                      Dr Farha Javaid Clinics (DFJ CLINICS), Barrier #03, KH 1417, Lalazar Mal Road, beside Scholars Science College, Wah Cantt.
                    </p>
                    <a
                      href="tel:+923415555223"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-gold hover:text-navy transition-colors mt-3"
                    >
                      <Phone size={14} />
                      <span>Call Reception: 0341-5555223</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
