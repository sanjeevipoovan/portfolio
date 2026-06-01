import { Sidebar } from "@/components/Sidebar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { CursorGlow } from "@/components/CursorGlow";

export default function Home() {
  return (
    <>
      <CursorGlow />
      <Sidebar />
      <main style={{
        marginLeft: 280,
        padding: "0 60px",
        maxWidth: "calc(100% - 280px)",
        position: "relative",
        zIndex: 1,
      }}
      className="main-content"
      >
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />

        {/* Footer */}
        <footer style={{
          padding:"32px 0",
          textAlign:"center",
          fontFamily:"'Space Mono',monospace",
          fontSize:"0.65rem",
          color:"var(--muted)",
          letterSpacing:"1px",
        }}>
          Designed &amp; Built by{" "}
          <span style={{ color:"var(--accent)" }}>Sanjeevi Kumar P</span>
          {" "} · {new Date().getFullYear()}
        </footer>
      </main>

      <style>{`
        @media(max-width:768px){
          .main-content{
            margin-left: 0 !important;
            max-width: 100% !important;
            padding: 0 20px !important;
          }
        }
      `}</style>
    </>
  );
}
