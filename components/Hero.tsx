"use client";
import { useEffect, useState } from "react";

const titles = ["Full Stack Developer", "NestJS Specialist", "React & Next.js Dev", "API Architect"];

export default function Hero() {
  const [titleIdx, setTitleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const current = titles[titleIdx];
    let i = typing ? 0 : current.length;
    const interval = setInterval(() => {
      if (typing) {
        if (i <= current.length) { setDisplayed(current.slice(0, i)); i++; }
        else { clearInterval(interval); setTimeout(() => setTyping(false), 1800); }
      } else {
        if (i >= 0) { setDisplayed(current.slice(0, i)); i--; }
        else {
          clearInterval(interval);
          setTitleIdx(p => (p + 1) % titles.length);
          setTimeout(() => setTyping(true), 300);
        }
      }
    }, typing ? 60 : 35);
    return () => clearInterval(interval);
  }, [titleIdx, typing]);

  return (
    <section id="about" className="grid-bg" style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      justifyContent: "center", position: "relative", overflow: "hidden",
      paddingTop: "64px",
    }}>
      {/* Ambient blobs */}
      <div style={{
        position: "absolute", top: "15%", left: "8%", width: "420px", height: "420px",
        borderRadius: "50%", background: "radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: "15%", right: "8%", width: "380px", height: "380px",
        borderRadius: "50%", background: "radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
        width: "600px", height: "600px",
        borderRadius: "50%", background: "radial-gradient(circle, rgba(255,71,87,0.04) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ textAlign: "center", position: "relative", zIndex: 2, padding: "40px 20px" }}>
        {/* Badge */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "8px",
          padding: "8px 20px", borderRadius: "100px",
          background: "rgba(0,212,255,0.08)", border: "1px solid rgba(0,212,255,0.2)",
          marginBottom: "32px", fontFamily: "'JetBrains Mono',monospace", fontSize: "12px",
          color: "#00D4FF", letterSpacing: "0.1em",
        }}>
          <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#00FFB3", boxShadow: "0 0 8px #00FFB3" }} />
          AVAILABLE FOR OPPORTUNITIES
        </div>

        <h1 style={{
          fontSize: "clamp(52px, 8vw, 96px)", fontWeight: 700, lineHeight: 1.05,
          marginBottom: "16px", letterSpacing: "-0.02em", fontFamily: "'Space Grotesk',sans-serif",
        }}>
          <span style={{ color: "#E8EDF8" }}>Aryan</span>{" "}
          <span className="gradient-text">Sahu</span>
        </h1>

        <div style={{
          fontSize: "clamp(20px, 3vw, 30px)", fontWeight: 500, height: "44px",
          display: "flex", alignItems: "center", justifyContent: "center", gap: "4px",
          marginBottom: "28px", color: "#8892AA", fontFamily: "'Space Grotesk',sans-serif",
        }}>
          <span style={{ color: "#00D4FF" }}>&gt;</span>{" "}
          <span style={{ color: "#E8EDF8" }}>{displayed}</span>
          <span style={{ width: "2px", height: "30px", background: "#00D4FF", display: "inline-block", animation: "blink 1s infinite" }} />
        </div>

        <p style={{
          maxWidth: "560px", margin: "0 auto 44px", lineHeight: 1.75,
          color: "#8892AA", fontSize: "17px", fontFamily: "'Space Grotesk',sans-serif",
        }}>
          2+ years crafting scalable web applications — from rock-solid NestJS backends
          to pixel-perfect Next.js frontends. Based in Kanpur, India.
        </p>

        <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn-primary" onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}>
            View Projects →
          </button>
          <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })} style={{
            padding: "14px 36px", borderRadius: "10px",
            border: "1px solid rgba(0,212,255,0.3)", background: "transparent",
            color: "#00D4FF", fontFamily: "'Space Grotesk',sans-serif", fontWeight: 600,
            fontSize: "15px", cursor: "pointer", transition: "all 0.3s",
          }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(0,212,255,0.08)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}>
            Contact Me
          </button>
        </div>

        {/* Stats */}
        <div style={{
          display: "flex", gap: "48px", justifyContent: "center", marginTop: "72px", flexWrap: "wrap",
        }}>
          {[["2+", "Years Experience"], ["25+", "APIs Built"], ["~30%", "Performance Boost"], ["2", "Live Products"]].map(([num, label]) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: "32px", fontWeight: 700, color: "#00D4FF", fontFamily: "'Space Grotesk',sans-serif", lineHeight: 1 }}>{num}</div>
              <div style={{ fontSize: "13px", color: "#8892AA", marginTop: "6px", fontFamily: "'Space Grotesk',sans-serif" }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div style={{
        position: "absolute", bottom: "32px", left: "50%", transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: "8px",
        color: "#8892AA", fontSize: "11px", fontFamily: "'JetBrains Mono',monospace", letterSpacing: "0.1em",
        animation: "float 2s ease-in-out infinite",
      }}>
        SCROLL
        <div style={{ width: "1px", height: "40px", background: "linear-gradient(to bottom, #00D4FF, transparent)" }} />
      </div>
    </section>
  );
}
