import SectionHeader from "./SectionHeader";
import { EXPERIENCE } from "../lib/data";

export default function Experience() {
  return (
    <section style={{ padding: "3.5rem 0" }} id="experience">
      <SectionHeader number="01" title="Experience" />
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {EXPERIENCE.map((exp) => (
          <div
            key={exp.company}
            style={{
              background: "var(--bg2)",
              border: "1px solid var(--border)",
              borderRadius: 16,
              padding: "1.5rem",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                bottom: 0,
                width: 3,
                background: "linear-gradient(to bottom, var(--accent), transparent)",
              }}
            />
            <div
              style={{
                fontSize: 12,
                color: "var(--accent)",
                fontFamily: "DM Mono, monospace",
                letterSpacing: "0.5px",
                marginBottom: "0.3rem",
              }}
            >
              {exp.company}
            </div>
            <div
              style={{
                fontSize: 17,
                fontWeight: 500,
                color: "var(--text)",
                marginBottom: "0.2rem",
              }}
            >
              {exp.role}
            </div>
            <div
              style={{
                fontSize: 12,
                color: "var(--text3)",
                marginBottom: "1rem",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "var(--green)",
                  display: "inline-block",
                }}
              />
              {exp.period}
            </div>
            <ul style={{ listStyle: "none" }}>
              {exp.bullets.map((b, i) => (
                <li
                  key={i}
                  style={{
                    fontSize: 14,
                    color: "var(--text2)",
                    padding: "4px 0 4px 20px",
                    position: "relative",
                    lineHeight: 1.6,
                  }}
                >
                  <span
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 5,
                      color: "var(--accent)",
                      fontSize: 12,
                    }}
                  >
                    →
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
