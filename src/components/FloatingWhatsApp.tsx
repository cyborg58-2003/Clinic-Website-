import React, { useState, useEffect } from "react";
import { X, MessageCircle, Send } from "lucide-react";

interface FloatingWhatsAppProps {
  phoneNumber?: string;
  defaultMessage?: string;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({
  phoneNumber = "923415555223",
  defaultMessage = "Hello Dr. Farha Javaid Clinics! I would like to inquire about a consultation.",
}) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  // Auto-show friendly tooltip message after 3 seconds to welcome visitors
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!hasInteracted) {
        setShowTooltip(true);
      }
    }, 2800);
    return () => clearTimeout(timer);
  }, [hasInteracted]);

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end pointer-events-auto select-none">
      {/* Interactive Floating Chat Bubble Tooltip */}
      {showTooltip && (
        <div 
          className="mb-3 max-w-[280px] bg-white text-[#1B3A5C] p-3.5 rounded-2xl shadow-[0_12px_35px_rgba(27,58,92,0.18)] border border-[#E5E7EB] relative animate-in fade-in slide-in-from-bottom-3 duration-300 flex flex-col gap-1.5"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          <button
            onClick={() => {
              setShowTooltip(false);
              setHasInteracted(true);
            }}
            className="absolute -top-2 -left-2 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full p-1 transition-colors shadow-sm"
            aria-label="Close tooltip"
          >
            <X size={12} />
          </button>
          
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#25D366] animate-pulse" />
            <span className="text-[11px] font-bold tracking-wider uppercase text-[#C9A24B]">
              Online Now
            </span>
          </div>

          <p className="text-[13px] leading-snug font-medium text-[#2C3E50]">
            👋 Hello! Need immediate medical advice or wish to book a consultation?
          </p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              setShowTooltip(false);
              setHasInteracted(true);
            }}
            className="mt-1 flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#128C7E] text-white text-[12px] font-semibold py-1.5 px-3 rounded-xl transition-all duration-200 shadow-sm"
          >
            <Send size={12} />
            <span>Chat on WhatsApp</span>
          </a>

          {/* Speech bubble tail pointing down to WhatsApp button */}
          <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white border-r border-b border-[#E5E7EB] rotate-45" />
        </div>
      )}

      {/* Main Floating WhatsApp Button */}
      <div className="relative group">
        {/* Pulsing Outer Aura Ring */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-65 blur-[3px] group-hover:opacity-100 animate-pulse transition-opacity duration-300" />
        
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setHasInteracted(true)}
          onMouseEnter={() => setShowTooltip(true)}
          className="relative flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-tr from-[#128C7E] to-[#25D366] text-white shadow-[0_8px_25px_rgba(37,211,102,0.45)] hover:shadow-[0_12px_35px_rgba(37,211,102,0.65)] hover:scale-110 active:scale-95 transition-all duration-300 group focus:outline-none"
          aria-label="Chat with Dr. Farha Javaid Clinics on WhatsApp"
        >
          {/* Official WhatsApp SVG Icon */}
          <svg
            className="w-8 h-8 md:w-9 md:h-9 fill-current transition-transform duration-300 group-hover:scale-105"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-1.099 4.018 4.015-1.051zm10.742-6.52c-.126-.209-.459-.333-.961-.584s-2.966-1.464-3.426-1.631c-.459-.167-.794-.25-.126.25.669.501.961.752 1.127.919.167.167.334.376.167.669-.167.292-.752 1.002-1.253 1.587-.501.585-1.002 1.086-1.503 1.337-.501.25-1.002.376-1.503.376s-.877-.126-1.295-.376c-.418-.25-1.754-1.086-3.007-2.214-1.253-1.128-1.921-2.423-2.172-2.841s-.042-.669.209-.919c.251-.25.501-.585.752-.877s.334-.585.501-.877c.167-.292.084-.585-.042-.835s-1.128-2.715-1.545-3.718c-.418-1.002-.835-.835-1.128-.835h-.961c-.334 0-.877.126-1.337.626s-1.754 1.671-1.754 4.093c0 2.422 1.754 4.76 2.005 5.094s3.467 5.295 8.397 7.422c4.93 2.127 4.93 1.419 5.849 1.336s2.966-1.211 3.384-2.381c.418-1.17.418-2.172.292-2.381z" />
          </svg>

          {/* Active Online Notification Badge */}
          <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C9A24B] opacity-75" />
            <span className="relative inline-flex rounded-full h-4 w-4 bg-[#C9A24B] text-[10px] font-extrabold text-[#1B3A5C] items-center justify-center shadow-md">
              1
            </span>
          </span>
        </a>
      </div>
    </div>
  );
};

export default FloatingWhatsApp;
