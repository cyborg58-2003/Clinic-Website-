import React from "react";
import { RefreshCw, Home, Phone, AlertTriangle, Sparkles } from "lucide-react";

interface ErrorPageProps {
  error?: Error;
  reset?: () => void;
  onRefresh?: () => void;
}

export function ErrorPage({ error, reset, onRefresh }: ErrorPageProps) {
  const handleTryAgain = () => {
    try {
      if (onRefresh) onRefresh();
      if (reset) reset();
    } catch (e) {
      // Fallback to hard reload if state reset fails
    }
    if (typeof window !== "undefined") {
      window.location.reload();
    }
  };

  const handleGoHome = () => {
    if (typeof window !== "undefined") {
      window.location.href = "/";
    }
  };

  return (
    <div 
      className="min-h-[75vh] flex items-center justify-center px-4 py-16 md:py-24 relative overflow-hidden bg-gradient-to-b from-[#FAF8FC] via-white to-[#F4EEF7]"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-br from-rose-500/10 via-[#1B3A5C]/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-xl w-full text-center">
        {/* Warning Icon Badge */}
        <div className="w-16 h-16 rounded-full bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center mx-auto mb-6 shadow-md">
          <AlertTriangle className="w-8 h-8" />
        </div>

        {/* Title */}
        <h1 
          className="text-3xl md:text-4xl font-extrabold text-[#1B3A5C] mb-3"
          style={{ fontFamily: "'Fraunces', 'Playfair Display', serif" }}
        >
          Something Went Wrong
        </h1>

        <p className="text-gray-600 text-sm md:text-base max-w-md mx-auto mb-8 leading-relaxed">
          We encountered an unexpected temporary error while rendering this section. You can try refreshing the page or head back home.
        </p>

        {/* Technical details if present */}
        {error?.message && (
          <div className="mb-8 p-3.5 rounded-xl bg-gray-50 border border-gray-200 text-left text-xs font-mono text-gray-700 max-w-md mx-auto overflow-x-auto shadow-inner">
            <span className="font-bold text-rose-600 uppercase tracking-wider block mb-1">Error Trace:</span>
            {error.message}
          </div>
        )}

        {/* Working Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-10">
          <button
            onClick={handleTryAgain}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#1B3A5C] to-[#2A4D77] text-white font-semibold text-sm hover:from-[#152e4a] hover:to-[#1f3b5e] shadow-lg shadow-[#1B3A5C]/20 transition-all duration-200 active:scale-95 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4 text-[#C9A24B]" />
            <span>Try Again / Refresh</span>
          </button>

          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleGoHome();
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border-2 border-[#1B3A5C] text-[#1B3A5C] font-semibold text-sm hover:bg-[#1B3A5C] hover:text-white transition-all duration-200 shadow-sm active:scale-95 cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </a>

          <a
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#C9A24B] hover:bg-[#b58f3b] text-[#1B3A5C] font-bold text-sm shadow-md transition-all duration-200 active:scale-95 cursor-pointer"
          >
            <Phone className="w-4 h-4" />
            <span>Contact Support</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default ErrorPage;
