"use client";
import { useState } from "react";
import { SectionWrapper } from "./SectionWrapper";

const skillGroups = [
  {
    title: "Languages",
    tags: ["Python", "JavaScript", "TypeScript", "Java", "SQL", "Embedded C"],
  },
  {
    title: "Frameworks & Tools",
    tags: ["FastAPI", "React", "Node.js", "Hono.js", "Streamlit", "Docker"],
  },
  {
    title: "AI / ML",
    tags: ["LLMs", "RAG", "NLP", "Prompt Engineering", "Deep Learning", "PyTorch", "scikit-learn"],
  },
  {
    title: "Systems & Databases",
    tags: ["PostgreSQL", "MongoDB", "Redis", "REST APIs", "WebSockets", "SSE", "Async Python", "Celery"],
  },
  {
    title: "Other Tools",
    tags: ["FFmpeg", "librosa", "OpenCV", "Git", "Power BI", "Arduino IDE", "SQLAlchemy ORM"],
  },
];

function Tag({ label }: { label: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding:"5px 13px", borderRadius:7, fontSize:"0.78rem",
        border:`1px solid ${hovered ? "rgba(var(--accent-rgb),0.35)" : "var(--border)"}`,
        background: hovered ? "rgba(var(--accent-rgb),0.1)" : "rgba(var(--accent-rgb),0.03)",
        color: hovered ? "var(--accent)" : "var(--text)",
        transition:"all 0.2s", cursor:"default",
      }}
    >{label}</span>
  );
}

function SkillCard({ title, tags }: { title: string; tags: string[] }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background:"var(--card-bg)", border:`1px solid ${hovered ? "rgba(var(--accent-rgb),0.3)" : "var(--border)"}`,
        borderRadius:14, padding:24, transition:"all 0.3s",
        transform: hovered ? "translateY(-4px)" : "none",
        boxShadow: hovered ? "var(--glow)" : "var(--shadow)",
        position:"relative", overflow:"hidden",
      }}
    >
      <div style={{
        position:"absolute", top:0, left:0, right:0, height:2,
        background:"linear-gradient(90deg,var(--accent),var(--accent2))",
        opacity: hovered ? 1 : 0, transition:"opacity 0.3s",
      }}/>
      <div style={{
        fontFamily:"'Space Mono',monospace", fontSize:"0.62rem",
        color:"var(--accent)", letterSpacing:"2px", textTransform:"uppercase",
        marginBottom:14,
      }}>{title}</div>
      <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
        {tags.map(t => <Tag key={t} label={t} />)}
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <SectionWrapper id="skills">
      <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"0.62rem", letterSpacing:"3px", color:"var(--accent)", textTransform:"uppercase", marginBottom:12, display:"flex", alignItems:"center", gap:10 }}>
        What I Use
        <span style={{ flex:1, height:1, background:"linear-gradient(90deg,var(--accent),transparent)", opacity:0.3 }}/>
      </div>
      <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:"clamp(2rem,3.5vw,2.8rem)", fontWeight:800, lineHeight:1.1, marginBottom:40, letterSpacing:"-1px", color:"var(--text)" }}>
        Skills &amp; <em style={{ color:"var(--accent)", fontStyle:"normal" }}>Stack</em>
      </h2>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:20 }} className="skills-grid">
        {skillGroups.map(g => <SkillCard key={g.title} {...g} />)}
      </div>
      <style>{`@media(max-width:768px){.skills-grid{grid-template-columns:1fr!important}}`}</style>
    </SectionWrapper>
  );
}
