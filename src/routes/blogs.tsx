import { createFileRoute } from "@tanstack/react-router";
import { C, display, body } from "../lib/constants";

export const Route = createFileRoute("/blogs")({
  component: BlogsPage,
});

function BlogsPage() {
  return (
    <div style={{ backgroundColor: C.bg, color: C.textDark, minHeight: "calc(100vh - 68px)" }}>
      <section style={{ backgroundColor: C.primary }} className="py-16 md:py-24 text-center">
        <div className="max-w-[1200px] mx-auto px-5">
          <h1
            style={{
              fontFamily: "'Outfit', sans-serif",
              color: C.white,
              fontSize: "2.5rem",
              fontWeight: 700,
            }}
          >
            Blogs
          </h1>
          <p className="mt-4" style={{ fontSize: 16, color: "rgba(255, 255, 255, 0.85)" }}>
            Articles coming soon.
          </p>
        </div>
      </section>
    </div>
  );
}
