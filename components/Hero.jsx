"use client";
import { PROFILE, STATS } from "../lib/data";

export default function Hero() {
  return (
    <section
      style={{ padding: "5rem 0 4rem", textAlign: "center" }}
      id="hero"
    >
      {/* Badge */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          background: "var(--accent3)",
          border: "1px solid rgba(79,142,247,0.3)",
          borderRadius: 999,
          padding: "5px 14px",
          fontSize: 12,
          color: "var(--accent2)",
          letterSpacing: "0.5px",
          marginBottom: "1.5rem",
        }}
      >
        <span
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: "var(--green)",
            boxShadow: "0 0 6px var(--green)",
          }}
        />
        Available for Opportunities · Tamil Nadu, IN
      </div>

      {/* Name */}
      <h1
        style={{
          fontFamily: "Fraunces, serif",
          fontSize: "clamp(2.4rem, 5vw, 3.6rem)",
          fontWeight: 300,
          fontStyle: "italic",
          color: "var(--text)",
          lineHeight: 1.15,
          marginBottom: "0.6rem",
        }}
      >
        <span style={{ color: "var(--accent2)" }}>{PROFILE.name}</span>
      </h1>

      <p
        style={{
          fontFamily: "DM Mono, monospace",
          fontSize: 13,
          color: "var(--text3)",
          letterSpacing: "1.5px",
          textTransform: "uppercase",
          marginBottom: "1rem",
        }}
      >
        {PROFILE.role}
      </p>

      <p
        style={{
          fontSize: 16,
          color: "var(--text2)",
          maxWidth: 540,
          margin: "0 auto 2rem",
          lineHeight: 1.7,
        }}
      >
        {PROFILE.tagline}
      </p>

      {/* CTA Buttons */}
      <div
        style={{
          display: "flex",
          gap: 12,
          justifyContent: "center",
          flexWrap: "wrap",
          marginBottom: "3rem",
        }}
      >
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noreferrer"
          style={btnPrimary}
        >
          GitHub ↗
        </a>
        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noreferrer"
          style={btnOutline}
        >
          LinkedIn ↗
        </a>
        <a href={`mailto:${PROFILE.email}`} style={btnOutline}>
          Email
        </a>
      </div>

      {/* Stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 1,
          background: "var(--border)",
          border: "1px solid var(--border)",
          borderRadius: 16,
          overflow: "hidden",
        }}
      >
        {STATS.map((s) => (
          <div
            key={s.label}
            style={{
              background: "var(--bg2)",
              padding: "1.25rem",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: "Fraunces, serif",
                fontSize: "1.9rem",
                fontWeight: 300,
                color: "var(--accent2)",
              }}
            >
              {s.value}
              {s.suffix}
            </div>
            <div
              style={{
                fontSize: 11,
                color: "var(--text3)",
                letterSpacing: "0.5px",
                marginTop: 4,
                lineHeight: 1.3,
              }}
            >
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const btnPrimary = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  padding: "9px 20px",
  borderRadius: 10,
  fontSize: 13,
  fontFamily: "DM Sans, sans-serif",
  fontWeight: 500,
  textDecoration: "none",
  background: "var(--accent)",
  color: "#fff",
  transition: "0.2s",
};

const btnOutline = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  padding: "9px 20px",
  borderRadius: 10,
  fontSize: 13,
  fontFamily: "DM Sans, sans-serif",
  fontWeight: 500,
  textDecoration: "none",
  background: "transparent",
  border: "1px solid var(--border2)",
  color: "var(--text2)",
  transition: "0.2s",
};
