"use client";
import { useState, useRef } from "react";
import { SectionWrapper } from "./SectionWrapper";

const projects = [
  {
    num:"01",
    featured: true,
    name: "AutoClueDJ",
    sub: "Intelligent DJ Cue Detection Platform",
    desc: "An 8-stage AI pipeline (FFmpeg → librosa → Demucs → OpenCV → RandomForest → LLM) for automated cue detection. Generates beat-synced cue markers with Rekordbox XML export. Scalable FastAPI + Celery + Redis backend with React frontend featuring waveform visualization and cue editing.",
    tech: ["FastAPI","Celery","Redis","PostgreSQL","React","FFmpeg","librosa","Demucs","OpenCV","RandomForest","LLMs"],
  },
  {
    num:"02",
    name: "Conversia AI",
    sub: "Multi-Agent Career Simulator",
    desc: "Multi-agent voice AI system for group discussion simulation. Integrated RAG-based reasoning with Tavily API. Built resume-based interview simulation with anti-cheat coding environment.",
    tech: ["Multi-Agent","RAG","Tavily API","Voice AI","Python"],
  },
  {
    num:"03",
    name: "Seleria",
    sub: "AI-Powered Senthamil Translator",
    desc: "Built Tamil translator with loanword removal using LLMs. Implemented speaker diarization for multi-speaker processing — preserving the purity of classical Tamil.",
    tech: ["LLMs","Speaker Diarization","NLP","Python"],
  },
  {
    num:"04",
    name: "Smart Dustbin",
    sub: "IoT Waste Management System",
    desc: "Developed IoT system with obstacle detection and automated filling alerts. Integrated GSM alerts and GPS tracking for smarter city infrastructure.",
    tech: ["IoT","GSM","GPS","Arduino","Embedded C"],
  },
];

function ProjectCard({ project }: { project: typeof projects[0] }) {
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const r = cardRef.current?.getBoundingClientRect();
    if (!r) return;
    setMouse({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
      style={{
        background:"var(--card-bg)",
        border:`1px solid ${hovered ? "rgba(var(--accent-rgb),0.3)" : "var(--border)"}`,
        borderRadius:16, padding:28,
        transition:"all 0.3s",
        transform: hovered ? "translateY(-6px)" : "none",
        boxShadow: hovered ? "0 20px 60px rgba(0,0,0,0.25)" : "var(--shadow)",
        gridColumn: project.featured ? "1/-1" : undefined,
        position:"relative", overflow:"hidden",
        cursor:"default",
      }}
    >
      {/* Mouse-follow radial */}
      <div style={{
        position:"absolute", inset:0,
        background:`radial-gradient(circle at ${mouse.x}% ${mouse.y}%, rgba(var(--accent-rgb),0.07), transparent 60%)`,
        opacity: hovered ? 1 : 0, transition:"opacity 0.3s", pointerEvents:"none",
      }}/>

      <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"0.6rem", color:"var(--muted)", letterSpacing:"2px", marginBottom:10 }}>
        {project.num}{project.featured ? " / FEATURED" : ""}
      </div>
      <div style={{ fontFamily:"'Syne',sans-serif", fontSize:"1.12rem", fontWeight:700, marginBottom:10, color:"var(--text)" }}>
        <span style={{ color:"var(--accent)" }}>{project.name}</span>{" — "}{project.sub}
      </div>
      <p style={{
        fontSize:"0.83rem", color:"var(--muted)", lineHeight:1.65, marginBottom:20,
        maxWidth: project.featured ? "70%" : undefined,
      }}>
        {project.desc}
      </p>
      <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
        {project.tech.map(t => (
          <span key={t} style={{
            fontFamily:"'Space Mono',monospace", fontSize:"0.6rem",
            color:"var(--accent)", background:"rgba(var(--accent-rgb),0.08)",
            border:"1px solid rgba(var(--accent-rgb),0.15)",
            padding:"3px 9px", borderRadius:5, letterSpacing:"0.5px",
          }}>{t}</span>
        ))}
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <SectionWrapper id="projects">
      <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"0.62rem", letterSpacing:"3px", color:"var(--accent)", textTransform:"uppercase", marginBottom:12, display:"flex", alignItems:"center", gap:10 }}>
        What I&apos;ve Built
        <span style={{ flex:1, height:1, background:"linear-gradient(90deg,var(--accent),transparent)", opacity:0.3 }}/>
      </div>
      <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:"clamp(2rem,3.5vw,2.8rem)", fontWeight:800, lineHeight:1.1, marginBottom:40, letterSpacing:"-1px", color:"var(--text)" }}>
        Featured <em style={{ color:"var(--accent)", fontStyle:"normal" }}>Projects</em>
      </h2>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:22 }} className="proj-grid">
        {projects.map(p => <ProjectCard key={p.num} project={p} />)}
      </div>
      <style>{`@media(max-width:768px){.proj-grid{grid-template-columns:1fr!important}}`}</style>
    </SectionWrapper>
  );
}
