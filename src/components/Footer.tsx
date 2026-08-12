import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Instagram, Facebook, Youtube } from "lucide-react";

const C = {
  primary: "var(--color-navy)", // deep steel blue
  secondary: "var(--color-gold)", // warm gold
  textDark: "#1A2B3C", // dark navy charcoal
  white: "#FFFFFF",
};

const display = { fontFamily: "'Outfit', sans-serif" };

const TEL = "tel:+923415555223";
const WA = "https://wa.me/923415555223";
const IG = "https://www.instagram.com/dfjclinics/";
const FB = "https://www.facebook.com/DFJCLINICS/";
const YT = "https://www.youtube.com/@DFJCLINICS";

export default function Footer() {
  return (
    <footer
      role="contentinfo"
      style={{ backgroundColor: C.textDark }}
      className="py-[60px] text-white/70"
    >
      <div className="max-w-[1200px] mx-auto px-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Column 1: Clinic Branding */}
        <div>
          <div className="flex items-center gap-3">
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                overflow: "hidden",
                border: `1.5px solid ${C.secondary}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#06152d",
                flexShrink: 0,
              }}
            >
              <img
                src="/logo.png?v=2"
                alt="DFJ Clinics Logo"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div className="flex flex-col">
              <span
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: 20,
                  color: C.white,
                  fontWeight: 700,
                  lineHeight: 1.15,
                  letterSpacing: "0.5px",
                }}
              >
                DFJ Clinics
              </span>
              <span
                style={{
                  fontSize: 10,
                  color: C.secondary,
                  fontWeight: 600,
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                }}
              >
                A G W
              </span>
            </div>
          </div>
          <p className="mt-4 text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>
            Pakistan's premier certified clinic for Aesthetic Gynecology, Obstetrics &amp; Aesthetic
            Medicine.
          </p>

          {/* Social Icons */}
          <div className="mt-5 flex gap-3">
            {[
              { I: Instagram, h: IG, n: "Instagram" },
              { I: Facebook, h: FB, n: "Facebook" },
              { I: Youtube, h: YT, n: "YouTube" },
            ].map(({ I, h, n }) => (
              <a
                key={n}
                href={h}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`DFJ Clinics on ${n}`}
                className="flex items-center justify-center rounded-full transition-transform hover:scale-110"
                style={{ width: 34, height: 34, backgroundColor: "rgba(255,255,255,0.08)" }}
              >
                <I size={16} color={C.white} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {/* Column 2: Departments */}
        <div>
          <div
            style={{
              fontSize: 12,
              color: "rgba(255,255,255,0.5)",
              textTransform: "uppercase",
              letterSpacing: 1.5,
            }}
          >
            Departments
          </div>
          <div className="mt-4 flex flex-col gap-3">
            {[
              { label: "Aesthetic Treatments", to: "/treatments/aesthetic" },
              { label: "Gynecological Concerns", to: "/treatments/gynecology" },
              { label: "Obstetrics", to: "/treatments/obstetrics" },
              { label: "Aesthetic Gynecology", to: "/treatments/aesthetic-gynecology" },
              { label: "Dermatology Treatments", to: "/treatments/dermatology" },
            ].map((it, idx) => (
              <Link
                key={idx}
                to={it.to}
                className="text-sm transition-colors duration-200 hover:text-white"
                style={{ color: "rgba(255,255,255,0.7)" }}
                activeProps={{ style: { color: C.secondary } }}
              >
                {it.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Column 3: Site Pages */}
        <div>
          <div
            style={{
              fontSize: 12,
              color: "rgba(255,255,255,0.5)",
              textTransform: "uppercase",
              letterSpacing: 1.5,
            }}
          >
            Site Links
          </div>
          <div className="mt-4 flex flex-col gap-3">
            {[
              { label: "Home", to: "/" },
              { label: "About Us", to: "/about" },
              { label: "Blog", to: "/blog" },
              { label: "Testimonials", to: "/testimonials" },
              { label: "Book Appointment", to: "/book-appointment" },
            ].map((it, idx) => (
              <Link
                key={idx}
                to={it.to}
                className="text-sm transition-colors duration-200 hover:text-white"
                style={{ color: "rgba(255,255,255,0.7)" }}
                activeProps={{ style: { color: C.secondary } }}
              >
                {it.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Column 4: Contact details */}
        <div>
          <div
            style={{
              fontSize: 12,
              color: "rgba(255,255,255,0.5)",
              textTransform: "uppercase",
              letterSpacing: 1.5,
            }}
          >
            Contact Us
          </div>
          <div
            className="mt-4 flex flex-col gap-3.5 text-xs"
            style={{ color: "rgba(255,255,255,0.7)" }}
          >
            <div className="flex items-start gap-2.5">
              <Phone size={15} color="rgba(255,255,255,0.5)" className="mt-0.5" />
              <div className="flex flex-col gap-1">
                <a href={TEL} className="hover:text-white transition-colors">
                  0341-5555223
                </a>
                <a href="tel:+92514518994" className="hover:text-white transition-colors">
                  (051) 4518994
                </a>
                <a
                  href={WA}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#4CAF7D] hover:underline"
                >
                  WhatsApp Chat
                </a>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Mail size={15} color="rgba(255,255,255,0.5)" className="mt-0.5" />
              <a href="mailto:dfjclinics@gmail.com" className="hover:text-white transition-colors">
                dfjclinics@gmail.com
              </a>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin size={15} color="rgba(255,255,255,0.5)" className="mt-0.5" />
              <span className="leading-relaxed">
                Barrier # 03, KH 1417, Lalazar Mal Road, beside Scholars Science College, Wah Cantt,
                Rawalpindi.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        className="max-w-[1200px] mx-auto px-5 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs"
        style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
      >
        <div style={{ color: "rgba(255,255,255,0.5)" }}>
          © 2026 DFJ Clinics. All Rights Reserved.
        </div>
        <div className="flex gap-4" style={{ color: "rgba(255,255,255,0.5)" }}>
          <a href="#" className="hover:text-white transition-colors">
            Privacy Policy
          </a>
          <span style={{ color: "rgba(255,255,255,0.2)" }}>|</span>
          <a href="#" className="hover:text-white transition-colors">
            Terms of Service
          </a>
        </div>
        <div style={{ color: "rgba(255,255,255,0.3)" }}>
          Crafted  with ❤️ for Better Care in Wah Cantt, Pakistan
        </div>
      </div>
    </footer>
  );
}
