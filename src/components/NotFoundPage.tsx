import React from "react";
import { Link } from "@tanstack/react-router";
import { Home, ArrowLeft, Calendar, Phone, Sparkles, Stethoscope, Search } from "lucide-react";

export function NotFoundPage() {
  const handleGoHome = (e: React.MouseEvent) => {
    // Ensure 100% reliable navigation even if TanStack router context drops
    if (typeof window !== "undefined") {
      window.location.href = "/";
    }
  };

  const handleGoBack = (e: React.MouseEvent) => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      window.history.back();
    } else if (typeof window !== "undefined") {
      window.location.href = "/";
    }
  };

  return (
    <div 
      className="min-h-[75vh] flex items-center justify-center px-4 py-16 md:py-24 relative overflow-hidden bg-gradient-to-b from-[#FAF8FC] via-white to-[#F4EEF7]"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      {/* Background Decorative Ambient Circles */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-br from-[#C9A24B]/10 via-[#1B3A5C]/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-2xl w-full text-center">
        {/* Luxury Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1B3A5C]/5 border border-[#1B3A5C]/10 text-[#1B3A5C] text-xs font-bold uppercase tracking-widest mb-6 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#C9A24B]" />
          <span>Error 404 • Page Not Found</span>
        </div>

        {/* 404 Display */}
        <h1 
          className="text-8xl md:text-9xl font-extrabold tracking-tight text-[#1B3A5C] mb-2 select-none"
          style={{ fontFamily: "'Fraunces', 'Playfair Display', serif" }}
        >
          4<span className="text-[#C9A24B]">0</span>4
        </h1>

        {/* Headline */}
        <h2 
          className="text-2xl md:text-3xl font-bold text-[#1B3A5C] mb-4"
          style={{ fontFamily: "'Fraunces', 'Playfair Display', serif" }}
        >
          Oops! This Page Has Moved or Doesn't Exist
        </h2>

        {/* Description */}
        <p className="text-gray-600 text-base md:text-lg max-w-lg mx-auto mb-8 leading-relaxed">
          The link you followed may be broken, or the page may have been relocated. Let’s get you back on track to world-class aesthetic & gynecological care.
        </p>

        {/* Main Working Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          {/* Go Back Button */}
          <button
            onClick={handleGoBack}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border-2 border-[#1B3A5C] text-[#1B3A5C] font-semibold text-sm hover:bg-[#1B3A5C] hover:text-white transition-all duration-200 shadow-sm active:scale-95 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Go Back</span>
          </button>

          {/* Return Home Button (Dual-wired Link + OnClick for 100% Reliability) */}
          <a
            href="/"
            onClick={(e) => {
              // Try router soft navigation if available, fallback to hard location
              try {
                handleGoHome(e);
              } catch (err) {
                window.location.href = "/";
              }
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#1B3A5C] to-[#2A4D77] text-white font-semibold text-sm hover:from-[#152e4a] hover:to-[#1f3b5e] shadow-lg shadow-[#1B3A5C]/25 hover:shadow-xl hover:shadow-[#1B3A5C]/35 transition-all duration-200 active:scale-95 cursor-pointer"
          >
            <Home className="w-4 h-4 text-[#C9A24B]" />
            <span>Return to Homepage</span>
          </a>

          {/* Book Appointment Button */}
          <a
            href="/book-appointment"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#C9A24B] hover:bg-[#b58f3b] text-[#1B3A5C] font-bold text-sm shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Appointment</span>
          </a>
        </div>

        {/* Quick Links Card */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-gray-100 shadow-xl max-w-xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">
            Popular Clinic Destinations
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <a
              href="/about"
              className="p-3 rounded-xl bg-gray-50 hover:bg-[#1B3A5C]/5 text-[#1B3A5C] font-semibold text-xs transition-colors text-center border border-gray-100"
            >
              About Dr. Farha
            </a>
            <a
              href="/services/aesthetic-concerns"
              className="p-3 rounded-xl bg-gray-50 hover:bg-[#1B3A5C]/5 text-[#1B3A5C] font-semibold text-xs transition-colors text-center border border-gray-100"
            >
              Aesthetic Treatments
            </a>
            <a
              href="/testimonials"
              className="p-3 rounded-xl bg-gray-50 hover:bg-[#1B3A5C]/5 text-[#1B3A5C] font-semibold text-xs transition-colors text-center border border-gray-100"
            >
              Patient Reviews
            </a>
            <a
              href="/contact"
              className="p-3 rounded-xl bg-gray-50 hover:bg-[#1B3A5C]/5 text-[#1B3A5C] font-semibold text-xs transition-colors text-center border border-gray-100"
            >
              Contact Clinic
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NotFoundPage;
