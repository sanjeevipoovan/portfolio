"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { ThemeToggle } from "./ThemeToggle";
import { MapPin, Mail } from "lucide-react";

const navItems = [
  { href: "#hero", label: "Home", icon: "🏠" },
  { href: "#about", label: "About", icon: "👤" },
  { href: "#skills", label: "Skills", icon: "⚡" },
  { href: "#experience", label: "Experience", icon: "💼" },
  { href: "#projects", label: "Projects", icon: "🚀" },
  { href: "#contact", label: "Contact", icon: "✉️" },
];

export function Sidebar() {
  const [active, setActive] = useState("hero");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { threshold: 0.4 }
    );
    document.querySelectorAll("section[id]").forEach(s => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const handleNav = (href: string) => {
    setIsOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Mobile hamburger */}
      <button
        className="fixed top-4 left-4 z-50 md:hidden flex flex-col gap-1.5 p-3 rounded-xl"
        style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span style={{ width:20, height:2, background:"var(--accent)", display:"block", transition:"all 0.3s", transform: isOpen ? "rotate(45deg) translateY(7px)" : "none" }}/>
        <span style={{ width:20, height:2, background:"var(--accent)", display:"block", opacity: isOpen ? 0 : 1 }}/>
        <span style={{ width:20, height:2, background:"var(--accent)", display:"block", transition:"all 0.3s", transform: isOpen ? "rotate(-45deg) translateY(-7px)" : "none" }}/>
      </button>

      {/* Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-30 md:hidden" style={{ background: "rgba(0,0,0,0.5)" }} onClick={() => setIsOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        style={{
          width: 280,
          minHeight: "100vh",
          background: "var(--sidebar-bg)",
          borderRight: "1px solid var(--sidebar-border)",
          position: "fixed",
          top: 0,
          left: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "40px 20px 28px",
          zIndex: 40,
          overflowY: "auto",
          transition: "transform 0.35s cubic-bezier(0.4,0,0.2,1), background 0.4s ease",
        }}
        className={`${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      >
        {/* Radial top glow */}
        <div style={{
          position:"absolute", top:0, left:0, right:0, height:200,
          background:"radial-gradient(ellipse at 50% 0%, rgba(var(--accent-rgb),0.07) 0%, transparent 70%)",
          pointerEvents:"none"
        }}/>

        {/* Theme toggle */}
        <div style={{ position:"absolute", top:16, right:16 }}>
          <ThemeToggle />
        </div>

        {/* Avatar */}
        <div className="animate-float" style={{ position:"relative", width:140, height:140, marginBottom:20 }}>
          {/* Outer ring */}
          <div className="animate-ring-spin" style={{
            position:"absolute", inset:-10, borderRadius:"50%",
            border:"2px solid transparent",
            background:"linear-gradient(var(--sidebar-bg),var(--sidebar-bg)) padding-box, linear-gradient(135deg,var(--accent),var(--accent2)) border-box",
          }}/>
          {/* Inner ring */}
          <div className="animate-ring-spin-rev" style={{
            position:"absolute", inset:-18, borderRadius:"50%",
            border:"1px solid rgba(var(--accent-rgb),0.2)",
          }}/>
          {/* Photo */}
          <div style={{
            width:140, height:140, borderRadius:"50%", overflow:"hidden",
            position:"relative", zIndex:2,
            filter:"drop-shadow(0 0 20px rgba(var(--accent-rgb),0.25))",
            background:"var(--card-bg)",
          }}>
            <Image src="/avatar.png" alt="Sanjeevi Kumar P" fill style={{ objectFit:"cover", objectPosition:"center top" }} />
          </div>
          {/* Status dot */}
          <div className="animate-pulse-glow" style={{
            position:"absolute", bottom:6, right:6,
            width:16, height:16, borderRadius:"50%",
            background:"var(--accent)", border:"3px solid var(--sidebar-bg)", zIndex:3,
          }}/>
        </div>

        {/* Name */}
        <h2 style={{
          fontFamily:"var(--font-syne,Syne,sans-serif)", fontSize:"1.35rem", fontWeight:800,
          textAlign:"center", letterSpacing:"-0.5px", lineHeight:1.2, marginBottom:6,
          color:"var(--text)"
        }}>
          Sanjeevi <span style={{ color:"var(--accent)" }}>Kumar P</span>
        </h2>

        {/* Badge */}
        <div style={{
          fontFamily:"'Space Mono',monospace", fontSize:"0.6rem", letterSpacing:"1.5px",
          color:"var(--accent)", background:"rgba(var(--accent-rgb),0.1)",
          border:"1px solid rgba(var(--accent-rgb),0.25)", padding:"4px 14px",
          borderRadius:20, marginBottom:8, textTransform:"uppercase"
        }}>
          AI / ML Engineer
        </div>

        {/* Location */}
        <div style={{ display:"flex", alignItems:"center", gap:4, fontSize:"0.72rem", color:"var(--muted)", marginBottom:28 }}>
          <MapPin size={11} color="var(--accent)" />
          Dharmapuri, Tamil Nadu
        </div>

        {/* Nav */}
        <nav style={{ width:"100%", marginBottom:"auto" }}>
          {navItems.map(item => {
            const isActive = active === item.href.slice(1);
            return (
              <button
                key={item.href}
                onClick={() => handleNav(item.href)}
                style={{
                  display:"flex", alignItems:"center", gap:12,
                  width:"100%", padding:"11px 16px", borderRadius:10,
                  background: isActive ? "rgba(var(--accent-rgb),0.08)" : "transparent",
                  border: "none",
                  color: isActive ? "var(--text)" : "var(--muted)",
                  fontSize:"0.83rem", fontWeight:500, cursor:"pointer",
                  marginBottom:2, textAlign:"left",
                  transition:"all 0.2s",
                  position:"relative", overflow:"hidden",
                }}
                onMouseEnter={e => {
                  if (!isActive) {
                    (e.currentTarget as HTMLButtonElement).style.color = "var(--text)";
                    (e.currentTarget as HTMLButtonElement).style.background = "rgba(var(--accent-rgb),0.05)";
                  }
                }}
                onMouseLeave={e => {
                  if (!isActive) {
                    (e.currentTarget as HTMLButtonElement).style.color = "var(--muted)";
                    (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                  }
                }}
              >
                {/* Active indicator */}
                <span style={{
                  position:"absolute", left:0, top:0, bottom:0, width:3,
                  background:"var(--accent)", borderRadius:"0 3px 3px 0",
                  transform: isActive ? "scaleY(1)" : "scaleY(0)",
                  transition:"transform 0.25s",
                }}/>
                <span style={{ fontSize:"1rem" }}>{item.icon}</span>
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Socials */}
        <div style={{ display:"flex", gap:8, marginTop:24 }}>
          {[
            { href:"mailto:iamsanjeevikumar.dev@gmail.com", icon:<Mail size={16}/>, label:"Email" },
            { href:"https://github.com", icon:<svg viewBox="0 0 24 24" fill="currentColor" width={16} height={16}><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>, label:"GitHub" },
            { href:"https://linkedin.com", icon:<svg viewBox="0 0 24 24" fill="currentColor" width={16} height={16}><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>, label:"LinkedIn" },
            { href:"https://leetcode.com", icon:<svg viewBox="0 0 24 24" fill="currentColor" width={16} height={16}><path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/></svg>, label:"LeetCode" },
          ].map(s => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("mailto") ? undefined : "_blank"}
              aria-label={s.label}
              rel="noopener noreferrer"
              style={{
                width:38, height:38, borderRadius:9,
                border:"1px solid var(--border)",
                background:"var(--card-bg)",
                display:"flex", alignItems:"center", justifyContent:"center",
                color:"var(--muted)", textDecoration:"none",
                transition:"all 0.25s",
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.borderColor = "var(--accent)";
                el.style.color = "var(--accent)";
                el.style.transform = "translateY(-3px)";
                el.style.boxShadow = "var(--glow)";
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.borderColor = "var(--border)";
                el.style.color = "var(--muted)";
                el.style.transform = "translateY(0)";
                el.style.boxShadow = "none";
              }}
            >
              {s.icon}
            </a>
          ))}
        </div>
      </aside>
    </>
  );
}
