import SectionHeader from "./SectionHeader";
import { CERTIFICATIONS } from "../lib/data";

export default function Certifications() {
  return (
    <section style={{ padding: "3.5rem 0" }} id="certifications">
      <SectionHeader number="04" title="Certifications" />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "1rem",
        }}
      >
        {CERTIFICATIONS.map((c) => (
          <div
            key={c.title}
            style={{
              background: "var(--bg2)",
              border: "1px solid var(--border)",
              borderRadius: 16,
              padding: "1.25rem",
              display: "flex",
              gap: 12,
              alignItems: "flex-start",
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                minWidth: 44,
                borderRadius: 10,
                background: "var(--accent3)",
                border: "1px solid rgba(79,142,247,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 20,
              }}
            >
              {c.icon}
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 500, color: "var(--text)", lineHeight: 1.3 }}>
                {c.title}
              </div>
              <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 3 }}>{c.org}</div>
              <div
                style={{
                  fontSize: 11,
                  fontFamily: "DM Mono, monospace",
                  color: "var(--accent)",
                  marginTop: 6,
                }}
              >
                {c.year}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
