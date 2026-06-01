"use client";
import { SectionWrapper } from "./SectionWrapper";

const bullets = [
  "Developed and deployed LLM-based chatbot APIs using FastAPI with streaming via Server-Sent Events (SSE).",
  "Designed end-to-end RAG pipelines for querying structured and unstructured data (PDF, CSV, TXT).",
  "Built modular LLM architectures with dynamic prompt routing for scalable AI services.",
  "Implemented multi-turn conversation systems with session-based state management.",
  "Integrated PostgreSQL with SQLAlchemy ORM; improved backend performance using async programming.",
  "Implemented logging, monitoring, and exception handling for production-grade reliability.",
  "Collaborated in agile teams using Git workflows and version control best practices.",
];

const education = [
  { year:"2022 – 2026", degree:"B.E. Computer Science & Engineering (AI & ML)", school:"Sona College of Technology", grade:"CGPA: 7.3 / 10" },
  { year:"2020 – 2021", degree:"Higher Secondary Certificate (HSC)", school:"Paramveer Matric Hr. Sec. School", grade:"86.13%" },
  { year:"2018 – 2019", degree:"Secondary School Leaving Certificate (SSLC)", school:"Paramveer Matric Hr. Sec. School", grade:"79%" },
];

export function Experience() {
  return (
    <SectionWrapper id="experience">
      <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"0.62rem", letterSpacing:"3px", color:"var(--accent)", textTransform:"uppercase", marginBottom:12, display:"flex", alignItems:"center", gap:10 }}>
        My Journey
        <span style={{ flex:1, height:1, background:"linear-gradient(90deg,var(--accent),transparent)", opacity:0.3 }}/>
      </div>
      <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:"clamp(2rem,3.5vw,2.8rem)", fontWeight:800, lineHeight:1.1, marginBottom:40, letterSpacing:"-1px", color:"var(--text)" }}>
        Experience &amp; <em style={{ color:"var(--accent)", fontStyle:"normal" }}>Education</em>
      </h2>

      {/* Timeline */}
      <div style={{ position:"relative", paddingLeft:32 }}>
        <div style={{
          position:"absolute", left:0, top:8, bottom:0, width:1,
          background:"linear-gradient(180deg,var(--accent),transparent)",
        }}/>
        <div style={{ position:"relative", marginBottom:48 }}>
          <div style={{
            position:"absolute", left:-37, top:6,
            width:13, height:13, background:"var(--accent)",
            borderRadius:"50%", boxShadow:"0 0 14px rgba(var(--accent-rgb),0.6)",
          }}/>
          <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"0.62rem", color:"var(--muted)", letterSpacing:"1px", marginBottom:6 }}>
            INTERNSHIP · BANGALORE
          </div>
          <div style={{ fontFamily:"'Syne',sans-serif", fontSize:"1.2rem", fontWeight:700, marginBottom:4, color:"var(--text)" }}>
            AI Engineer Intern
          </div>
          <div style={{ color:"var(--accent)", fontSize:"0.85rem", marginBottom:16 }}>SpaceMarvel AI</div>
          <ul style={{ listStyle:"none" }}>
            {bullets.map((b, i) => (
              <li key={i} style={{
                fontSize:"0.84rem", color:"var(--muted)", padding:"5px 0 5px 18px",
                position:"relative", lineHeight:1.65,
              }}>
                <span style={{ position:"absolute", left:0, color:"var(--accent)", fontSize:"0.7rem", top:7 }}>▸</span>
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Education */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:18, marginTop:48 }} className="edu-grid">
        {education.map(e => (
          <div
            key={e.year}
            style={{
              background:"var(--card-bg)", border:"1px solid var(--border)",
              borderRadius:14, padding:22, transition:"all 0.3s",
              boxShadow:"var(--shadow)",
            }}
            onMouseEnter={ev => {
              (ev.currentTarget as HTMLDivElement).style.borderColor = "rgba(124,106,247,0.4)";
              (ev.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
            }}
            onMouseLeave={ev => {
              (ev.currentTarget as HTMLDivElement).style.borderColor = "var(--border)";
              (ev.currentTarget as HTMLDivElement).style.transform = "none";
            }}
          >
            <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"0.62rem", color:"var(--accent2)", letterSpacing:"1px", marginBottom:8 }}>{e.year}</div>
            <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:"0.9rem", marginBottom:6, lineHeight:1.3, color:"var(--text)" }}>{e.degree}</div>
            <div style={{ fontSize:"0.78rem", color:"var(--muted)", marginBottom:8 }}>{e.school}</div>
            <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"0.72rem", color:"var(--accent)" }}>{e.grade}</div>
          </div>
        ))}
      </div>

      <style>{`@media(max-width:768px){.edu-grid{grid-template-columns:1fr!important}}`}</style>
    </SectionWrapper>
  );
}
