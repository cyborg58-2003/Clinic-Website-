import { useState, useEffect, useRef } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Phone, Menu, X, ChevronDown, ChevronRight, Star, ArrowRight } from "lucide-react";
import { departments, treatmentsData } from "../lib/treatments";

const C = {
  primary: "var(--color-navy)", // deep steel blue
  secondary: "var(--color-gold)", // warm gold
  accent: "#4A7FA5", // medium blue
  white: "#FFFFFF",
  bg: "var(--color-background)", // white/off-white
  textDark: "#1A2B3C", // dark navy charcoal
  textMuted: "var(--color-text-body)", // blue-grey muted
  border: "#D0DAE6", // cool blue-grey border
  wa: "#4CAF7D",
};

const display = { fontFamily: "'Outfit', sans-serif" };

export default function Navbar() {
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAccOpen, setMobileAccOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const openTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const routerState = useRouterState();
  const isTreatmentsActive = routerState.location.pathname.startsWith("/treatments");

  // Hover open with delay
  const handleMouseEnter = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    if (!megaOpen) {
      openTimeoutRef.current = setTimeout(() => {
        setMegaOpen(true);
      }, 150);
    }
  };

  // Hover close with grace buffer
  const handleMouseLeave = () => {
    if (openTimeoutRef.current) {
      clearTimeout(openTimeoutRef.current);
      openTimeoutRef.current = null;
    }
    closeTimeoutRef.current = setTimeout(() => {
      setMegaOpen(false);
    }, 200);
  };

  // Close mega menu on Escape or click outside
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        triggerRef.current?.focus();
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        megaOpen &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node) &&
        menuRef.current &&
        !menuRef.current.contains(e.target as Node)
      ) {
        setMegaOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [megaOpen]);

  // Scroll listener for sticky shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleMega = () => {
    setMegaOpen((prev) => !prev);
  };

  const handleTriggerKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === " " || e.key === "Enter") {
      e.preventDefault();
      setMegaOpen(true);
      setTimeout(() => {
        const firstLink = menuRef.current?.querySelector("a");
        if (firstLink) (firstLink as HTMLElement).focus();
      }, 50);
    }
  };

  const featuredTreatment = treatmentsData.find((t) => t.hasDedicatedPage) || treatmentsData[0];

  const navLinkStyle = {
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: "15px",
    fontWeight: 500,
    color: "var(--color-navy)",
    padding: "8px 0",
    position: "relative" as const,
    transition: "color 0.2s ease, border-color 0.2s ease",
  };

  const activeNavLinkProps = {
    style: {
      color: "var(--color-gold)",
      borderBottom: "2px solid #C9A84C",
      fontWeight: 600,
    },
  };

  return (
    <header
      role="banner"
      className="fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300"
      style={{
        backgroundColor: scrolled ? "rgba(255,255,255,0.92)" : C.bg,
        backdropFilter: scrolled ? "blur(12px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: `1px solid ${scrolled ? "rgba(208,218,230,0.6)" : C.border}`,
        boxShadow: scrolled ? "0 4px 24px rgba(10,24,40,0.10)" : "none",
        height: 84,
      }}
    >
      <nav aria-label="Primary" style={{ height: "100%" }}>
        <div
          className="max-w-[1200px] mx-auto px-4 md:px-6 flex items-center justify-between"
          style={{ height: "100%" }}
        >
          <Link
            to="/"
            className="flex items-center gap-2 md:gap-3"
            onClick={() => {
              setMobileMenuOpen(false);
              setMegaOpen(false);
            }}
          >
            <div className="w-9 h-9 md:w-11 md:h-11 rounded-full border-[1.5px] border-gold bg-[#0F2137] flex items-center justify-center overflow-hidden flex-shrink-0">
              <img
                src="/logo.png?v=2"
                alt="DFJ Clinics Monogram"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div className="flex flex-col justify-center">
              <span
                className="text-[15px] sm:text-base md:text-lg lg:text-xl font-bold tracking-tight md:tracking-normal whitespace-nowrap"
                style={{ ...display, color: "var(--color-navy)", lineHeight: 1.1 }}
              >
                Dr. Farha Javaid Clinics
              </span>
              <span
                className="text-[7.5px] min-[375px]:text-[8px] sm:text-[9.5px] md:text-[10px] lg:text-[10.5px] font-semibold tracking-[0.06em] min-[375px]:tracking-[0.08em] sm:tracking-[0.14em] md:tracking-[0.18em] uppercase text-gold whitespace-nowrap"
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  lineHeight: 1.1,
                  marginTop: "3px",
                }}
              >
                Aesthetic Gynaecology Wellbeing
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center" style={{ gap: 28 }}>
            <Link
              to="/"
              className="hover:text-gold"
              style={navLinkStyle}
              activeProps={activeNavLinkProps}
            >
              Home
            </Link>

            <Link
              to="/about"
              className="hover:text-gold"
              style={navLinkStyle}
              activeProps={activeNavLinkProps}
            >
              About
            </Link>

            {/* Treatments dropdown */}
            <div
              className="relative flex items-center gap-1"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <Link
                to="/treatments"
                className="text-[15px] font-medium hover:text-gold transition-colors focus:outline-none"
                style={{
                  color: isTreatmentsActive ? "var(--color-gold)" : "var(--color-navy)",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  borderBottom: isTreatmentsActive ? "2px solid #C9A84C" : "none",
                  paddingBottom: isTreatmentsActive ? "4px" : "0px",
                  fontWeight: isTreatmentsActive ? 600 : 500,
                }}
                onClick={() => setMegaOpen(false)}
              >
                Treatments
              </Link>
              <button
                ref={triggerRef}
                onClick={(e) => {
                  e.preventDefault();
                  toggleMega();
                }}
                onKeyDown={handleTriggerKeyDown}
                aria-expanded={megaOpen}
                aria-haspopup="true"
                className="p-1 rounded-full hover:bg-slate-100 transition-colors cursor-pointer focus:outline-none flex items-center justify-center"
                style={{
                  color: megaOpen || isTreatmentsActive ? "var(--color-gold)" : "var(--color-navy)",
                }}
                aria-label="Toggle treatments menu"
              >
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${megaOpen ? "rotate-180" : ""}`}
                />
              </button>

              {/* Mega Menu Dropdown */}
              {megaOpen && (
                <div
                  ref={menuRef}
                  className="absolute top-[48px] left-1/2 -translate-x-[48%] bg-white rounded-2xl shadow-2xl shadow-navy/10 border border-[#D0DAE6]/80 overflow-hidden z-[100] transition-all duration-200"
                  style={{ width: 1128 }}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  {/* Top accent line */}
                  <div className="h-[3px] w-full" style={{ background: "linear-gradient(90deg, #C9A84C 0%, #E8C96A 50%, #C9A84C 100%)" }} />

                  <div className="p-6 grid grid-cols-6 gap-0">
                    {/* 5 Department Columns */}
                    {departments.map((dept, index) => {
                      const deptTreatments = treatmentsData.filter((t) => t.department === dept.id);
                      const isLast = index === departments.length - 1;
                      return (
                        <div
                          key={dept.id}
                          className={`flex flex-col gap-2.5 px-4 ${!isLast ? "border-r border-slate-100" : ""}`}
                        >
                          {/* Department header */}
                          <Link
                            to="/treatments/$department"
                            params={{ department: dept.id }}
                            onClick={() => setMegaOpen(false)}
                            className="group flex items-start gap-2 pb-2.5 h-[42px] border-b border-slate-100 hover:border-gold/50 transition-colors"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-gold transition-transform duration-200 group-hover:scale-125 flex-shrink-0 mt-1" />
                            <span
                              className="text-[11px] font-bold uppercase tracking-wider text-navy group-hover:text-gold transition-colors leading-tight"
                              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                            >
                              {dept.label}
                            </span>
                          </Link>

                          {/* Treatment links */}
                          <ul className="flex flex-col gap-0.5">
                            {deptTreatments.slice(0, 5).map((t) => (
                              <li key={t.slug}>
                                <Link
                                  to="/treatments/$department/$slug"
                                  params={{ department: t.department, slug: t.slug }}
                                  onClick={() => setMegaOpen(false)}
                                  className="group/item flex items-center justify-between py-1.5 px-2 rounded-md text-[12.5px] text-slate-600 hover:text-navy hover:bg-slate-50 transition-all duration-150"
                                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                                >
                                  <span className="line-clamp-1 group-hover/item:font-medium transition-all">
                                    {t.name}
                                  </span>
                                  <ChevronRight
                                    size={12}
                                    className="opacity-0 group-hover/item:opacity-100 text-gold transition-opacity duration-150 flex-shrink-0 ml-1"
                                  />
                                </Link>
                              </li>
                            ))}
                          </ul>

                          {/* View All button */}
                          {deptTreatments.length > 5 && (
                            <Link
                              to="/treatments/$department"
                              params={{ department: dept.id }}
                              onClick={() => setMegaOpen(false)}
                              className="mt-1 px-2 text-[11.5px] font-bold text-gold hover:text-navy transition-colors inline-flex items-center gap-1"
                            >
                              View All ({deptTreatments.length}) →
                            </Link>
                          )}
                        </div>
                      );
                    })}

                    {/* Featured Column (5th Column) */}
                    <div className="ml-3 flex flex-col justify-between rounded-xl p-4 border border-[#E8E1D3] bg-gradient-to-b from-[#FAF8F4] to-[#F5F0E5] shadow-xs">
                      <div>
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gold/15 border border-gold/30 text-gold text-[9.5px] font-bold uppercase tracking-wider mb-2">
                          <Star size={9} fill="var(--color-gold)" stroke="var(--color-gold)" />
                          Featured
                        </div>

                        {/* Featured Image Thumbnail */}
                        <div className="w-full h-24 rounded-lg overflow-hidden my-2 relative border border-slate-200/80 shadow-xs">
                          <img
                            src="/treatment-hifu-face-lift.webp"
                            alt={featuredTreatment.name}
                            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                          />
                        </div>

                        <h4
                          className="text-[13.5px] font-bold text-navy leading-tight mt-2"
                          style={{ fontFamily: "'Outfit', sans-serif" }}
                        >
                          {featuredTreatment.name}
                        </h4>
                        <p className="text-[11px] text-slate-500 leading-normal line-clamp-2 mt-1">
                          {featuredTreatment.shortDescription}
                        </p>
                      </div>

                      <Link
                        to="/treatments/$department/$slug"
                        params={{
                          department: featuredTreatment.department,
                          slug: featuredTreatment.slug,
                        }}
                        onClick={() => setMegaOpen(false)}
                        className="mt-3 inline-flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-lg text-[11.5px] font-bold bg-navy text-white hover:bg-gold hover:text-navy transition-all duration-200 shadow-xs"
                      >
                        Explore Treatment →
                      </Link>
                    </div>
                  </div>

                  {/* Bottom Bar */}
                  <div className="bg-slate-50/90 border-t border-slate-100 px-6 py-2.5 flex items-center justify-between">
                    <span
                      className="text-[11px] text-slate-500 font-medium"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      {treatmentsData.length}+ specialised treatments available across 4 departments
                    </span>
                    <Link
                      to="/treatments"
                      onClick={() => setMegaOpen(false)}
                      className="text-[11.5px] font-bold text-navy hover:text-gold transition-colors inline-flex items-center gap-1"
                    >
                      Explore Treatments Hub →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/blog"
              className="hover:text-gold"
              style={navLinkStyle}
              activeProps={activeNavLinkProps}
            >
              Blog
            </Link>

            <Link
              to="/testimonials"
              className="hover:text-gold"
              style={navLinkStyle}
              activeProps={activeNavLinkProps}
            >
              Testimonials
            </Link>

            <Link
              to="/contact"
              className="hover:text-gold"
              style={navLinkStyle}
              activeProps={activeNavLinkProps}
            >
              Contact
            </Link>
          </div>

          {/* Desktop Right CTAs */}
          <div className="hidden md:flex items-center gap-5">
            <a
              href="tel:+923415555223"
              className="flex items-center gap-2 transition-colors duration-200 text-sm font-semibold hover:text-gold"
              style={{ color: "var(--color-navy)" }}
            >
              <Phone size={16} />
              0341-5555223
            </a>
          </div>

          {/* Mobile Right Action Area (hamburger + visible CTA) */}
          <div className="flex md:hidden items-center gap-3">
            <button
              className="flex flex-col justify-center items-center w-10 h-10 border-none bg-transparent cursor-pointer p-0 gap-1.5 focus:outline-none relative select-none z-[100]"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <span
                className={`w-6 h-0.5 bg-navy rounded transition-all duration-300 transform origin-center ${mobileMenuOpen ? "rotate-45 translate-y-2" : ""}`}
              />
              <span
                className={`w-6 h-0.5 bg-navy rounded transition-all duration-300 ${mobileMenuOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`w-6 h-0.5 bg-navy rounded transition-all duration-300 transform origin-center ${mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`}
              />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <div
          className={`md:hidden w-full bg-surface border-t border-slate-200 py-2 max-h-[85vh] overflow-y-auto shadow-lg absolute left-0 right-0 top-[84px] z-[99] transition-all duration-300 ease-out origin-top ${
            mobileMenuOpen
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 -translate-y-4 pointer-events-none"
          }`}
        >
          <div className="flex flex-col">
            {[
              {
                type: "link",
                to: "/",
                label: "Home",
                activeProps: { style: { color: "var(--color-gold)", backgroundColor: "#F8FAFC" } },
              },
              {
                type: "link",
                to: "/about",
                label: "About",
                activeProps: { style: { color: "var(--color-gold)", backgroundColor: "#F8FAFC" } },
              },
              {
                type: "accordion",
              },
              {
                type: "link",
                to: "/blog",
                label: "Blog",
                activeProps: { style: { color: "var(--color-gold)", backgroundColor: "#F8FAFC" } },
              },
              {
                type: "link",
                to: "/testimonials",
                label: "Testimonials",
                activeProps: { style: { color: "var(--color-gold)", backgroundColor: "#F8FAFC" } },
              },
              {
                type: "link",
                to: "/contact",
                label: "Contact",
                activeProps: { style: { color: "var(--color-gold)", backgroundColor: "#F8FAFC" } },
              },
              {
                type: "cta",
              },
            ].map((item, index) => {
              if (item.type === "link" && item.to && item.label) {
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center px-6 py-3.5 text-[15px] font-semibold border-b border-slate-100 transition-all duration-300 ${
                      mobileMenuOpen ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
                    }`}
                    style={{
                      color: "var(--color-navy)",
                      transitionDelay: `${index * 40}ms`,
                    }}
                    activeProps={item.activeProps}
                  >
                    {item.label}
                  </Link>
                );
              }

              if (item.type === "accordion") {
                return (
                  <div
                    key="accordion"
                    className={`border-b border-slate-100 transition-all duration-300 ${
                      mobileMenuOpen ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
                    }`}
                    style={{ transitionDelay: `${index * 40}ms` }}
                  >
                    <div className="flex items-center justify-between w-full pr-4">
                      <Link
                        to="/treatments"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex-grow px-6 py-3.5 text-[15px] font-semibold text-left"
                        style={{
                          color: isTreatmentsActive ? "var(--color-gold)" : "var(--color-navy)",
                        }}
                      >
                        Treatments
                      </Link>
                      <button
                        onClick={() => setMobileAccOpen(!mobileAccOpen)}
                        className="p-3 focus:outline-none flex items-center justify-center"
                        style={{
                          color: isTreatmentsActive ? "var(--color-gold)" : "var(--color-navy)",
                        }}
                        aria-label="Toggle categories list"
                      >
                        <ChevronDown
                          size={18}
                          className={`transition-transform duration-200 ${mobileAccOpen ? "rotate-180" : ""}`}
                        />
                      </button>
                    </div>

                    {mobileAccOpen && (
                      <div className="bg-slate-50 py-3 px-6 flex flex-col gap-3 border-y border-slate-100">
                        {departments.map((dept) => (
                          <Link
                            key={dept.id}
                            to="/treatments/$department"
                            params={{ department: dept.id }}
                            onClick={() => setMobileMenuOpen(false)}
                            className="text-[14px] font-medium py-1.5 text-slate-700 hover:text-gold transition-colors flex items-center justify-between group"
                          >
                            <span>{dept.label}</span>
                            <span className="text-xs text-slate-400 font-normal flex items-center gap-1">
                              Explore <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                            </span>
                          </Link>
                        ))}
                        <Link
                          to="/treatments"
                          onClick={() => setMobileMenuOpen(false)}
                          className="text-sm font-bold text-center py-2.5 bg-navy text-white rounded-lg mt-2 flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
                        >
                          <span>View Treatments Hub</span>
                          <ArrowRight size={15} />
                        </Link>
                      </div>
                    )}
                  </div>
                );
              }

              if (item.type === "cta") {
                return (
                  <div
                    key="cta"
                    className={`p-5 flex flex-col gap-3 transition-all duration-300 ${
                      mobileMenuOpen ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
                    }`}
                    style={{ transitionDelay: `${index * 40}ms` }}
                  >
                    <a
                      href="tel:+923415555223"
                      className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-bold border border-slate-200 text-navy bg-slate-50"
                    >
                      <Phone size={16} />
                      0341-5555223
                    </a>
                  </div>
                );
              }

              return null;
            })}
          </div>
        </div>
      </nav>
    </header>
  );
}
