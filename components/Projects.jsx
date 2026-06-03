"use client";
import { useState, useEffect } from "react";
import SectionHeader from "./SectionHeader";
import { PROFILE, FALLBACK_REPOS } from "../lib/data";
import { getRepoImage, prettifyRepoName, timeAgo } from "../lib/github";

const EMOJI_MAP = {
  fraud: "💰", customer: "📊", fake: "🤖", deepfake: "🤖",
  sales: "📈", sql: "🗄️", power: "📉", ml: "🧠",
  analysis: "🔍", segmentation: "🎯", detection: "🔍",
  prediction: "🔮", nlp: "💬", vision: "👁️",
};

function getEmoji(name) {
  const n = name.toLowerCase();
  const key = Object.keys(EMOJI_MAP).find((k) => n.includes(k));
  return key ? EMOJI_MAP[key] : "💡";
}

function ProjectCard({ repo, onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onClick={() => onClick(repo)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "var(--bg2)",
        border: `1px solid ${hovered ? "var(--border2)" : "var(--border)"}`,
        borderRadius: 16,
        padding: "1.25rem",
        cursor: "pointer",
        transform: hovered ? "translateY(-3px)" : "none",
        boxShadow: hovered
          ? "0 0 0 1px rgba(79,142,247,0.2), 0 8px 32px rgba(79,142,247,0.08)"
          : "none",
        transition: "all 0.2s ease",
      }}
    >
      {/* Image placeholder */}
      <div
        style={{
          width: "100%",
          height: 110,
          borderRadius: 10,
          background: "var(--bg3)",
          marginBottom: "1rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "2.5rem",
          border: "1px solid var(--border)",
        }}
      >
        {getEmoji(repo.name)}
      </div>
      <div style={{ fontSize: 14, fontWeight: 500, color: "var(--text)", marginBottom: "0.4rem" }}>
        {prettifyRepoName(repo.name)}
      </div>
      <div
        style={{
          fontSize: 12,
          color: "var(--text3)",
          lineHeight: 1.5,
          marginBottom: "0.8rem",
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
      >
        {repo.description || "No description provided."}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: "0.75rem" }}>
        {repo.language && (
          <span
            style={{
              fontSize: 11,
              fontFamily: "DM Mono, monospace",
              padding: "3px 8px",
              borderRadius: 4,
              color: "var(--accent)",
              border: "1px solid rgba(79,142,247,0.3)",
              background: "var(--accent3)",
            }}
          >
            {repo.language}
          </span>
        )}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          paddingTop: "0.75rem",
          borderTop: "1px solid var(--border)",
          fontSize: 11,
          color: "var(--text3)",
        }}
      >
        <span>⭐ {repo.stargazers_count}</span>
        <span>· {timeAgo(repo.updated_at)}</span>
        <a
          href={repo.html_url}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          style={{ marginLeft: "auto", color: "var(--accent2)", textDecoration: "none", fontSize: 11 }}
        >
          View →
        </a>
      </div>
    </div>
  );
}

function Modal({ repo, onClose }) {
  if (!repo) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.7)",
        zIndex: 200,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1rem",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "var(--bg2)",
          border: "1px solid var(--border2)",
          borderRadius: 20,
          padding: "2rem",
          maxWidth: 560,
          width: "100%",
          position: "relative",
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            background: "var(--bg4)",
            border: "1px solid var(--border)",
            borderRadius: 8,
            color: "var(--text2)",
            cursor: "pointer",
            padding: "4px 10px",
            fontSize: 13,
          }}
        >
          ✕
        </button>
        <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>{getEmoji(repo.name)}</div>
        <h3 style={{ fontSize: 20, fontWeight: 500, color: "var(--text)", marginBottom: "0.5rem" }}>
          {prettifyRepoName(repo.name)}
        </h3>
        <p style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.7, marginBottom: "1.5rem" }}>
          {repo.description || "No description provided."}
        </p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: "1.5rem" }}>
          {repo.language && (
            <span style={{ fontSize: 12, padding: "4px 10px", borderRadius: 4, color: "var(--accent)", border: "1px solid rgba(79,142,247,0.3)", background: "var(--accent3)", fontFamily: "DM Mono, monospace" }}>
              {repo.language}
            </span>
          )}
          <span style={{ fontSize: 12, padding: "4px 10px", borderRadius: 4, color: "var(--text3)", border: "1px solid var(--border)", background: "var(--bg3)" }}>
            ⭐ {repo.stargazers_count} stars
          </span>
          <span style={{ fontSize: 12, padding: "4px 10px", borderRadius: 4, color: "var(--text3)", border: "1px solid var(--border)", background: "var(--bg3)" }}>
            Updated {timeAgo(repo.updated_at)}
          </span>
        </div>
        <a
          href={repo.html_url}
          target="_blank"
          rel="noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "10px 20px",
            borderRadius: 10,
            fontSize: 13,
            fontWeight: 500,
            textDecoration: "none",
            background: "var(--accent)",
            color: "#fff",
          }}
        >
          Open on GitHub ↗
        </a>
      </div>
    </div>
  );
}

export default function Projects() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    async function loadRepos() {
      try {
        const cached = sessionStorage.getItem("gh_repos");
        if (cached) {
          setRepos(JSON.parse(cached));
          setLoading(false);
          return;
        }
        const res = await fetch(
          `https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=updated&per_page=9`
        );
        if (!res.ok) throw new Error("API error");
        const data = await res.json();
        const list = data.length ? data : FALLBACK_REPOS;
        sessionStorage.setItem("gh_repos", JSON.stringify(list));
        setRepos(list);
      } catch {
        setRepos(FALLBACK_REPOS);
      } finally {
        setLoading(false);
      }
    }
    loadRepos();
  }, []);

  return (
    <section style={{ padding: "3.5rem 0" }} id="projects">
      <SectionHeader number="02" title="Projects" />

      {loading ? (
        <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--text3)", fontFamily: "DM Mono, monospace", fontSize: 13 }}>
          <span style={{ animation: "pulse 1s infinite" }}>⬤</span> Loading GitHub repos…
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "1rem",
          }}
        >
          {repos.map((r) => (
            <ProjectCard key={r.id || r.name} repo={r} onClick={setSelected} />
          ))}
        </div>
      )}

      <Modal repo={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
