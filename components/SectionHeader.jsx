export default function SectionHeader({ number, title }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        marginBottom: "2rem",
      }}
    >
      <span
        style={{
          fontFamily: "DM Mono, monospace",
          fontSize: 11,
          color: "var(--accent)",
          letterSpacing: "1.5px",
          textTransform: "uppercase",
          background: "var(--accent3)",
          padding: "4px 10px",
          borderRadius: 4,
        }}
      >
        {number}
      </span>
      <h2
        style={{
          fontFamily: "Fraunces, serif",
          fontSize: "1.7rem",
          fontWeight: 300,
          fontStyle: "italic",
          color: "var(--text)",
        }}
      >
        {title}
      </h2>
    </div>
  );
}
