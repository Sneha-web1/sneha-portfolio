"use client";
import { useState } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";

type Status = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [errMsg, setErrMsg] = useState("");

  const handleSend = async () => {
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.message.trim()) return;
    setStatus("sending");
    setErrMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setStatus("success");
        setForm({ name: "", email: "", phone: "", subject: "", message: "" });
        setTimeout(() => setStatus("idle"), 6000);
      } else {
        setErrMsg(data.error || "Something went wrong.");
        setStatus("error");
        setTimeout(() => setStatus("idle"), 5000);
      }
    } catch {
      setErrMsg("Network error. Please try again.");
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const accent = "#0d9488";
  const accentMid = "#ccfbf1";
  const accentBg = "#f0fdfa";

  const info = [
    { icon: "bi-envelope-fill", label: "Email", val: "snehu0201@gmail.com", href: "mailto:snehu0201@gmail.com" },
    { icon: "bi-telephone-fill", label: "Phone", val: "+91 9140018098", href: "tel:+919140018098" },
    { icon: "bi-geo-alt-fill", label: "Location", val: "Yashoda Nagar, Kanpur", href: "#" },
    { icon: "bi-linkedin", label: "LinkedIn", val: "sneha-sahu-839954262", href: "https://www.linkedin.com/in/sneha-sahu-839954262/" },
  ];

  return (
    <section id="contact" className="section">
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <p className="eyebrow" style={{ justifyContent: "center" }}>Contact</p>
          <h2 className="section-title" style={{ margin: "0 auto 14px" }}>Let&apos;s work together</h2>
          <p className="section-sub" style={{ margin: "0 auto" }}>
            Open to full-time roles, freelance &amp; collaborations. I reply within 24 hours.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 48, alignItems: "start" }} className="contact-grid">

          {/* LEFT */}
          <div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {info.map((c) => (
                <a key={c.label} href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 18px", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, textDecoration: "none", color: "inherit", transition: "all 0.2s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "#5eead4"; (e.currentTarget as HTMLAnchorElement).style.background = accentBg; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "#e2e8f0"; (e.currentTarget as HTMLAnchorElement).style.background = "#f8fafc"; }}>
                  <span style={{ width: 40, height: 40, borderRadius: 10, background: accentMid, color: accent, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <i className={c.icon} style={{ fontSize: 20 }}></i>
                  </span>
                  <div>
                    <p style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#94a3b8", marginBottom: 2 }}>{c.label}</p>
                    <p style={{ fontSize: 13, fontWeight: 600, color: "#0f172a" }}>{c.val}</p>
                  </div>
                </a>
              ))}
            </div>
            <div style={{ marginTop: 16, padding: "16px 18px", background: accentBg, border: "1px solid #99f6e4", borderRadius: 12, display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#22c55e", flexShrink: 0, boxShadow: "0 0 0 3px #dcfce7" }} />
              <div>
                <p style={{ fontSize: 13, fontWeight: 700, color: "#0f172a" }}>Available for opportunities</p>
                <p style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>Full-time · Freelance · Contract</p>
              </div>
            </div>
          </div>

          {/* RIGHT — Form */}
          <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 18, padding: 36, boxShadow: "0 4px 24px rgba(0,0,0,0.04)" }}>
            {status === "success" ? (
              <div style={{ textAlign: "center", padding: "48px 0" }}>
                <div style={{ width: 72, height: 72, borderRadius: "50%", background: accentMid, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: 32 }}>
                  <i className="bi-check-circle-fill" style={{ fontSize: 40, color: accent }}></i>
                </div>
                <h3 style={{ fontSize: 22, fontWeight: 800, color: "#0f172a", marginBottom: 12 }}>Message Sent!</h3>
                <p style={{ color: "#64748b", fontSize: 15, lineHeight: 1.75 }}>
                  <strong style={{ color: accent }}>snehu0201@gmail.com</strong><br />
                  I&apos;ll get back to you within 24 hours. 🙌
                </p>
              </div>
            ) : (
              <>
                <h3 style={{ fontSize: 17, fontWeight: 800, color: "#0f172a", marginBottom: 24 }}>Send me a message</h3>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }} className="form-row">
                  <div>
                    <label className="form-label">Your Name <span style={{ color: "#ef4444" }}>*</span></label>
                    <input className="form-input" placeholder="Rahul Sharma" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div>
                    <label className="form-label">Your Email <span style={{ color: "#ef4444" }}>*</span></label>
                    <input type="email" className="form-input" placeholder="rahul@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                  </div>
                </div>

                <div style={{ marginBottom: 14 }}>
                  <label className="form-label">Phone Number <span style={{ color: "#ef4444" }}>*</span></label>
                  <input type="tel" className="form-input" placeholder="+91 98765 43210" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                </div>

                <div style={{ marginBottom: 14 }}>
                  <label className="form-label">Subject</label>
                  <input className="form-input" placeholder="What's this about?" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} />
                </div>

                <div style={{ marginBottom: 22 }}>
                  <label className="form-label">Message <span style={{ color: "#ef4444" }}>*</span></label>
                  <textarea className="form-input" placeholder="Tell me about your project, job opportunity, or just say hi!" rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
                </div>

                {status === "error" && (
                  <div style={{ marginBottom: 16, padding: "12px 16px", background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 10, fontSize: 13, color: "#dc2626", display: "flex", gap: 8 }}>
                    <i className="bi-exclamation-triangle-fill"></i>
                    <span>{errMsg}</span>
                  </div>
                )}

                <button
                  onClick={handleSend}
                  disabled={status === "sending" || !form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.message.trim()}
                  className="btn-primary"
                  style={{
                    width: "100%", justifyContent: "center", display: "flex", alignItems: "center", gap: 8,
                    opacity: (status === "sending" || !form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.message.trim()) ? 0.6 : 1,
                    cursor: (status === "sending" || !form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.message.trim()) ? "not-allowed" : "pointer",
                  }}>
                  {status === "sending" ? (
                    <>
                      <i className="bi-arrow-repeat" style={{ fontSize: 16, animation: "spin 0.8s linear infinite" }}></i>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <i className="bi-send-fill" style={{ fontSize: 14 }}></i>
                    </>
                  )}
                </button>
                <p style={{ fontSize: 12, color: "#94a3b8", textAlign: "center", marginTop: 10 }}>
                  Message seedha snehu0201@gmail.com pe aayega
                </p>
              </>
            )}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @media(max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 28px !important; }
          .form-row     { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}