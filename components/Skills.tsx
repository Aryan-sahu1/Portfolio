"use client";

const skillGroups = [
  {
    label: "Frontend", color: "cyan",
    skills: ["React.js", "Next.js", "TypeScript", "JavaScript ES6+", "HTML5", "CSS3", "Bootstrap"],
  },
  {
    label: "Backend", color: "violet",
    skills: ["Node.js", "NestJS", "Express.js", "RESTful APIs", "Swagger", "JWT Auth", "RBAC"],
  },
  {
    label: "Database & ORM", color: "coral",
    skills: ["MongoDB", "MySQL", "TypeORM", "MVC Pattern", "Query Optimization"],
  },
  {
    label: "Integrations & Tools", color: "mint",
    skills: ["Razorpay", "Socket.IO", "Nodemailer", "Google OAuth 2.0", "Git", "GitHub", "Postman", "Zod"],
  },
];

export default function Skills() {
  return (
    <section id="skills" style={{ padding: "120px 40px", maxWidth: "1100px", margin: "0 auto" }}>
      <div className="section-label">02 // EXPERTISE</div>
      <h2 style={{ fontSize: "clamp(32px,5vw,52px)", fontWeight: 700, marginBottom: "16px", fontFamily: "'Space Grotesk',sans-serif" }}>
        Skills &{" "}
        <span className="gradient-text">Technologies</span>
      </h2>
      <p style={{ color: "#8892AA", fontSize: "17px", marginBottom: "64px", maxWidth: "480px", lineHeight: 1.7 }}>
        A battle-tested toolkit built through real production experience.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))", gap: "28px" }}>
        {skillGroups.map(({ label, color, skills }) => (
          <div key={label} className="project-card" style={{ padding: "32px" }}>
            <div style={{
              display: "flex", alignItems: "center", gap: "10px", marginBottom: "24px",
            }}>
              <div style={{
                width: "36px", height: "36px", borderRadius: "10px",
                background: color === "cyan" ? "rgba(0,212,255,0.15)"
                  : color === "coral" ? "rgba(255,71,87,0.15)"
                  : color === "mint" ? "rgba(0,255,179,0.1)"
                  : "rgba(124,58,237,0.2)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <div style={{
                  width: "10px", height: "10px", borderRadius: "50%",
                  background: color === "cyan" ? "#00D4FF" : color === "coral" ? "#FF4757" : color === "mint" ? "#00FFB3" : "#7C3AED",
                }} />
              </div>
              <span style={{ fontWeight: 600, fontSize: "15px", color: "#E8EDF8", fontFamily: "'Space Grotesk',sans-serif" }}>{label}</span>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {skills.map(skill => (
                <span key={skill} className={`skill-chip ${color}`} style={{
                  padding: "6px 14px", borderRadius: "8px",
                  fontSize: "13px", fontWeight: 500, fontFamily: "'Space Grotesk',sans-serif",
                }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
