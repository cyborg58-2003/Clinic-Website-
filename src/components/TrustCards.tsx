import { motion } from "framer-motion";
import { Shield, Users, Star } from "lucide-react";

const TrustCards = () => {
  const cards = [
    {
      icon: (
        <div className="relative flex items-center justify-center">
          <Shield className="w-8 h-8" strokeWidth={1.5} />
          <Star
            className="w-3.5 h-3.5 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            fill="currentColor"
            stroke="none"
          />
        </div>
      ),
      label: "OUR EXPERIENCE",
      stat: "13+",
      subtitle: "Years Experience",
      body: "We bring over a decade of trusted expertise, delivering safe and effective care built on years of dedicated practice.",
      type: "dark",
    },
    {
      icon: <Users className="w-8 h-8" strokeWidth={1.5} />,
      label: "OUR REACH",
      stat: "10K+",
      subtitle: "Patients Treated",
      body: "Thousands of patients have trusted us with their care, and we're proud to have helped so many achieve their desired results.",
      type: "light",
    },
    {
      icon: <Star className="w-8 h-8" strokeWidth={1.5} />,
      label: "TRUSTED BY CLIENTS",
      stat: "4.8/5",
      subtitle: "Google Rating",
      body: "Our commitment to excellence is reflected in the outstanding reviews and trust we've earned from our clients.",
      type: "dark",
    },
  ];

  return (
    <section className="hidden md:block relative z-20 max-w-[1200px] mx-auto pr-6 pl-10 md:pr-12 md:pl-16 lg:pr-24 lg:pl-32 xl:pr-32 xl:pl-44 mt-8 lg:-mt-[40px] mb-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        {cards.map((card, index) => {
          const isDark = card.type === "dark";
          const bgColor = isDark ? "#1B2A4A" : "#F5EBDD";
          const textColor = isDark ? "#FFFFFF" : "#1B2A4A";
          const goldColor = "#D4A857";
          const isMiddle = index === 1;
          const paddingY = isMiddle ? "pt-20 pb-10" : "pt-16 pb-6";

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 + (index * 0.15) }}
              className={`flex flex-col items-center text-center px-6 lg:px-8 ${paddingY} rounded-[24px] border border-[#D4A857]`}
              style={{ backgroundColor: bgColor, boxShadow: "0 20px 40px rgba(0,0,0,0.15)" }}
            >
              {/* Icon Row with Ornaments */}
              <div className="flex items-center justify-center gap-4 mb-4">
                {/* Left Ornament */}
                <div className="flex items-center" style={{ color: goldColor }}>
                  <svg width="24" height="8" viewBox="0 0 24 8" fill="none" stroke="currentColor">
                    <path d="M0 4h20m-3-3 3 3-3 3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M-8 4h4m-10 0h4" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
                  </svg>
                </div>

                {/* Circular Icon Badge */}
                <div
                  className="w-16 h-16 rounded-full border flex items-center justify-center flex-shrink-0"
                  style={{
                    backgroundColor: isDark ? "#FFFFFF" : "#FFFFFF",
                    borderColor: goldColor,
                    color: isDark ? "#D4A857" : "#D4A857",
                    borderWidth: "1.5px"
                  }}
                >
                  <div style={{ color: goldColor }}>{card.icon}</div>
                </div>

                {/* Right Ornament */}
                <div className="flex items-center" style={{ color: goldColor }}>
                  <svg width="24" height="8" viewBox="0 0 24 8" fill="none" stroke="currentColor">
                    <path d="M24 4H4m3-3-3 3 3 3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M32 4h-4m10 0h-4" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
                  </svg>
                </div>
              </div>

              {/* Label */}
              <span
                className="text-[13px] font-bold tracking-[0.15em] mb-2 uppercase"
                style={{ color: goldColor, fontFamily: "sans-serif" }}
              >
                {card.label}
              </span>

              {/* Big Stat */}
              <h2
                className="text-[52px] leading-none mb-1 font-serif"
                style={{
                  color: textColor,
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 700,
                }}
              >
                {card.stat}
              </h2>

              {/* Subtitle */}
              <h3
                className="text-xl mb-3 font-serif"
                style={{
                  color: goldColor,
                  fontFamily: "'Playfair Display', serif",
                }}
              >
                {card.subtitle}
              </h3>

              {/* Divider */}
              <div className="flex items-center justify-center gap-2 mb-4 w-full max-w-[120px]">
                <div className="h-px flex-1 bg-[#D4A857] opacity-60"></div>
                <div
                  className="w-1.5 h-1.5 rotate-45"
                  style={{ backgroundColor: goldColor }}
                ></div>
                <div className="h-px flex-1 bg-[#D4A857] opacity-60"></div>
              </div>

              {/* Body Text */}
              <p
                className="text-[15px] leading-relaxed font-sans max-w-[280px]"
                style={{ color: isDark ? "#FFFFFF" : "#1B2A4A" }}
              >
                {card.body}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default TrustCards;
