"use client";
import SectionHeader from "./SectionHeader";
import { SKILLS } from "../lib/data";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
} from "recharts";

function SkillGroup({ group }) {
  const data = group.items.map((i) => ({ name: i.name.split(" ")[0], pct: i.pct, full: i.name }));
  return (
    <div
      style={{
        background: "var(--bg2)",
        border: "1px solid var(--border)",
        borderRadius: 16,
        padding: "1.25rem",
      }}
    >
      <div
        style={{
          fontSize: 11,
          fontFamily: "DM Mono, monospace",
          color: "var(--accent)",
          letterSpacing: "0.5px",
          textTransform: "uppercase",
          marginBottom: "1rem",
        }}
      >
        {group.category}
      </div>
      <ResponsiveContainer width="100%" height={130}>
        <BarChart data={data} layout="vertical" margin={{ left: 0, right: 16 }}>
          <XAxis type="number" domain={[0, 100]} hide />
          <YAxis
            type="category"
            dataKey="name"
            width={72}
            tick={{ fill: "var(--text3)", fontSize: 12, fontFamily: "DM Mono, monospace" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            formatter={(v, n, { payload }) => [`${v}%`, payload.full]}
            contentStyle={{
              background: "var(--bg4)",
              border: "1px solid var(--border2)",
              borderRadius: 8,
              color: "var(--text)",
              fontSize: 12,
              fontFamily: "DM Mono, monospace",
            }}
            cursor={{ fill: "rgba(79,142,247,0.05)" }}
          />
          <Bar dataKey="pct" radius={[0, 4, 4, 0]} barSize={10}>
            {data.map((_, i) => (
              <Cell key={i} fill={`rgba(79,142,247,${0.5 + i * 0.15})`} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default function Skills() {
  return (
    <section style={{ padding: "3.5rem 0" }} id="skills">
      <SectionHeader number="03" title="Skills" />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "1rem",
        }}
      >
        {SKILLS.map((g) => (
          <SkillGroup key={g.category} group={g} />
        ))}
      </div>
    </section>
  );
}
