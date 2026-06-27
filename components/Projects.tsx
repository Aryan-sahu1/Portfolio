"use client";

const projects = [
  {
    name: "Zyluxx — E-Commerce Platform",
    role: "Full Stack Developer",
    url: "https://zyluxx.com/",
    period: "May 2024 – Present",
    color: "#00D4FF",
    tag: "LIVE PRODUCT",
    stack: ["NestJS", "Next.js", "TypeORM", "MySQL", "Razorpay", "JWT", "Zod"],
    highlights: [
      "Built 25+ RESTful APIs for auth, products, cart, orders & user management",
      "Implemented JWT auth with Role-Based Access Control (RBAC)",
      "Integrated Google OAuth 2.0 & Razorpay payment gateway",
      "Improved API performance by ~30% via caching strategies",
      "Built product variant system with multi-attribute & multi-image support",
      "Designed global exception handling & logging interceptors",
      "Implemented multi-language (locale-based) product support",
    ],
  },
  {
    name: "Real-Time Chat & Social Platform",
    role: "Full Stack Developer",
    url: null,
    period: "BitNovaTech",
    color: "#7C3AED",
    tag: "FULL STACK",
    stack: ["Node.js", "Next.js", "Socket.IO", "TypeScript", "MongoDB", "JWT"],
    highlights: [
      "Built one-to-one real-time messaging with instant delivery via Socket.IO",
      "Developed post management system with create, view, like/unlike",
      "Implemented real-time online/offline user status tracking",
      "Designed RESTful APIs for users, posts, likes & chat operations",
      "Applied modular architecture with DTO validation & clean code patterns",
      "Optimized database queries for faster data retrieval",
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" style={{
      padding: "120px 40px",
      background: "linear-gradient(180deg, transparent, rgba(15,22,40,0.5), transparent)",
    }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div className="section-label">03 // WORK</div>
        <h2 style={{ fontSize: "clamp(32px,5vw,52px)", fontWeight: 700, marginBottom: "16px", fontFamily: "'Space Grotesk',sans-serif" }}>
          Featured{" "}
          <span className="gradient-text">Projects</span>
        </h2>
        <p style={{ color: "#8892AA", fontSize: "17px", marginBottom: "64px", lineHeight: 1.7 }}>
          Production-grade applications solving real-world problems.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
          {projects.map((p, i) => (
            <div key={p.name} className="project-card" style={{ padding: "44px 48px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "16px", marginBottom: "28px" }}>
                <div>
                  <div style={{
                    display: "inline-block", padding: "4px 14px", borderRadius: "100px",
                    background: i === 0 ? "rgba(0,212,255,0.1)" : "rgba(124,58,237,0.15)",
                    border: `1px solid ${i === 0 ? "rgba(0,212,255,0.25)" : "rgba(124,58,237,0.3)"}`,
                    color: p.color, fontSize: "11px", fontFamily: "'JetBrains Mono',monospace",
                    letterSpacing: "0.1em", marginBottom: "14px",
                  }}>
                    {p.tag}
                  </div>
                  <h3 style={{ fontSize: "24px", fontWeight: 700, color: "#E8EDF8", marginBottom: "6px", fontFamily: "'Space Grotesk',sans-serif" }}>
                    {p.name}
                  </h3>
                  <span style={{ fontSize: "13px", color: "#8892AA", fontFamily: "'JetBrains Mono',monospace" }}>{p.period}</span>
                </div>
                {p.url && (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" style={{
                    display: "flex", alignItems: "center", gap: "8px",
                    padding: "10px 22px", borderRadius: "8px",
                    border: "1px solid rgba(0,212,255,0.3)", color: "#00D4FF",
                    fontFamily: "'Space Grotesk',sans-serif", fontSize: "14px", fontWeight: 600,
                    textDecoration: "none", transition: "all 0.3s",
                    background: "rgba(0,212,255,0.05)",
                  }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(0,212,255,0.12)"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(0,212,255,0.05)"; }}>
                    Live Site ↗
                  </a>
                )}
              </div>

              {/* Stack */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "32px" }}>
                {p.stack.map(tech => (
                  <span key={tech} style={{
                    padding: "5px 12px", borderRadius: "6px", fontSize: "12px",
                    fontFamily: "'JetBrains Mono',monospace", fontWeight: 500,
                    background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                    color: "#8892AA",
                  }}>{tech}</span>
                ))}
              </div>

              {/* Highlights */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "12px" }}>
                {p.highlights.map(h => (
                  <div key={h} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                    <div style={{
                      width: "6px", height: "6px", borderRadius: "50%", marginTop: "7px", flexShrink: 0,
                      background: p.color, boxShadow: `0 0 8px ${p.color}`,
                    }} />
                    <span style={{ fontSize: "14px", color: "#8892AA", lineHeight: 1.6, fontFamily: "'Space Grotesk',sans-serif" }}>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
