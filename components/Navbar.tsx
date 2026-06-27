"use client";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["About", "Skills", "Projects", "Experience", "Contact"];

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 40px",
        height: "64px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        transition: "all 0.3s ease",
        background: scrolled ? "rgba(10,14,26,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(0,212,255,0.1)" : "none",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <div style={{
          width: "32px", height: "32px", borderRadius: "8px",
          background: "linear-gradient(135deg, #00D4FF, #7C3AED)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 700, fontSize: "14px", color: "#0A0E1A", fontFamily: "'Space Grotesk', sans-serif"
        }}>AS</div>
        <span style={{ fontWeight: 600, fontSize: "15px", color: "#E8EDF8", fontFamily: "'Space Grotesk',sans-serif" }}>Aryan Sahu</span>
      </div>

      <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
        {links.map(link => (
          <button key={link} onClick={() => scrollTo(link)} className="nav-link"
            style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Space Grotesk',sans-serif" }}>
            {link}
          </button>
        ))}
      </div>
    </nav>
  );
}
