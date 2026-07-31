import { C, display, body } from "../lib/constants";

export function ServiceCategoryPage({ title, services }: { title: string; services: string[] }) {
  return (
    <div
      style={{
        backgroundColor: C.altBg,
        color: C.textDark,
        minHeight: "calc(100vh - 68px)",
      }}
    >
      {/* Page Header */}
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
            {title}
          </h1>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-14 md:py-[90px]">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[22px]">
            {services.map((service) => (
              <div
                key={service}
                className="dfj-card"
                style={{
                  backgroundColor: C.white,
                  border: `1px solid ${C.border}`,
                  borderLeft: `4px solid ${C.primary}`,
                  borderRadius: 14,
                  padding: "24px",
                  transition: "all 300ms ease",
                  display: "flex",
                  alignItems: "center",
                  minHeight: "100px",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = C.secondary;
                  e.currentTarget.style.borderLeftColor = C.secondary;
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 14px 32px -16px rgba(201, 168, 76, 0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = C.border;
                  e.currentTarget.style.borderLeftColor = C.primary;
                  e.currentTarget.style.transform = "none";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <h3 style={{ fontSize: 16, fontWeight: 700, color: C.textDark, margin: 0 }}>
                  {service}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
