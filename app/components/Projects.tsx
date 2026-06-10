"use client";
const projects = [
  {
    name: "Eventstan — Event Marketplace",
    desc: "End-to-end frontend for a live event marketplace. User, Vendor & Admin portals with bookings, search, filtering, MinIO storage, and Swagger API integration.",
    tech: ["Next.js", "React", "Tailwind", "Node.js", "Swagger", "MinIO"],
    emoji: "🎪",
    live: "https://eventstan.ae/",
    github: "https://github.com/Sneha-web1",
    featured: true,
  },
  {
    name: "HRMS — Neural Info Solutions",
    desc: "Human Resource Management System with Employee, Payroll, Leave & Attendance modules. RBAC, Firebase Storage, and secure RESTful APIs on Laravel MVC.",
    tech: ["Laravel", "PHP", "MySQL", "Firebase", "RBAC", "REST API"],
    emoji: "👥",
    live: "https://hrms.neuralinfo.co.in/",
    github: "https://github.com/Sneha-web1",
    featured: true,
  },
  {
    name: "StoriiO — E-commerce Platform",
    desc: "Full-featured e-commerce with product catalog, cart, wishlist, checkout, multi-language support, SEO-friendly URLs, and complete admin dashboard.",
    tech: ["Laravel", "Bootstrap", "jQuery", "AJAX", "MySQL", "Blade"],
    emoji: "🛍️",
    live: "https://storiio.com/",
    github: "https://github.com/Sneha-web1",
    featured: false,
  },
  {
    name: "More on GitHub & GitLab",
    desc: "Explore all my personal projects, experiments, and open source contributions on GitHub and GitLab.",
    tech: [],
    emoji: "⌨️",
    live: "https://github.com/Sneha-web1",
    github: "https://gitlab.com/Sneha-web1",
    featured: false,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <p className="eyebrow" style={{ justifyContent: "center" }}>Projects</p>
          <h2 className="section-title" style={{ margin: "0 auto 14px" }}>Things I&apos;ve shipped</h2>
          <p className="section-sub" style={{ margin: "0 auto" }}>Live projects in production — from marketplaces to enterprise HR systems.</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
          {projects.map((p, i) => (
            <div key={i} className="card" style={{ position: "relative", borderColor: p.featured ? "#5eead4" : undefined }}>
              {p.featured && (
                <span style={{ position: "absolute", top: 20, right: 20, fontSize: 10, fontWeight: 800, letterSpacing: "0.06em", textTransform: "uppercase", color: "#0f766e", background: "#ccfbf1", padding: "3px 10px", borderRadius: 100 }}>
                  Live
                </span>
              )}
              <div style={{ width: 56, height: 56, borderRadius: 14, background: "#f0fdfa", border: "1px solid #99f6e4", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, marginBottom: 18 }}>
                {p.emoji}
              </div>
              <h3 style={{ fontSize: 16, fontWeight: 800, color: "#0f172a", marginBottom: 10 }}>{p.name}</h3>
              <p style={{ fontSize: 14, color: "#64748b", lineHeight: 1.72, marginBottom: 16 }}>{p.desc}</p>
              {p.tech.length > 0 && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
                  {p.tech.map(t => <span key={t} className="tag">{t}</span>)}
                </div>
              )}
              <div style={{ display: "flex", gap: 12, marginTop: "auto" }}>
                <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ padding: "8px 16px", fontSize: 12, borderRadius: 8 }}>GitHub ↗</a>
                <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding: "8px 16px", fontSize: 12, borderRadius: 8 }}>Live ↗</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
