import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, Calendar, ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import { blogPosts } from "../../data/blogPosts";

// Helper to look up blog posts safely
function findPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}

export const Route = createFileRoute("/blog/$slug")({
  head: ({ params }) => {
    const p = findPost(params.slug);
    const title = p ? `${p.title} — DFJ Clinics Blog` : "Blog Article — DFJ Clinics";
    const desc = p ? p.excerpt : "Read professional insights and medical reviews from DFJ Clinics.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:image", content: p?.coverImage },
      ],
      links: [{ rel: "canonical", href: `/blog/${params.slug}` }],
    };
  },
  component: BlogPostComponent,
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
  wa: "#4CAF7D",
};

const display = { fontFamily: "'Outfit', sans-serif" };
const body = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

function BlogPostComponent() {
  const { slug } = Route.useParams();
  const post = findPost(slug);

  if (!post) {
    return (
      <div className="py-24 text-center">
        <h1 className="text-2xl font-bold text-slate-800">Article Not Found</h1>
        <p className="mt-4 text-text-body text-sm">
          The requested blog post could not be found. Please check our latest posts.
        </p>
        <Link
          to="/blog"
          className="text-sm text-primary font-bold hover:underline mt-4 inline-block"
        >
          &larr; Back to Blog
        </Link>
      </div>
    );
  }

  // Get related posts (exclude current, matching same category)
  const relatedPosts = blogPosts
    .filter((p) => p.category === post.category && p.slug !== post.slug)
    .slice(0, 3);

  return (
    <div style={{ backgroundColor: C.bg, color: C.textDark, minHeight: "75vh" }} className="pb-20">
      {/* HERO SECTION */}
      <section className="py-12 md:py-16 text-white" style={{ backgroundColor: C.primary }}>
        <div className="max-w-[900px] mx-auto px-5">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold transition-colors hover:text-gold mb-6"
            style={{ color: "rgba(255,255,255,0.7)" }}
          >
            <ArrowLeft size={14} />
            Back to Blog Index
          </Link>

          <span
            className="inline-block rounded px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider mb-4"
            style={{
              backgroundColor: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.15)",
              color: C.secondary,
            }}
          >
            {post.categoryLabel}
          </span>

          <h1
            className="text-3xl md:text-5.5xl font-bold tracking-tight leading-tight"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            {post.title}
          </h1>

          <div
            className="mt-6 flex items-center gap-4 text-xs"
            style={{ color: "rgba(255,255,255,0.7)" }}
          >
            <div className="flex items-center gap-1.5">
              <Calendar size={13} />
              {post.publishedDate}
            </div>
            <div
              style={{
                width: 4,
                height: 4,
                borderRadius: "50%",
                backgroundColor: "rgba(255,255,255,0.3)",
              }}
            />
            <div className="flex items-center gap-1.5">
              <Clock size={13} />
              {post.readingTime}
            </div>
            <div
              style={{
                width: 4,
                height: 4,
                borderRadius: "50%",
                backgroundColor: "rgba(255,255,255,0.3)",
              }}
            />
            <div>By {post.author}</div>
          </div>
        </div>
      </section>

      {/* ARTICLE CONTENT & LAYOUT */}
      <section className="py-16">
        <div className="max-w-[900px] mx-auto px-5">
          <div className="card-standard md:p-12">
            {/* Main Cover Image */}
            <div className="w-full h-64 md:h-[400px] rounded-lg overflow-hidden mb-10 shadow-inner">
              <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
            </div>

            {/* Dynamic content rendering */}
            <article className="prose max-w-none text-slate-700 flex flex-col gap-6">
              {post.content.map((block, idx) => {
                if (block.type === "heading") {
                  return (
                    <h2
                      key={idx}
                      className="text-xl md:text-2xl font-bold text-slate-800 mt-6 border-b border-slate-100 pb-2"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      {block.text}
                    </h2>
                  );
                } else if (block.type === "list") {
                  return (
                    <ul
                      key={idx}
                      className="list-disc pl-6 flex flex-col gap-2.5 text-sm leading-relaxed text-slate-600"
                    >
                      {block.items?.map((item, itemIdx) => (
                        <li key={itemIdx}>{item}</li>
                      ))}
                    </ul>
                  );
                } else {
                  return (
                    <p key={idx} className="text-sm leading-relaxed text-slate-600">
                      {block.text}
                    </p>
                  );
                }
              })}
            </article>

            {/* Author Bio Box */}
            <div className="mt-14 pt-8 border-t border-slate-200 flex flex-col sm:flex-row gap-5 items-center sm:items-start bg-slate-50 rounded-lg p-6">
              <div className="w-16 h-16 rounded-full overflow-hidden border border-slate-300 flex-shrink-0">
                <img
                  src="/dr.webp"
                  alt="Dr. Farha Javaid profile"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="text-center sm:text-left">
                <span className="text-[10px] font-bold text-secondary uppercase tracking-widest block">
                  Written By
                </span>
                <h4 className="text-sm font-bold text-slate-800 mt-0.5">{post.author}</h4>
                <p className="text-xs text-text-body mt-1 leading-relaxed">
                  Founder &amp; Chief Physician of DFJ Clinics. Dr. Farha Javaid is a double
                  board-certified gynecologist and aesthetic physician training doctors globally in
                  cosmetic gynecology.
                </p>
                <Link
                  to="/about"
                  className="text-xs font-bold text-primary hover:underline mt-2 inline-block"
                >
                  View full doctor profile &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RELATED ARTICLES */}
      {relatedPosts.length > 0 && (
        <section className="py-12 border-t border-slate-200 bg-surface">
          <div className="max-w-[900px] mx-auto px-5">
            <h3
              className="text-xl font-bold text-slate-800 mb-8"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Related Articles
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedPosts.map((r) => (
                <Link
                  key={r.slug}
                  to="/blog/$slug"
                  params={{ slug: r.slug }}
                  className="bg-slate-50 border border-slate-200 rounded-lg p-5 hover:border-gold hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <span className="text-[9px] font-bold text-secondary uppercase tracking-wider">
                      {r.categoryLabel}
                    </span>
                    <h4 className="text-sm font-bold text-slate-800 mt-1.5 group-hover:text-primary transition-colors">
                      {r.title}
                    </h4>
                    <p className="text-xs text-text-body mt-1.5 line-clamp-2 leading-relaxed">
                      {r.excerpt}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-primary">
                    <span>Read post</span>
                    <ArrowRight
                      size={14}
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CLOSING BANNER */}
      <section className="py-16 text-center max-w-[700px] mx-auto px-5">
        <div className="border-t border-slate-200 pt-12">
          <h3
            className="text-xl font-bold text-slate-800"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Prioritize Your Well-being Today
          </h3>
          <p className="text-xs text-text-body mt-2 leading-relaxed">
            Have questions about the symptoms or treatments described in this article? Book a
            confidential, one-on-one consultation with Dr. Farha Javaid.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
            <Link
              to="/book-appointment"
              className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold text-white transition-transform hover:scale-[1.02]"
              style={{ backgroundColor: C.primary }}
            >
              Book Appointment
            </Link>
            <a
              href="https://wa.me/923415555223"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
              style={{ backgroundColor: C.wa }}
            >
              <MessageCircle size={16} />
              Inquire on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
