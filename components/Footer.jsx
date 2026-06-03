import { PROFILE } from "../lib/data";

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        padding: "2rem 0",
        textAlign: "center",
        color: "var(--text3)",
        fontSize: 13,
        fontFamily: "DM Mono, monospace",
      }}
    >
      Built with 💙 by{" "}
      <span style={{ color: "var(--accent2)" }}>{PROFILE.name}</span> · Data Analyst ·{" "}
      {PROFILE.location}
    </footer>
  );
}
