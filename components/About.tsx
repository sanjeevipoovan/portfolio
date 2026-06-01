"use client";
import { SectionWrapper } from "./SectionWrapper";

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <div style={{
    fontFamily:"'Space Mono',monospace", fontSize:"0.62rem",
    letterSpacing:"3px", color:"var(--accent)", textTransform:"uppercase",
    marginBottom:12, display:"flex", alignItems:"center", gap:10
  }}>
    {children}
    <span style={{ flex:1, height:1, background:"linear-gradient(90deg,var(--accent),transparent)", opacity:0.3 }}/>
  </div>
);

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 style={{
    fontFamily:"'Syne',sans-serif", fontSize:"clamp(2rem,3.5vw,2.8rem)",
    fontWeight:800, lineHeight:1.1, marginBottom:40,
    letterSpacing:"-1px", color:"var(--text)"
  }}>
    {children}
  </h2>
);

export function About() {
  return (
    <SectionWrapper id="about">
      <SectionLabel>Who I Am</SectionLabel>
      <SectionTitle>About <em style={{ color:"var(--accent)", fontStyle:"normal" }}>Me</em></SectionTitle>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:48 }} className="about-grid">
        <div>
          {[
            <>I&rsquo;m an <strong style={{color:"var(--text)"}}>AI/ML Engineer</strong> pursuing B.E. Computer Science (AI &amp; ML) at Sona College of Technology, graduating 2026. With hands-on industry experience at SpaceMarvel AI, I build LLM-powered backends that don&rsquo;t just demo well &mdash; they scale.</>,
            <>My work spans <strong style={{color:"var(--text)"}}>RAG architectures</strong>, <strong style={{color:"var(--text)"}}>streaming APIs</strong>, <strong style={{color:"var(--text)"}}>multi-agent systems</strong>, and audio-AI pipelines. I&rsquo;m fascinated by the intersection of AI and real-world engineering.</>,
            <>When not building, I&rsquo;m competing in hackathons, contributing to open source, or exploring the next frontier of intelligent systems.</>,
          ].map((p, i) => (
            <p key={i} style={{ color:"var(--muted)", lineHeight:1.8, fontSize:"0.93rem", marginBottom:14 }}>{p}</p>
          ))}
          <ul style={{ listStyle:"none", marginTop:28 }}>
            {[
              { label:"Phone", val:"+91 7358996769" },
              { label:"Email", val:"iamsanjeevikumar.dev@gmail.com" },
              { label:"Location", val:"Dharmapuri, Tamil Nadu" },
              { label:"Status", val:"● Open to Work", accent:true },
            ].map(item => (
              <li key={item.label} style={{
                display:"flex", gap:16, padding:"10px 0",
                borderBottom:"1px solid var(--border)", fontSize:"0.84rem",
              }}>
                <span style={{ color:"var(--accent)", fontFamily:"'Space Mono',monospace", fontSize:"0.65rem", minWidth:80, paddingTop:2 }}>{item.label}</span>
                <span style={{ color: item.accent ? "var(--accent)" : "var(--text)" }}>{item.val}</span>
              </li>
            ))}
          </ul>
        </div>

        <div style={{
          background:"var(--card-bg)", border:"1px solid var(--border)",
          borderRadius:16, padding:28, boxShadow:"var(--shadow)",
        }}>
          <div style={{
            fontFamily:"'Syne',sans-serif", fontSize:"1.05rem", fontWeight:700,
            marginBottom:20, display:"flex", alignItems:"center", gap:8, color:"var(--text)"
          }}>
            🏆 <span style={{ color:"var(--accent)" }}>Achievements</span>
          </div>
          {[
            {
              icon:"🥇",
              title:"Winner — Sona Vervathon 2025",
              desc:"24-hour Hackathon — Developed and deployed a winning AI solution under extreme time pressure.",
            },
            {
              icon:"🇮🇳",
              title:"Smart India Hackathon — National Level",
              desc:"Participated at the national level in 2023, 2024 & 2025 — consistently qualifying through intense selection rounds.",
            },
            {
              icon:"🎓",
              title:"B.E. CSE — AI & ML Specialization",
              desc:"Sona College of Technology, 2022–2026. CGPA: 7.3/10",
            },
          ].map(a => (
            <div key={a.title} style={{
              display:"flex", gap:12, padding:"12px 0",
              borderBottom:"1px solid var(--border)", fontSize:"0.83rem", color:"var(--muted)", lineHeight:1.5
            }}>
              <div style={{
                width:34, height:34, background:"rgba(var(--accent-rgb),0.1)",
                borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center",
                flexShrink:0, fontSize:"1rem"
              }}>{a.icon}</div>
              <div>
                <strong style={{ color:"var(--text)", display:"block", marginBottom:3 }}>{a.title}</strong>
                {a.desc}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </SectionWrapper>
  );
}
