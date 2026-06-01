"use client";
import { useEffect, useState } from "react";

const phrases = ["Future with AI", "Intelligent Backends", "LLM Pipelines", "RAG Systems", "Multi-Agent AI"];

export function Hero() {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [display, setDisplay] = useState("");

  useEffect(() => {
    const phrase = phrases[phraseIdx];
    let timeout: ReturnType<typeof setTimeout>;
    if (!deleting) {
      if (charIdx < phrase.length) {
        timeout = setTimeout(() => {
          setDisplay(phrase.slice(0, charIdx + 1));
          setCharIdx(c => c + 1);
        }, 100);
      } else {
        timeout = setTimeout(() => setDeleting(true), 1800);
      }
    } else {
      if (charIdx > 0) {
        timeout = setTimeout(() => {
          setDisplay(phrase.slice(0, charIdx - 1));
          setCharIdx(c => c - 1);
        }, 60);
      } else {
        setDeleting(false);
        setPhraseIdx(i => (i + 1) % phrases.length);
      }
    }
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, phraseIdx]);

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        paddingTop: 80,
        paddingBottom: 60,
        position: "relative",
      }}
    >
      {/* Background glow blob */}
      <div style={{
        position:"absolute", right:"-10%", top:"30%",
        width:500, height:500, borderRadius:"50%",
        background:"radial-gradient(circle, rgba(var(--accent-rgb),0.06) 0%, transparent 70%)",
        pointerEvents:"none",
      }}/>
      <div style={{
        position:"absolute", left:"-5%", bottom:"10%",
        width:300, height:300, borderRadius:"50%",
        background:"radial-gradient(circle, rgba(124,106,247,0.05) 0%, transparent 70%)",
        pointerEvents:"none",
      }}/>

      <div style={{ maxWidth:680, animation:"slide-up 0.8s ease 0.2s both" }}>
        <div style={{
          display:"flex", alignItems:"center", gap:10,
          fontFamily:"'Space Mono',monospace", fontSize:"0.65rem",
          letterSpacing:"4px", color:"var(--accent)", textTransform:"uppercase",
          marginBottom:20, animation:"slide-up 0.8s ease 0.2s both"
        }}>
          <span style={{ display:"inline-block", width:30, height:1, background:"var(--accent)" }}/>
          Available for opportunities
        </div>

        <h1 style={{
          fontFamily:"'Syne',sans-serif",
          fontSize:"clamp(2.8rem, 5vw, 5rem)",
          fontWeight:800, lineHeight:1.05, letterSpacing:"-2px",
          marginBottom:24, animation:"slide-up 0.8s ease 0.4s both",
          color:"var(--text)",
        }}>
          <div>Building the</div>
          <div style={{ color:"var(--accent)" }}>
            {display}<span style={{ animation:"blink 0.8s infinite", display:"inline-block" }}>|</span>
          </div>
          <div style={{
            WebkitTextStroke:"1.5px var(--muted)",
            color:"transparent",
          }}>
            &amp; Intelligent Systems
          </div>
        </h1>

        <p style={{
          fontSize:"0.98rem", color:"var(--muted)", maxWidth:540,
          lineHeight:1.8, marginBottom:40,
          animation:"slide-up 0.8s ease 0.6s both",
        }}>
          AI/ML Engineer specializing in <strong style={{ color:"var(--text)" }}>LLM APIs</strong>,{" "}
          <strong style={{ color:"var(--text)" }}>RAG pipelines</strong>, and{" "}
          <strong style={{ color:"var(--text)" }}>production-grade AI backends</strong>. Crafting intelligent
          systems that solve real problems — from audio-AI to multi-agent orchestration.
        </p>

        <div style={{ display:"flex", gap:14, flexWrap:"wrap", animation:"slide-up 0.8s ease 0.8s both" }}>
          <a
            href="#projects"
            onClick={e => { e.preventDefault(); document.querySelector("#projects")?.scrollIntoView({ behavior:"smooth" }); }}
            style={{
              padding:"13px 30px",
              background:"var(--accent)", color:"var(--bg)",
              border:"none", borderRadius:9,
              fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:"0.88rem",
              cursor:"pointer", textDecoration:"none",
              transition:"all 0.25s", letterSpacing:"0.5px",
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)";
              (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 8px 30px rgba(var(--accent-rgb),0.4)";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLAnchorElement).style.transform = "none";
              (e.currentTarget as HTMLAnchorElement).style.boxShadow = "none";
            }}
          >
            View My Work
          </a>
          <a
            href="#contact"
            onClick={e => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior:"smooth" }); }}
            style={{
              padding:"13px 30px",
              background:"transparent", color:"var(--text)",
              border:"1px solid var(--border)", borderRadius:9,
              fontFamily:"'Syne',sans-serif", fontWeight:600, fontSize:"0.88rem",
              cursor:"pointer", textDecoration:"none",
              transition:"all 0.25s",
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.borderColor = "var(--accent)";
              el.style.color = "var(--accent)";
              el.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.borderColor = "var(--border)";
              el.style.color = "var(--text)";
              el.style.transform = "none";
            }}
          >
            Get In Touch
          </a>
        </div>
      </div>

      {/* Stats */}
      <div style={{
        display:"flex", gap:40, marginTop:64,
        paddingTop:40, borderTop:"1px solid var(--border)",
        animation:"slide-up 0.8s ease 1s both", flexWrap:"wrap",
      }}>
        {[
          { num:"4+", label:"Major Projects" },
          { num:"1×", label:"Hackathon Winner" },
          { num:"SIH", label:"National Finalist" },
          { num:"7.3", label:"CGPA Score" },
        ].map(s => (
          <div key={s.label}>
            <div style={{ fontFamily:"'Syne',sans-serif", fontSize:"2rem", fontWeight:800, color:"var(--accent)" }}>{s.num}</div>
            <div style={{ fontSize:"0.72rem", color:"var(--muted)", marginTop:2 }}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
