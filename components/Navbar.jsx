"use client";
import { useState, useEffect } from "react";

const links = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#certifications", label: "Certs" },
  { href: "#education", label: "Education" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: scrolled ? "rgba(11,15,26,0.92)" : "rgba(11,15,26,0.6)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border)",
        padding: "0 2rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 56,
        transition: "background 0.3s",
      }}
    >
      <span
        style={{
          fontFamily: "Fraunces, serif",
          fontSize: 22,
          fontStyle: "italic",
          fontWeight: 300,
          color: "var(--accent2)",
        }}
      >
        KW
      </span>
      <div style={{ display: "flex", gap: "1.5rem" }}>
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            style={{
              color: "var(--text2)",
              textDecoration: "none",
              fontSize: 13,
              letterSpacing: "0.4px",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.target.style.color = "var(--text)")}
            onMouseLeave={(e) => (e.target.style.color = "var(--text2)")}
          >
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
