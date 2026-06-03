import SectionHeader from "./SectionHeader";
import { EDUCATION } from "../lib/data";

export default function Education() {
  return (
    <section style={{ padding: "3.5rem 0" }} id="education">
      <SectionHeader number="06" title="Education" />
      <div style={{ position: "relative", paddingLeft: 28 }}>
        {/* Vertical line */}
        <div
          style={{
            position: "absolute",
            left: 6,
            top: 8,
            bottom: 8,
            width: 1,
            background: "var(--border)",
          }}
        />
        {EDUCATION.map((e, i) => (
          <div key={e.degree} style={{ position: "relative", marginBottom: i < EDUCATION.length - 1 ? "1.75rem" : 0 }}>
            {/* Dot */}
            <div
              style={{
                position: "absolute",
                left: -22,
                top: 6,
                width: 11,
                height: 11,
                borderRadius: "50%",
                background: e.active ? "var(--accent)" : "var(--bg2)",
                border: "2px solid var(--accent)",
              }}
            />
            <div style={{ fontSize: 15, fontWeight: 500, color: "var(--text)" }}>{e.degree}</div>
            <div style={{ fontSize: 13, color: "var(--text2)", marginTop: 2 }}>{e.institution}</div>
            <div
              style={{
                fontSize: 11,
                fontFamily: "DM Mono, monospace",
                color: "var(--accent)",
                marginTop: 5,
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              {e.year}
              {e.detail && (
                <span
                  style={{
                    background: "var(--accent3)",
                    border: "1px solid rgba(79,142,247,0.3)",
                    padding: "2px 8px",
                    borderRadius: 4,
                    color: "var(--accent2)",
                  }}
                >
                  {e.detail}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
