export default function Footer() {
  return (
    <footer className="footer">
      <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
        <div style={{ fontWeight: 800, fontSize: 18, letterSpacing: "-0.03em", color: "#0f172a" }}>
          <span style={{ color: "#0d9488" }}>S</span>neha Sahu
        </div>
        {/* <p style={{ fontSize: 13, color: "#94a3b8" }}>Built with Next.js · TypeScript · Tailwind CSS</p> */}
        <p style={{ fontSize: 13, color: "#94a3b8" }}>© {new Date().getFullYear()} Sneha Sahu. All rights reserved.</p>
      </div>
    </footer>
  );
}
