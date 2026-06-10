"use client";
export default function Hero() {
  return (
    <section id="hero" style={{ minHeight: "100vh", display: "flex", alignItems: "center", paddingTop: 68, background: "linear-gradient(150deg, #f0fdfa 0%, #ffffff 55%)" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 64, alignItems: "center" }} className="hero-grid">

          {/* LEFT */}
          <div>
            <div className="fade-up" style={{ marginBottom: 22 }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 16px", background: "#ccfbf1", color: "#0f766e", borderRadius: 100, fontSize: 13, fontWeight: 700 }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#0d9488", display: "inline-block", animation: "blink 2s infinite" }} />
                Open to Opportunities
              </span>
            </div>

            <h1 className="fade-up d1" style={{ fontSize: "clamp(38px, 5.5vw, 64px)", fontWeight: 800, color: "#0f172a", letterSpacing: "-0.04em", lineHeight: 1.08, marginBottom: 14 }}>
              Hi, I&apos;m{" "}
              <span style={{ color: "#0d9488" }}>Sneha Sahu</span>
            </h1>

            <div className="fade-up d2" style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
              <span style={{ fontSize: 18, fontWeight: 700, color: "#0f172a" }}>Full Stack Developer</span>
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#0d9488" }} />
              <span style={{ fontSize: 18, fontWeight: 600, color: "#0d9488" }}>Tech Lead</span>
            </div>

            <p className="fade-up d2" style={{ fontSize: 17, color: "#475569", lineHeight: 1.78, maxWidth: 500, marginBottom: 36 }}>
              2+ years building scalable web apps — from e-commerce to HRMS. Proficient in{" "}
              <strong style={{ color: "#0f172a" }}>Next.js, React</strong>,{" "}
              <strong style={{ color: "#0f172a" }}>PHP/Laravel</strong> & REST APIs. Currently
              leading at <strong style={{ color: "#0d9488" }}>Neural Info Solutions</strong>.
            </p>

            <div className="fade-up d3" style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 36 }}>
              <a href="#projects" className="btn-primary">
                View Projects
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </a>
              <a href="#contact" className="btn-outline">Get In Touch</a>
            </div>

            {/* Socials */}
            <div className="fade-up d4" style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {[
                { label: "GitHub", href: "https://github.com/Sneha-web1", icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg> },
                { label: "LinkedIn", href: "https://www.linkedin.com/in/sneha-sahu-839954262/", icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg> },
                { label: "GitLab", href: "https://gitlab.com/Sneha-web1", icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22.65 14.39L12 22.13 1.35 14.39a.84.84 0 01-.3-.94l1.22-3.78 2.44-7.51A.42.42 0 014.82 2a.43.43 0 01.58 0 .42.42 0 01.11.18l2.44 7.49h8.1l2.44-7.51A.42.42 0 0118.6 2a.43.43 0 01.58 0 .42.42 0 01.11.18l2.44 7.51L23 13.45a.84.84 0 01-.35.94z"/></svg> },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: 7, padding: "8px 16px", background: "#fff", border: "1.5px solid #e2e8f0", borderRadius: 100, fontSize: 13, fontWeight: 600, color: "#475569", textDecoration: "none", transition: "all 0.2s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "#0d9488"; (e.currentTarget as HTMLAnchorElement).style.color = "#0d9488"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "#e2e8f0"; (e.currentTarget as HTMLAnchorElement).style.color = "#475569"; }}>
                  {s.icon}{s.label}
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT — Avatar */}
          <div className="avatar-wrap fade-up d3">
            <div className="avatar-ring">SS</div>
            <div className="avatar-badge">
              <span className="avatar-badge-dot" />
              <div>
                <div className="avatar-badge-text">Available for hire</div>
                <div style={{ fontSize: 11, color: "#64748b" }}>Kanpur, India</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }
        @media(max-width:768px){
          .hero-grid{grid-template-columns:1fr!important;}
          .avatar-wrap{display:none!important;}
        }
      `}</style>
    </section>
  );
}
