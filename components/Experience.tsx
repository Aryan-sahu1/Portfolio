"use client";

const education = [
  { year: "2022–2025", degree: "Bachelor of Computer Applications", institute: "Dr. Virendra Swaroop Institute of Computer Studies, CSJM University", score: "79.42%" },
  { year: "2022", degree: "Intermediate — UP Board", institute: "UP Board", score: "83.60% (99/100 in Math)" },
  { year: "2020", degree: "High School — UP Board", institute: "UP Board", score: "85.11%" },
];

const strengths = [
  { icon: "⚡", title: "Backend Architecture", desc: "Designing scalable, production-ready APIs with NestJS and clean modular patterns." },
  { icon: "🛒", title: "E-Commerce Systems", desc: "End-to-end commerce from cart to checkout to payment gateway integrations." },
  { icon: "🔒", title: "Auth & Security", desc: "JWT, RBAC, Google OAuth 2.0 — secure and robust authentication flows." },
  { icon: "📈", title: "Performance Optimization", desc: "Caching, query builders, joins — consistently delivering ~30% performance gains." },
];

export default function Experience() {
  return (
    <section id="experience" style={{ padding: "120px 40px", maxWidth: "1100px", margin: "0 auto" }}>
      <div className="section-label">04 // BACKGROUND</div>
      <h2 style={{ fontSize: "clamp(32px,5vw,52px)", fontWeight: 700, marginBottom: "64px", fontFamily: "'Space Grotesk',sans-serif" }}>
        Experience &{" "}
        <span className="gradient-text">Education</span>
      </h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: "60px" }}>
        {/* Work */}
        <div>
          <h3 style={{ fontSize: "18px", fontWeight: 600, color: "#00D4FF", marginBottom: "32px", fontFamily: "'Space Grotesk',sans-serif", display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "12px", color: "#8892AA" }}>01.</span>
            Work Experience
          </h3>
          <div style={{ position: "relative", paddingLeft: "24px", borderLeft: "1px solid rgba(0,212,255,0.2)" }}>
            <div style={{
              position: "absolute", left: "-5px", top: "6px",
              width: "9px", height: "9px", borderRadius: "50%",
              background: "#00D4FF", boxShadow: "0 0 12px #00D4FF",
            }} />
            <div style={{ fontSize: "12px", color: "#00D4FF", fontFamily: "'JetBrains Mono',monospace", marginBottom: "8px" }}>MAY 2024 — PRESENT</div>
            <div style={{ fontSize: "20px", fontWeight: 700, color: "#E8EDF8", fontFamily: "'Space Grotesk',sans-serif", marginBottom: "4px" }}>Full Stack Developer</div>
            <div style={{ fontSize: "15px", color: "#7C3AED", fontWeight: 600, fontFamily: "'Space Grotesk',sans-serif", marginBottom: "16px" }}>BitNovaTech, Kanpur</div>
            <p style={{ color: "#8892AA", fontSize: "14px", lineHeight: 1.7, fontFamily: "'Space Grotesk',sans-serif" }}>
              Building end-to-end production systems — from NestJS backend architecture to Next.js frontends.
              Delivered Zyluxx (e-commerce) and a real-time social platform serving live users.
            </p>
          </div>
        </div>

        {/* Education */}
        <div>
          <h3 style={{ fontSize: "18px", fontWeight: 600, color: "#7C3AED", marginBottom: "32px", fontFamily: "'Space Grotesk',sans-serif", display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "12px", color: "#8892AA" }}>02.</span>
            Education
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            {education.map((e, i) => (
              <div key={i} style={{
                padding: "20px 24px", borderRadius: "12px",
                background: "rgba(124,58,237,0.06)", border: "1px solid rgba(124,58,237,0.15)",
              }}>
                <div style={{ fontSize: "11px", color: "#7C3AED", fontFamily: "'JetBrains Mono',monospace", marginBottom: "6px" }}>{e.year}</div>
                <div style={{ fontSize: "15px", fontWeight: 600, color: "#E8EDF8", fontFamily: "'Space Grotesk',sans-serif", marginBottom: "4px" }}>{e.degree}</div>
                <div style={{ fontSize: "13px", color: "#8892AA", fontFamily: "'Space Grotesk',sans-serif", marginBottom: "8px" }}>{e.institute}</div>
                <div style={{
                  display: "inline-block", padding: "3px 10px", borderRadius: "6px",
                  background: "rgba(0,255,179,0.1)", border: "1px solid rgba(0,255,179,0.2)",
                  color: "#00FFB3", fontSize: "12px", fontFamily: "'JetBrains Mono',monospace",
                }}>{e.score}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Key Strengths */}
      <div style={{ marginTop: "80px" }}>
        <h3 style={{ fontSize: "22px", fontWeight: 700, color: "#E8EDF8", marginBottom: "32px", fontFamily: "'Space Grotesk',sans-serif" }}>Key Strengths</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "20px" }}>
          {strengths.map(s => (
            <div key={s.title} style={{
              padding: "28px 24px", borderRadius: "14px",
              background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
              transition: "all 0.3s",
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,212,255,0.2)"; (e.currentTarget as HTMLElement).style.background = "rgba(0,212,255,0.04)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)"; }}>
              <div style={{ fontSize: "28px", marginBottom: "14px" }}>{s.icon}</div>
              <div style={{ fontSize: "15px", fontWeight: 600, color: "#E8EDF8", marginBottom: "8px", fontFamily: "'Space Grotesk',sans-serif" }}>{s.title}</div>
              <div style={{ fontSize: "13px", color: "#8892AA", lineHeight: 1.6, fontFamily: "'Space Grotesk',sans-serif" }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
