import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  MapPin,
  Phone,
  MessageCircle,
  Clock,
  Send,
  CheckCircle2,
  ExternalLink,
  Calendar,
  AlertCircle,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";



const display = { fontFamily: "'Outfit', sans-serif" };

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    inquiryType: "General Inquiry",
    message: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [touched, setTouched] = useState({
    name: false,
    phone: false,
    email: false,
    message: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showMobileSticky, setShowMobileSticky] = useState(false);

  useEffect(() => {
    // Scroll handling for mobile sticky nav
    const handleScroll = () => {
      if (window.scrollY > 350) setShowMobileSticky(true);
      else setShowMobileSticky(false);
    };
    window.addEventListener("scroll", handleScroll);

    // Intersection Observer for scroll animations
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

    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  const validateField = (name: string, value: string) => {
    let error = "";
    if (name === "name") {
      if (!value.trim()) error = "Full Name is required.";
      else if (value.trim().length < 3) error = "Name must be at least 3 characters.";
    }
    if (name === "phone") {
      if (!value.trim()) error = "Phone Number is required.";
      else if (!/^\+?[0-9\s\-()]{7,16}$/.test(value.trim()))
        error = "Please enter a valid phone number.";
    }
    if (name === "email" && value.trim()) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()))
        error = "Please enter a valid email address.";
    }
    if (name === "message") {
      if (!value.trim()) error = "Your message is required.";
      else if (value.trim().length < 10) error = "Message must be at least 10 characters.";
    }
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleBlur = (field: keyof typeof touched) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateField(field, (formData as any)[field]);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if ((touched as any)[name]) {
      validateField(name, value);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const allTouched = { name: true, phone: true, email: true, message: true };
    setTouched(allTouched);

    validateField("name", formData.name);
    validateField("phone", formData.phone);
    validateField("email", formData.email);
    validateField("message", formData.message);

    const hasErrors =
      !formData.name.trim() ||
      formData.name.trim().length < 3 ||
      !formData.phone.trim() ||
      !/^\+?[0-9\s\-()]{7,16}$/.test(formData.phone.trim()) ||
      (!!formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) ||
      !formData.message.trim() ||
      formData.message.trim().length < 10;

    if (hasErrors) {
      setSubmitError("Please correct the errors in the form before submitting.");
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const payload = {
        access_key: "33848907-65ef-4a99-b119-67d0238eed43",
        subject: "New Contact Form Submission - DFJ Clinics",
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        inquiry_type: formData.inquiryType,
        message: `[INQUIRY TYPE: ${formData.inquiryType.toUpperCase()}]\n\n${formData.message}`,
      };

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setIsSubmitting(false);
        setSubmitSuccess(true);
        setFormData({ name: "", email: "", phone: "", inquiryType: "General Inquiry", message: "" });
        setTouched({ name: false, phone: false, email: false, message: false });
      } else {
        setIsSubmitting(false);
        setSubmitError("Something went wrong. Please try again or contact us directly.");
      }
    } catch {
      setIsSubmitting(false);
      setSubmitError("Something went wrong. Please try again or contact us directly.");
    }
  };

  const faqs = [
    {
      q: "What are your consultation timings?",
      a: "Dr. Farha Javaid is available Monday through Saturday from 10:00 AM to 08:00 PM. The clinic is closed on Sundays.",
    },
    {
      q: "Do I need an appointment for aesthetic procedures?",
      a: "Yes. All consultation slots and clinical aesthetic treatments are scheduled strictly by appointment to guarantee patient privacy and minimal waiting time.",
    },
    {
      q: "Is my consultation history kept confidential?",
      a: "Absolutely. Patient privacy is our highest priority. All medical histories and treatment records are kept strictly confidential.",
    },
    {
      q: "Where is the clinic located?",
      a: "Our clinic is situated at Barrier # 03, KH 1417, Lalazar Mal Road, beside Scholars Science College, Wah Cantt, Rawalpindi. You can use the map below for directions.",
    },
  ];

  return (
    <>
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
 
 /* Floating label transition */
 .input-wrap:focus-within label {
 color: #C9A84C;
 transform: translateY(-2px);
 }
 
 /* Form input focus glow */
 .form-input:focus {
 border-color: #C9A84C;
 box-shadow: 0 4px 15px -3px rgba(201,168,76,0.15);
 }
 `}</style>

      <div className="bg-background text-navy font-sans min-h-screen selection:bg-gold/30 flex flex-col items-start text-left">
        {/* HERO SECTION */}
        <section className="relative w-full pt-16 pb-12 md:pt-24 md:pb-20 overflow-hidden flex items-center md:min-h-[500px] lg:min-h-[550px]">
          <div className="max-w-[1200px] w-full mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center gap-10 md:gap-12 lg:gap-16">
              {/* HERO IMAGE: Mobile top (bleed), Desktop right */}
              <div
                className="w-[100vw] -mx-6 md:mx-0 md:w-[45%] md:order-2 reveal-base "
                data-delay="400ms"
              >
                <div className="relative md:p-4">
                  {/* Subtle offset frame */}
                  <div className="hidden md:block absolute inset-0 border-[1.5px] border-gold/20 translate-x-3 translate-y-3 -z-10" />
                  <div className="overflow-hidden md:shadow-lg relative aspect-[4/3] md:aspect-square bg-surface">
                    <img
                      src="/contact_hero_clean.webp"
                      alt="Clinic Interior"
                      className="w-full h-full object-cover rounded-b-2xl md:rounded-none"
                    />
                  </div>
                </div>
              </div>

              {/* HERO TEXT: Mobile bottom, Desktop left */}
              <div className="w-full md:w-[55%] flex flex-col items-start text-left relative md:order-1 pt-6 md:pt-0">
                <span className="reveal-base text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase text-gold mb-5 flex items-center gap-3">
                  <span className="w-8 h-[1px] bg-gold"></span> Contact Us
                </span>
                <h1
                  className="reveal-base text-[2.5rem] sm:text-[3.25rem] md:text-[3.5rem] lg:text-[4rem] font-bold text-navy leading-[1.1] mb-5 max-w-[600px]"
                  data-delay="100ms"
                  style={display}
                >
                  We’re Here to Help You.
                </h1>
                <p
                  className="reveal-base text-[14px] md:text-[16px] text-navy/70 leading-relaxed mb-8 max-w-md md:max-w-[460px] lg:max-w-[500px] text-left"
                  data-delay="200ms"
                >
                  We’re here to provide the compassionate care you deserve. Let us know how we can
                  support you.
                </p>

                <div
                  className="reveal-base flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-2"
                  data-delay="300ms"
                >
                  <a
                    href="https://wa.me/923415555223"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp"
                  >
                    <MessageCircle size={18} />
                    Chat on WhatsApp
                  </a>
                  <a href="tel:+923415555223" className="btn-secondary">
                    <Phone size={16} />
                    Call Us Directly
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MAIN TWO-COLUMN SECTION */}
        <section className="w-full bg-surface border-y border-border-subtle">
          <div className="max-w-[1200px] w-full mx-auto px-6 py-10 md:py-16 lg:py-24">
            <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-start text-left">
              {/* LEFT COLUMN: Clinic Details & Map */}
              <div className="w-full lg:w-[40%] flex flex-col gap-8 reveal-base">
                <div className="flex flex-col gap-6 text-left">
                  {/* Editorial Info Block */}
                  <div className="pl-4 border-l border-gold">
                    <h3
                      className="text-[1.75rem] md:text-3xl font-bold text-navy mb-5 md:mb-6 text-left"
                      style={display}
                    >
                      Clinic Details
                    </h3>

                    <div className="flex flex-col gap-5">
                      <div className="flex gap-4 items-start">
                        <div className="mt-1">
                          <MapPin size={18} className="text-gold" />
                        </div>
                        <div className="text-left">
                          <h4 className="text-[10px] font-bold uppercase tracking-wider text-navy/50 mb-1 text-left">
                            Location
                          </h4>
                          <p className="text-sm font-semibold text-navy mb-0.5 text-left">
                            DFJ Clinics
                          </p>
                          <p className="text-[13px] md:text-sm text-navy/70 leading-relaxed pr-4 text-left">
                            Barrier # 03, KH 1417, Lalazar Mal Road, beside Scholars Science
                            College, Wah Cantt, Rawalpindi.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start">
                        <div className="mt-1">
                          <Clock size={18} className="text-gold" />
                        </div>
                        <div className="w-full pr-4 text-left">
                          <h4 className="text-[10px] font-bold uppercase tracking-wider text-navy/50 mb-1 text-left">
                            Opening Hours
                          </h4>
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center justify-between text-[13px] text-navy/70">
                              <span className="font-semibold text-navy">Mon - Sat</span>
                              <span>10:00 AM - 8:00 PM</span>
                            </div>
                            <div className="flex items-center justify-between text-[13px] text-navy/70 pt-1 border-t border-border-subtle">
                              <span className="font-semibold text-navy">Sunday</span>
                              <span className="text-gold font-bold text-[9px] uppercase tracking-widest">
                                Closed
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-4 items-start">
                        <div className="mt-1">
                          <Phone size={18} className="text-gold" />
                        </div>
                        <div className="text-left">
                          <h4 className="text-[10px] font-bold uppercase tracking-wider text-navy/50 mb-1 text-left">
                            Direct Contact
                          </h4>
                          <a
                            href="tel:+923415555223"
                            className="block text-[13px] md:text-sm font-semibold text-navy mb-1 hover:text-gold transition-colors text-left"
                          >
                            0341-5555223
                          </a>
                          <a
                            href="tel:+92514518994"
                            className="block text-[13px] md:text-sm font-semibold text-navy mb-1 hover:text-gold transition-colors text-left"
                          >
                            (051) 4518994
                          </a>
                          <a
                            href="https://wa.me/923415555223"
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-1.5 text-[12px] md:text-[13px] font-bold text-gold hover:text-navy transition-colors text-left"
                          >
                            <MessageCircle size={14} /> WhatsApp Support
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Google Map */}
                <div className="relative rounded-xl overflow-hidden shadow-sm border border-border-subtle transition-all duration-300 hover:shadow-md">
                  {/* Subtle tint overlay to blend map with colors */}
                  <div className="absolute inset-0 bg-navy/5 pointer-events-none z-10 mix-blend-multiply"></div>
                  <iframe
                    title="Google Map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3313.682662058348!2d72.7186147!3d33.792582!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfa7d18adb263f%3A0x79e3846b702cdec5!2sDr%20Farha%20Javaid%20Clinics%20(%20DFJ%20CLINICS)!5e0!3m2!1sen!2spk!4v1700000000000!5m2!1sen!2spk&disableDefaultUI=1"
                    width="100%"
                    className="h-48 md:h-64"
                    style={{ border: 0, filter: "grayscale(0.15) contrast(1.05)" }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

              {/* RIGHT COLUMN: Contact Form */}
              <div className="w-full lg:w-[60%] reveal-base " data-delay="200ms">
                <div className="card-standard">
                  <div className="mb-8 md:mb-10 text-left">
                    <h2
                      className="text-[1.75rem] md:text-3xl lg:text-4xl font-bold text-navy mb-2 text-left"
                      style={display}
                    >
                      Send Us a Message
                    </h2>
                    <p className="text-[13px] md:text-sm text-navy/60 text-left">
                      Fill out the form below, and our team will respond shortly.
                    </p>
                  </div>

                  {submitSuccess ? (
                    <div className="py-10 flex flex-col items-start text-left reveal-base">
                      <div className="w-12 h-12 mb-4">
                        <CheckCircle2 size={40} className="text-gold" />
                      </div>
                      <h3 className="text-2xl font-bold text-navy mb-3 text-left" style={display}>
                        Message Received
                      </h3>
                      <p className="text-navy/70 mb-6 max-w-md text-[13px] md:text-base leading-relaxed text-left">
                        Thank you for reaching out. A member of our clinical team will review your
                        inquiry and contact you shortly.
                      </p>
                      <button
                        onClick={() => setSubmitSuccess(false)}
                        className="text-[10px] md:text-xs font-bold text-gold border-b border-gold/30 hover:border-gold pb-1 uppercase tracking-[0.1em] transition-all"
                      >
                        Send Another Message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col gap-6 text-left">
                      {submitError && (
                        <div className="p-3 md:p-4 bg-red-50 text-red-600 text-[13px] md:text-sm flex items-center gap-2 border border-red-100 text-left">
                          <AlertCircle size={16} /> {submitError}
                        </div>
                      )}

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Name */}
                        <div className="flex flex-col gap-1.5 input-wrap">
                          <label
                            htmlFor="name"
                            className="text-[10px] font-bold uppercase tracking-widest text-navy/50 transition-all duration-200 text-left"
                          >
                            Full Name <span className="text-gold">*</span>
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            onBlur={() => handleBlur("name")}
                            placeholder="Your full name"
                            className={`form-input border-b-[1.5px] px-0 py-2.5 text-[15px] text-navy bg-transparent transition-all duration-200 outline-none placeholder:text-navy/30 ${
                              touched.name && errors.name
                                ? "border-red-400"
                                : "border-border-subtle"
                            }`}
                          />
                          {touched.name && errors.name && (
                            <span className="text-[11px] text-red-500 mt-1 text-left">
                              {errors.name}
                            </span>
                          )}
                        </div>

                        {/* Phone */}
                        <div className="flex flex-col gap-1.5 input-wrap">
                          <label
                            htmlFor="phone"
                            className="text-[10px] font-bold uppercase tracking-widest text-navy/50 transition-all duration-200 text-left"
                          >
                            Phone Number <span className="text-gold">*</span>
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            onBlur={() => handleBlur("phone")}
                            placeholder="e.g. 03415555223"
                            className={`form-input border-b-[1.5px] px-0 py-2.5 text-[15px] text-navy bg-transparent transition-all duration-200 outline-none placeholder:text-navy/30 ${
                              touched.phone && errors.phone
                                ? "border-red-400"
                                : "border-border-subtle"
                            }`}
                          />
                          {touched.phone && errors.phone && (
                            <span className="text-[11px] text-red-500 mt-1 text-left">
                              {errors.phone}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Email */}
                        <div className="flex flex-col gap-1.5 input-wrap">
                          <label
                            htmlFor="email"
                            className="text-[10px] font-bold uppercase tracking-widest text-navy/50 transition-all duration-200 text-left"
                          >
                            Email Address
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            onBlur={() => handleBlur("email")}
                            placeholder="your@email.com"
                            className={`form-input border-b-[1.5px] px-0 py-2.5 text-[15px] text-navy bg-transparent transition-all duration-200 outline-none placeholder:text-navy/30 ${
                              touched.email && errors.email
                                ? "border-red-400"
                                : "border-border-subtle"
                            }`}
                          />
                          {touched.email && errors.email && (
                            <span className="text-[11px] text-red-500 mt-1 text-left">
                              {errors.email}
                            </span>
                          )}
                        </div>

                        {/* Inquiry Type Dropdown */}
                        <div className="flex flex-col gap-1.5 input-wrap relative">
                          <label
                            htmlFor="inquiryType"
                            className="text-[10px] font-bold uppercase tracking-widest text-navy/50 transition-all duration-200 text-left"
                          >
                            Type of Inquiry
                          </label>
                          <select
                            id="inquiryType"
                            name="inquiryType"
                            value={formData.inquiryType}
                            onChange={handleChange}
                            className="input-standard"
                          >
                            <option value="General Inquiry">General Inquiry</option>
                            <option value="Appointment Request">Appointment Request</option>
                            <option value="Treatment Information">Treatment Information</option>
                            <option value="Feedback / Other">Feedback / Other</option>
                          </select>
                          <ChevronDown
                            size={14}
                            className="absolute right-0 bottom-3 text-navy/50 pointer-events-none"
                          />
                        </div>
                      </div>

                      {/* Message */}
                      <div className="flex flex-col gap-1.5 input-wrap">
                        <label
                          htmlFor="message"
                          className="text-[10px] font-bold uppercase tracking-widest text-navy/50 transition-all duration-200 text-left"
                        >
                          Message <span className="text-gold">*</span>
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          rows={4}
                          value={formData.message}
                          onChange={handleChange}
                          onBlur={() => handleBlur("message")}
                          placeholder="How can we help you today?"
                          className={`form-input border-b-[1.5px] px-0 py-2.5 text-[15px] text-navy bg-transparent transition-all duration-200 outline-none resize-none placeholder:text-navy/30 ${
                            touched.message && errors.message
                              ? "border-red-400"
                              : "border-border-subtle"
                          }`}
                        />
                        {touched.message && errors.message && (
                          <span className="text-[11px] text-red-500 mt-1 text-left">
                            {errors.message}
                          </span>
                        )}
                      </div>

                      {/* Submit & Trust Note */}
                      <div className="mt-2 md:mt-4 flex flex-col md:flex-row items-start md:items-center justify-start gap-4 md:gap-6 text-left">
                        <button type="submit" disabled={isSubmitting} className="btn-primary">
                          {isSubmitting ? "Sending..." : "Send Message"}
                          {!isSubmitting && <Send size={14} />}
                        </button>
                        <div className="flex items-center gap-2 text-[10px] text-navy/50 uppercase tracking-wide">
                          <ShieldCheck size={14} className="text-gold shrink-0" />
                          We respect your privacy.
                        </div>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="w-full bg-background py-16 md:py-24 border-b border-border-subtle">
          <div className="max-w-[800px] w-full mx-auto px-6 reveal-base">
            <div className="mb-10 text-left">
              <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase text-gold block text-left mb-2">
                Helpful Info
              </span>
              <h2
                className="text-[1.75rem] md:text-3xl lg:text-4xl font-bold text-navy text-left"
                style={display}
              >
                Common Questions
              </h2>
            </div>

            <div className="flex flex-col gap-0 text-left">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="bg-transparent border-t border-border-subtle overflow-hidden last:border-b"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full py-5 md:py-6 text-left flex justify-between items-center group focus:outline-none"
                    >
                      <div className="flex items-center gap-4 md:gap-6 pr-4">
                        <span className="text-[10px] md:text-[11px] font-bold text-navy/30 group-hover:text-gold transition-colors w-4 md:w-5 shrink-0">
                          0{idx + 1}
                        </span>
                        <span className="font-semibold text-[14px] md:text-[16px] text-navy group-hover:text-gold transition-all">
                          {faq.q}
                        </span>
                      </div>
                      <div className="w-6 h-6 md:w-8 md:h-8 flex items-center justify-end shrink-0">
                        <ChevronDown
                          size={16}
                          className={`text-navy/40 group-hover:text-gold transition-transform duration-300 ease-in-out ${isOpen ? "rotate-180 text-gold" : ""}`}
                        />
                      </div>
                    </button>
                    <div
                      className={`grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100 pb-5 md:pb-6" : "grid-rows-[0fr] opacity-0"}`}
                    >
                      <div className="overflow-hidden pl-8 md:pl-[44px]">
                        <p className="text-[13px] md:text-[15px] text-navy/70 leading-relaxed text-left">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* MOBILE STICKY FLOATING ACTION BAR */}
        {showMobileSticky && (
          <div className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden bg-surface/95 backdrop-blur-md border-t border-border-subtle p-3 pb-safe shadow-[0_-10px_40px_rgba(45,74,107,0.05)] reveal-base">
            <div className="flex gap-2.5 w-full">
              <a
                href="https://wa.me/923415555223"
                className="flex-1 bg-navy text-[#FFFFFF] py-3.5 px-4 text-center font-bold text-[11px] uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <MessageCircle size={15} />
                WhatsApp
              </a>
              <a
                href="tel:+923415555223"
                className="flex-1 bg-gold text-[#FFFFFF] py-3.5 px-4 text-center font-bold text-[11px] uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <Phone size={15} />
                Call Now
              </a>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
