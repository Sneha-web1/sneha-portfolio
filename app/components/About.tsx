export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }} className="about-grid">
          <div>
            <p className="eyebrow">About Me</p>
            <h2 className="section-title">Building things that actually work</h2>
            <p style={{ fontSize: 16, color: "#475569", lineHeight: 1.82, marginBottom: 18 }}>
              I&apos;m a Full Stack Developer and Tech Lead with <strong style={{ color: "#0f172a" }}>2+ years</strong> of hands-on
              experience building production-grade web applications. I work across the stack — from crafting
              pixel-perfect frontends to architecting backend APIs and database schemas.
            </p>
            <p style={{ fontSize: 16, color: "#475569", lineHeight: 1.82, marginBottom: 28 }}>
              Currently at <strong style={{ color: "#0d9488" }}>Neural Info Solutions</strong> as Tech Lead on an HRMS platform
              (Laravel + MySQL). Previously shipped the entire frontend for{" "}
              <a href="https://eventstan.ae/" target="_blank" rel="noopener noreferrer" style={{ color: "#0d9488", fontWeight: 600, textDecoration: "none" }}>Eventstan.ae</a>
              {" "}— User, Vendor & Admin portals in Next.js. Also an{" "}
              <strong style={{ color: "#0f172a" }}>MCA student</strong> at Mangalayatan University.
            </p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {["Tech Lead", "Full Stack", "MVC Architecture", "Agile / Scrum", "MCA Student", "REST APIs"].map(t => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
          </div>

          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 20 }}>
              {[
                { n: "2+",  l: "Years Experience" },
                { n: "3",   l: "Live Projects" },
                { n: "2",   l: "Companies" },
                { n: "10+", l: "Technologies" },
              ].map(s => (
                <div key={s.l} className="stat-box">
                  <span className="stat-number">{s.n}</span>
                  <span className="stat-label">{s.l}</span>
                </div>
              ))}
            </div>

            {/* Education */}
            <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 20, marginBottom: 14 }}>
              <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#0d9488", marginBottom: 12 }}>Education</p>
              {[
                { deg: "MCA — Computer Science", inst: "Mangalayatan University", year: "2025–2027" },
                { deg: "BCA", inst: "Dr. Virendra Swaroop Institute (CSJM)", year: "2022–2025" },
              ].map((e, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "10px 0", borderBottom: i === 0 ? "1px solid #f1f5f9" : "none" }}>
                  <div>
                    <p style={{ fontSize: 14, fontWeight: 700, color: "#0f172a" }}>{e.deg}</p>
                    <p style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>{e.inst}</p>
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#0d9488", background: "#ccfbf1", padding: "3px 10px", borderRadius: 100, whiteSpace: "nowrap" }}>{e.year}</span>
                </div>
              ))}
            </div>

            {/* Current */}
            <div style={{ background: "#f0fdfa", border: "1px solid #99f6e4", borderLeft: "4px solid #0d9488", borderRadius: "0 12px 12px 0", padding: "16px 18px" }}>
              <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#0d9488", marginBottom: 6 }}>Currently Building</p>
              <p style={{ fontSize: 14, fontWeight: 700, color: "#0f172a", marginBottom: 3 }}>HRMS — Neural Info Solutions</p>
              <p style={{ fontSize: 13, color: "#64748b" }}>Laravel · PHP · MySQL · REST APIs · Firebase Storage</p>
            </div>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){.about-grid{grid-template-columns:1fr!important;gap:40px!important;}}`}</style>
    </section>
  );
}
