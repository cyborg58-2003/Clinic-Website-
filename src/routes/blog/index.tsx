import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Clock, Calendar, ArrowRight } from "lucide-react";
import { blogPosts } from "../../data/blogPosts";

const SITE_TITLE = "Health & Beauty Blog — DFJ Clinics | Dr. Farha Javaid";
const SITE_DESC =
  "Explore expert health articles, skin care tips, pregnancy guidance, and intimate wellness news from Dr. Farha Javaid.";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESC },
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESC },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogIndexComponent,
});

const C = {
  primary: "var(--color-navy)", // deep steel blue
  secondary: "var(--color-gold)", // warm gold
  textDark: "#1A2B3C", // dark navy charcoal
  textMuted: "var(--color-text-body)", // blue-grey muted
  bg: "var(--color-background)", // very light blue-grey
  white: "#FFFFFF",
  goldTint: "#FDF6E3", // very light gold
  goldDark: "#8B6914", // dark gold
  border: "#D0DAE6", // cool blue-grey border
};

const display = { fontFamily: "'Outfit', sans-serif" };
const body = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

const CATEGORIES = [
  { id: "all", label: "All Articles" },
  { id: "aesthetics", label: "Aesthetics" },
  { id: "gynecology", label: "Gynecology" },
  { id: "obstetrics", label: "Obstetrics" },
  { id: "aesthetic-gynecology", label: "Aesthetic Gynecology" },
];

function BlogIndexComponent() {
  const [selectedCat, setSelectedCat] = useState("all");

  const filteredPosts =
    selectedCat === "all" ? blogPosts : blogPosts.filter((p) => p.category === selectedCat);

  return (
    <div style={{ backgroundColor: C.bg, color: C.textDark, minHeight: "70vh" }} className="pb-20">
      {/* HERO HEADER */}
      <section
        className="py-16 md:py-20 text-center"
        style={{ backgroundColor: C.primary, color: C.white }}
      >
        <div className="max-w-[800px] mx-auto px-5">
          <span
            className="inline-block rounded-full px-3 py-1 text-xs font-bold tracking-wider mb-4"
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.08)",
              border: "1px solid rgba(255,255,255,0.15)",
              color: C.secondary,
            }}
          >
            CLINICAL KNOWLEDGE
          </span>
          <h1
            className="text-4xl md:text-5xl font-bold tracking-tight"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            DFJ Health &amp; Wellness Blog
          </h1>
          <p className="mt-4 text-base md:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
            Medical perspectives, expert beauty guidelines, and women's health insights written
            directly by Dr. Farha Javaid.
          </p>
        </div>
      </section>

      {/* FILTER TABS */}
      <section className="py-8 bg-surface border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-5 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCat === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCat(cat.id)}
                className="px-5 py-2.5 rounded-full text-xs font-semibold transition-all duration-200"
                style={{
                  backgroundColor: isActive ? C.primary : "transparent",
                  color: isActive ? C.white : C.textMuted,
                  border: `1px solid ${isActive ? C.primary : C.border}`,
                }}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* POSTS GRID */}
      <section className="py-16">
        <div className="max-w-[1200px] mx-auto px-5">
          {filteredPosts.length === 0 ? (
            <div className="text-center py-12 bg-surface rounded-3xl border border-slate-200">
              <p className="text-text-body text-sm">No articles found in this category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <Link
                  key={post.slug}
                  to="/blog/$slug"
                  params={{ slug: post.slug }}
                  className="card-standard flex flex-col justify-between group p-0 overflow-hidden"
                >
                  <div>
                    {/* Cover Image */}
                    <div className="relative h-48 overflow-hidden bg-slate-100">
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      <span
                        className="absolute bottom-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded text-white"
                        style={{ backgroundColor: C.primary }}
                      >
                        {post.categoryLabel}
                      </span>
                    </div>

                    {/* Metadata Row */}
                    <div className="px-6 pt-5 flex items-center gap-4 text-[11px] text-slate-400">
                      <span className="flex items-center gap-1">
                        <Calendar size={12} />
                        {post.publishedDate}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} />
                        {post.readingTime}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="px-6 py-4">
                      <h2
                        className="text-lg font-bold text-slate-800 leading-tight group-hover:text-primary transition-colors"
                        style={{ fontFamily: "'Outfit', sans-serif" }}
                      >
                        {post.title}
                      </h2>
                      <p className="text-xs text-text-body mt-2.5 line-clamp-3 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  {/* Footer link */}
                  <div className="px-6 pb-6 pt-2 flex items-center justify-between text-xs font-bold text-primary group-hover:text-secondary transition-colors border-t border-slate-50 mt-4">
                    <span>Read Article</span>
                    <ArrowRight
                      size={14}
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* QUICK CLINIC CTA */}
      <section className="py-12 border-t border-slate-200 text-center bg-surface">
        <div className="max-w-[700px] mx-auto px-5">
          <h3
            className="text-lg font-bold text-slate-800"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Want to speak with Dr. Farha Javaid?
          </h3>
          <p className="text-xs text-text-body mt-2 leading-relaxed">
            Our medical staff is available for in-clinic evaluations in Wah Cantt, or private video
            consultations worldwide.
          </p>
          <div className="mt-5">
            <Link
              to="/book-appointment"
              className="inline-flex items-center gap-2 rounded-full px-8 py-3 text-xs font-bold text-slate-900 transition-transform hover:scale-[1.02]"
              style={{ backgroundColor: C.secondary }}
            >
              Book an Appointment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
