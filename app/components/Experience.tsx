const exp = [
  {
    company: "Neural Info Solutions Pvt Ltd",
    period: "Oct 2025 – Present",
    projects: [
      {
        name: "HRMS – Human Resource Management System",
        link: "https://hrms.neuralinfo.co.in/",
        role: "Back-end Developer",
        tech: ["Laravel", "PHP", "MySQL", "REST APIs", "Firebase", "RBAC"],
        points: [
          "Developed Employee, Recruitment, Leave, Attendance & Payroll modules using Laravel MVC",
          "Implemented Role-Based Access Control (RBAC) for Admin, HR & Employee users",
          "Built RESTful APIs for real-time dashboard updates and frontend integration",
          "Integrated Firebase Storage for secure document management (resumes, certificates)",
          "Applied server-side validation, CSRF protection, and password hashing",
        ],
      },
      {
        name: "Eventstan – E-commerce Event Marketplace",
        link: "https://eventstan.ae/",
        role: "Front-End Developer",
        tech: ["Next.js", "React.js", "Tailwind CSS", "Node.js", "Swagger", "MinIO"],
        points: [
          "Led end-to-end frontend development of User, Vendor & Admin portals",
          "Integrated RESTful APIs (Swagger) for auth, bookings, vendor management & reporting",
          "Built advanced search, filtering & event discovery for improved UX",
          "Integrated MinIO object storage for media assets & vendor documents",
          "Optimised performance with Next.js rendering strategies & component reusability",
        ],
      },
    ],
  },
  {
    company: "BitNovatech, Kanpur",
    period: "Jan 2024 – Oct 2025",
    projects: [
      {
        name: "StoriiO – E-commerce Platform",
        link: "https://storiio.com/",
        role: "Developer",
        tech: ["Laravel", "Bootstrap", "JavaScript", "jQuery", "MySQL", "AJAX", "Blade"],
        points: [
          "Built full-featured e-commerce with product catalog, cart, wishlist, checkout & order management",
          "Developed admin modules with DataTables server-side processing",
          "Implemented multi-language support, SEO-friendly URLs & dynamic pricing rules",
          "Optimised database queries, AJAX operations & followed MVC architecture",
        ],
      },
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section section-alt">
      <div className="container">
        <div style={{ marginBottom: 52 }}>
          <p className="eyebrow">Experience</p>
          <h2 className="section-title">Where I&apos;ve worked</h2>
          <p className="section-sub">Production projects across e-commerce, HRMS & event marketplace domains.</p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          {exp.map((company, ci) => (
            <div key={ci} style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 18, overflow: "hidden" }}>
              {/* Company header */}
              <div style={{ padding: "22px 28px", borderBottom: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#f8fafc" }}>
                <h3 style={{ fontSize: 17, fontWeight: 800, color: "#0f172a" }}>{company.company}</h3>
                <span style={{ fontSize: 13, fontWeight: 700, color: "#0d9488", background: "#ccfbf1", padding: "4px 14px", borderRadius: 100 }}>{company.period}</span>
              </div>

              {/* Projects */}
              <div style={{ padding: "0 28px 24px" }}>
                {company.projects.map((proj, pi) => (
                  <div key={pi} style={{ paddingTop: 24, borderBottom: pi < company.projects.length - 1 ? "1px dashed #f1f5f9" : "none", paddingBottom: pi < company.projects.length - 1 ? 24 : 0 }}>
                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, marginBottom: 6, flexWrap: "wrap" }}>
                      <div>
                        <a href={proj.link} target="_blank" rel="noopener noreferrer"
                          style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6 }}>
                          {proj.name}
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#0d9488" strokeWidth="2.5"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" /></svg>
                        </a>
                        <p style={{ fontSize: 13, fontWeight: 600, color: "#0d9488", marginTop: 2 }}>{proj.role}</p>
                      </div>
                    </div>

                    <ul style={{ listStyle: "none", marginBottom: 14 }}>
                      {proj.points.map((pt, i) => (
                        <li key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "4px 0", fontSize: 14, color: "#475569", lineHeight: 1.65 }}>
                          <span style={{ color: "#0d9488", fontWeight: 700, marginTop: 1, flexShrink: 0 }}>›</span>
                          {pt}
                        </li>
                      ))}
                    </ul>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                      {proj.tech.map(t => (
                        <span key={t} style={{ padding: "3px 11px", background: "#f0fdfa", border: "1px solid #99f6e4", color: "#0f766e", fontSize: 11, fontWeight: 700, borderRadius: 100 }}>{t}</span>
                      ))}
                    </div>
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
