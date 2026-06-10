const groups = [
  { cat: "Frontend", icon: "🎨", skills: ["React.js", "Next.js", "JavaScript", "jQuery", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "AJAX", "Material UI"] },
  { cat: "Backend", icon: "⚙️", skills: ["PHP", "Laravel", "Core PHP", "Blade", "Node.js", "REST APIs", "MVC Architecture"] },
  { cat: "Database & Storage", icon: "🗄️", skills: ["MySQL", "Eloquent ORM", "Firebase Storage", "MinIO"] },
  { cat: "Tools & Methodologies", icon: "🛠", skills: ["GitHub", "GitLab", "VS Code", "Postman", "Composer", "JIRA", "Agile", "Scrum"] },
];

const proficiency = [
  { skill: "React / Next.js",   pct: 90 },
  { skill: "PHP / Laravel",     pct: 85 },
  { skill: "JavaScript / jQuery", pct: 88 },
  { skill: "Tailwind / Bootstrap", pct: 90 },
  { skill: "MySQL",             pct: 80 },
  { skill: "REST API Integration", pct: 88 },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <p className="eyebrow" style={{ justifyContent: "center" }}>Skills</p>
          <h2 className="section-title" style={{ margin: "0 auto 14px" }}>Technical Toolkit</h2>
          <p className="section-sub" style={{ margin: "0 auto" }}>Technologies I use to build production-grade full stack applications.</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 20, marginBottom: 48 }}>
          {groups.map(g => (
            <div key={g.cat} className="card">
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
                <span style={{ width: 42, height: 42, background: "#f0fdfa", border: "1px solid #99f6e4", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{g.icon}</span>
                <h3 style={{ fontSize: 15, fontWeight: 800, color: "#0f172a" }}>{g.cat}</h3>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                {g.skills.map(s => <span key={s} className="skill-pill">{s}</span>)}
              </div>
            </div>
          ))}
        </div>

        {/* Proficiency */}
        <div style={{ background: "#f0fdfa", border: "1px solid #99f6e4", borderRadius: 18, padding: "36px 40px" }}>
          <h3 style={{ fontSize: 18, fontWeight: 800, color: "#0f172a", marginBottom: 28, textAlign: "center" }}>Proficiency breakdown</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 22 }}>
            {proficiency.map(({ skill, pct }) => (
              <div key={skill}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 600, color: "#0f172a", marginBottom: 8 }}>
                  <span>{skill}</span>
                  <span style={{ color: "#0d9488" }}>{pct}%</span>
                </div>
                <div style={{ height: 7, background: "#ccfbf1", borderRadius: 100, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${pct}%`, background: "#0d9488", borderRadius: 100 }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
