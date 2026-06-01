"use client";
import { useState } from "react";
import { SectionWrapper } from "./SectionWrapper";
import { Mail, Phone, MapPin } from "lucide-react";

export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <SectionWrapper id="contact">
      <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"0.62rem", letterSpacing:"3px", color:"var(--accent)", textTransform:"uppercase", marginBottom:12, display:"flex", alignItems:"center", gap:10 }}>
        Let&apos;s Talk
        <span style={{ flex:1, height:1, background:"linear-gradient(90deg,var(--accent),transparent)", opacity:0.3 }}/>
      </div>
      <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:"clamp(2rem,3.5vw,2.8rem)", fontWeight:800, lineHeight:1.1, marginBottom:40, letterSpacing:"-1px", color:"var(--text)" }}>
        Get In <em style={{ color:"var(--accent)", fontStyle:"normal" }}>Touch</em>
      </h2>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:48 }} className="contact-grid">
        {/* Info */}
        <div>
          <p style={{ color:"var(--muted)", lineHeight:1.8, fontSize:"0.93rem", marginBottom:32 }}>
            I&apos;m currently open to internships, full-time AI/ML roles, and exciting project collaborations.
            Whether you have a question, an opportunity, or just want to say hello — my inbox is always open.
          </p>
          {[
            { icon:<Mail size={18}/>, label:"Email", val:"iamsanjeevikumar.dev@gmail.com", href:"mailto:iamsanjeevikumar.dev@gmail.com" },
            { icon:<Phone size={18}/>, label:"Phone", val:"+91 7358996769", href:"tel:+917358996769" },
            { icon:<MapPin size={18}/>, label:"Location", val:"Dharmapuri, Tamil Nadu, India", href:undefined },
          ].map(item => (
            <div key={item.label} style={{ display:"flex", alignItems:"center", gap:16, marginBottom:20 }}>
              <div style={{
                width:44, height:44, background:"rgba(var(--accent-rgb),0.08)",
                border:"1px solid rgba(var(--accent-rgb),0.2)",
                borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center",
                color:"var(--accent)", flexShrink:0,
              }}>{item.icon}</div>
              <div>
                <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"0.6rem", color:"var(--muted)", letterSpacing:"1px", textTransform:"uppercase" }}>{item.label}</div>
                {item.href ? (
                  <a href={item.href} style={{ color:"var(--text)", fontSize:"0.88rem", textDecoration:"none", marginTop:2, display:"block" }}>{item.val}</a>
                ) : (
                  <div style={{ color:"var(--text)", fontSize:"0.88rem", marginTop:2 }}>{item.val}</div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          {[
            { label:"Your Name", type:"text", placeholder:"John Doe" },
            { label:"Email Address", type:"email", placeholder:"john@example.com" },
          ].map(f => (
            <div key={f.label}>
              <label style={{ display:"block", fontFamily:"'Space Mono',monospace", fontSize:"0.6rem", letterSpacing:"2px", color:"var(--muted)", marginBottom:8, textTransform:"uppercase" }}>{f.label}</label>
              <input
                type={f.type}
                placeholder={f.placeholder}
                style={{
                  width:"100%", background:"var(--card-bg)",
                  border:"1px solid var(--border)", borderRadius:10,
                  padding:"11px 15px", color:"var(--text)",
                  fontFamily:"'DM Sans',sans-serif", fontSize:"0.88rem",
                  outline:"none", transition:"border-color 0.25s",
                }}
                onFocus={e => {
                  (e.target as HTMLInputElement).style.borderColor = "rgba(var(--accent-rgb),0.5)";
                  (e.target as HTMLInputElement).style.boxShadow = "0 0 0 3px rgba(var(--accent-rgb),0.08)";
                }}
                onBlur={e => {
                  (e.target as HTMLInputElement).style.borderColor = "var(--border)";
                  (e.target as HTMLInputElement).style.boxShadow = "none";
                }}
              />
            </div>
          ))}
          <div>
            <label style={{ display:"block", fontFamily:"'Space Mono',monospace", fontSize:"0.6rem", letterSpacing:"2px", color:"var(--muted)", marginBottom:8, textTransform:"uppercase" }}>Message</label>
            <textarea
              placeholder="Tell me about your project or opportunity..."
              rows={5}
              style={{
                width:"100%", background:"var(--card-bg)",
                border:"1px solid var(--border)", borderRadius:10,
                padding:"11px 15px", color:"var(--text)",
                fontFamily:"'DM Sans',sans-serif", fontSize:"0.88rem",
                outline:"none", transition:"border-color 0.25s", resize:"none",
              }}
              onFocus={e => {
                (e.target as HTMLTextAreaElement).style.borderColor = "rgba(var(--accent-rgb),0.5)";
                (e.target as HTMLTextAreaElement).style.boxShadow = "0 0 0 3px rgba(var(--accent-rgb),0.08)";
              }}
              onBlur={e => {
                (e.target as HTMLTextAreaElement).style.borderColor = "var(--border)";
                (e.target as HTMLTextAreaElement).style.boxShadow = "none";
              }}
            />
          </div>
          <button
            onClick={() => setSent(true)}
            style={{
              width:"100%", padding:"13px 0",
              background: sent ? "var(--accent)" : "var(--accent)",
              color:"var(--bg)", border:"none", borderRadius:9,
              fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:"0.9rem",
              cursor:"pointer", transition:"all 0.25s",
            }}
            onMouseEnter={e => {
              if (!sent) (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 8px 30px rgba(var(--accent-rgb),0.4)";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
            }}
          >
            {sent ? "✓ Message Sent!" : "Send Message →"}
          </button>
        </div>
      </div>

      <style>{`@media(max-width:768px){.contact-grid{grid-template-columns:1fr!important}}`}</style>
    </SectionWrapper>
  );
}
