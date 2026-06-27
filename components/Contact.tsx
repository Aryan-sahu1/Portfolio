"use client";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle"|"loading"|"success"|"error">("idle");
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setMsg(data.message);
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
        setMsg(data.error);
      }
    } catch {
      setStatus("error");
      setMsg("Network error. Please try again.");
    }
  };

  const socials = [
    { label: "GitHub", url: "https://github.com/Aryan-sahu1", icon: "GH" },
    { label: "GitLab", url: "https://gitlab.com/Aryan-sahu", icon: "GL" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/aryan-sahu-046b8a239/", icon: "LI" },
  ];

  return (
    <section id="contact" style={{
      padding: "120px 40px 80px",
      background: "linear-gradient(180deg, transparent, rgba(124,58,237,0.04))",
    }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <div className="section-label">05 // CONNECT</div>
        <h2 style={{ fontSize: "clamp(32px,5vw,52px)", fontWeight: 700, marginBottom: "16px", fontFamily: "'Space Grotesk',sans-serif" }}>
          Let&apos;s Build{" "}
          <span className="gradient-text">Something Great</span>
        </h2>
        <p style={{ color: "#8892AA", fontSize: "17px", marginBottom: "64px", maxWidth: "480px", lineHeight: 1.7 }}>
          Open to new opportunities, collaborations, or just a good tech conversation.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "48px" }}>
          {/* Info */}
          <div>
            <div style={{ marginBottom: "40px" }}>
              <div style={{ fontSize: "13px", color: "#8892AA", fontFamily: "'JetBrains Mono',monospace", marginBottom: "8px" }}>EMAIL</div>
              <a href="mailto:aryansahuosvn2006@gmail.com" style={{
                color: "#00D4FF", fontSize: "16px", textDecoration: "none", fontWeight: 600,
                fontFamily: "'Space Grotesk',sans-serif", transition: "opacity 0.2s",
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = "0.75"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}>
                aryansahuosvn2006@gmail.com
              </a>
            </div>
            <div style={{ marginBottom: "40px" }}>
              <div style={{ fontSize: "13px", color: "#8892AA", fontFamily: "'JetBrains Mono',monospace", marginBottom: "8px" }}>PHONE</div>
              <a href="tel:+917081532300" style={{
                color: "#E8EDF8", fontSize: "16px", textDecoration: "none", fontWeight: 500,
                fontFamily: "'Space Grotesk',sans-serif",
              }}>+91 7081532300</a>
            </div>
            <div style={{ marginBottom: "40px" }}>
              <div style={{ fontSize: "13px", color: "#8892AA", fontFamily: "'JetBrains Mono',monospace", marginBottom: "8px" }}>LOCATION</div>
              <div style={{ color: "#E8EDF8", fontSize: "16px", fontFamily: "'Space Grotesk',sans-serif" }}>Kanpur, India 📍</div>
            </div>

            <div>
              <div style={{ fontSize: "13px", color: "#8892AA", fontFamily: "'JetBrains Mono',monospace", marginBottom: "16px" }}>SOCIAL LINKS</div>
              <div style={{ display: "flex", gap: "12px" }}>
                {socials.map(s => (
                  <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" style={{
                    width: "44px", height: "44px", borderRadius: "10px",
                    background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#8892AA", fontSize: "12px", fontFamily: "'JetBrains Mono',monospace",
                    textDecoration: "none", transition: "all 0.3s", fontWeight: 600,
                  }}
                    onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.background = "rgba(0,212,255,0.1)"; el.style.borderColor = "rgba(0,212,255,0.3)"; el.style.color = "#00D4FF"; }}
                    onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.background = "rgba(255,255,255,0.05)"; el.style.borderColor = "rgba(255,255,255,0.1)"; el.style.color = "#8892AA"; }}
                    title={s.label}>
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div>
                  <label style={{ fontSize: "12px", color: "#8892AA", fontFamily: "'JetBrains Mono',monospace", marginBottom: "8px", display: "block" }}>NAME</label>
                  <input className="input-field" placeholder="Your name" required
                    value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
                </div>
                <div>
                  <label style={{ fontSize: "12px", color: "#8892AA", fontFamily: "'JetBrains Mono',monospace", marginBottom: "8px", display: "block" }}>EMAIL</label>
                  <input className="input-field" type="email" placeholder="your@email.com" required
                    value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} />
                </div>
              </div>
              <div>
                <label style={{ fontSize: "12px", color: "#8892AA", fontFamily: "'JetBrains Mono',monospace", marginBottom: "8px", display: "block" }}>SUBJECT</label>
                <input className="input-field" placeholder="What's this about?" required
                  value={form.subject} onChange={e => setForm(p => ({ ...p, subject: e.target.value }))} />
              </div>
              <div>
                <label style={{ fontSize: "12px", color: "#8892AA", fontFamily: "'JetBrains Mono',monospace", marginBottom: "8px", display: "block" }}>MESSAGE</label>
                <textarea className="input-field" rows={5} placeholder="Tell me about your project or opportunity..." required
                  value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                  style={{ resize: "vertical" }} />
              </div>

              {status !== "idle" && (
                <div style={{
                  padding: "14px 18px", borderRadius: "10px", fontSize: "14px",
                  fontFamily: "'Space Grotesk',sans-serif",
                  background: status === "success" ? "rgba(0,255,179,0.08)" : status === "error" ? "rgba(255,71,87,0.08)" : "rgba(0,212,255,0.06)",
                  border: `1px solid ${status === "success" ? "rgba(0,255,179,0.25)" : status === "error" ? "rgba(255,71,87,0.25)" : "rgba(0,212,255,0.2)"}`,
                  color: status === "success" ? "#00FFB3" : status === "error" ? "#FF4757" : "#00D4FF",
                }}>
                  {status === "loading" ? "⏳ Sending your message..." : msg}
                </div>
              )}

              <button type="submit" className="btn-primary" disabled={status === "loading"}
                style={{ alignSelf: "flex-start", marginTop: "4px" }}>
                {status === "loading" ? "Sending..." : "Send Message →"}
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          marginTop: "100px", paddingTop: "32px",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px",
        }}>
          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "12px", color: "#8892AA" }}>
            © 2024 Aryan Sahu. Built with Next.js & Nodemailer.
          </div>
          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "12px", color: "#8892AA" }}>
            Kanpur, India
          </div>
        </div>
      </div>
    </section>
  );
}
