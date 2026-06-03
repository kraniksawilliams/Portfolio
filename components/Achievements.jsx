import SectionHeader from "./SectionHeader";
import { ACHIEVEMENTS } from "../lib/data";

export default function Achievements() {
  return (
    <section style={{ padding: "3.5rem 0" }} id="achievements">
      <SectionHeader number="05" title="Achievements" />
      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {ACHIEVEMENTS.map((a) => (
          <div
            key={a.title}
            style={{
              display: "flex",
              gap: 14,
              alignItems: "flex-start",
              background: "var(--bg2)",
              border: "1px solid var(--border)",
              borderRadius: 10,
              padding: "1rem 1.25rem",
            }}
          >
            <div style={{ fontSize: "1.3rem", lineHeight: 1 }}>{a.icon}</div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 500, color: "var(--text)" }}>{a.title}</div>
              <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 2 }}>{a.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
