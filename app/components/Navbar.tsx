"use client";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [menuOpen]);

  const links = [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  const handleSmoothScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    }
  };

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: scrolled ? "rgba(255,255,255,0.96)" : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? "1px solid #e2e8f0" : "none",
          transition: "all 0.3s ease",
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 68,
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 24px",
          }}
        >
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleSmoothScroll(e, "#hero")}
            style={{
              fontWeight: 800,
              fontSize: 20,
              color: "#0f172a",
              textDecoration: "none",
              letterSpacing: "-0.04em",
            }}
          >
            <span style={{ color: "#0d9488" }}>S</span>neha Sahu
          </a>

          {/* Desktop Navigation */}
          <div
            style={{ display: "flex", gap: 32, alignItems: "center" }}
            className="desk-nav"
          >
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleSmoothScroll(e, link.href)}
                className="nav-link"
              >
                {link.label}
              </a>
            ))}
            {/* <a
              href="/Sneha_Sahu_Resume.pdf"
              download
              className="btn-primary"
              style={{ padding: "9px 20px", fontSize: 13 }}
            >
              Resume ↓
            </a> */}
          </div>

          {/* Hamburger Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="mob-btn"
            style={{
              display: "none",
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#0f172a",
              padding: 6,
              zIndex: 101,
            }}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div
            style={{
              background: "#fff",
              borderTop: "1px solid #f1f5f9",
              padding: "8px 28px 20px",
              boxShadow: "0 10px 25px -5px rgba(0,0,0,0.05)",
            }}
          >
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleSmoothScroll(e, link.href)}
                style={{
                  display: "block",
                  padding: "12px 0",
                  fontWeight: 600,
                  fontSize: 16,
                  color: "#0f172a",
                  textDecoration: "none",
                  borderBottom: "1px solid #f8fafc",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#0d9488")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#0f172a")}
              >
                {link.label}
              </a>
            ))}
            {/* <a
              href="/Sneha_Sahu_Resume.pdf"
              download
              style={{
                display: "block",
                padding: "12px 0",
                marginTop: 8,
                fontWeight: 600,
                fontSize: 16,
                color: "#0d9488",
                textDecoration: "none",
                borderBottom: "1px solid #f8fafc",
              }}
            >
              Download Resume ↓
            </a> */}
          </div>
        )}
      </nav>

      <style jsx>{`
        .nav-link {
          text-decoration: none;
          color: #334155;
          font-weight: 500;
          font-size: 15px;
          transition: color 0.2s ease;
          position: relative;
        }

        .nav-link:hover {
          color: #0d9488;
        }

        .nav-link::after {
          content: "";
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: #0d9488;
          transition: width 0.2s ease;
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .btn-primary {
          background: #0d9488;
          color: white;
          border-radius: 9999px;
          text-decoration: none;
          font-weight: 600;
          transition: all 0.2s ease;
          display: inline-block;
        }

        .btn-primary:hover {
          background: #0f766e;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(13, 148, 136, 0.2);
        }

        .btn-primary:active {
          transform: translateY(0);
        }

        /* Mobile Styles */
        @media (max-width: 768px) {
          .desk-nav {
            display: none !important;
          }
          .mob-btn {
            display: flex !important;
            align-items: center;
            justify-content: center;
          }
        }

        /* Tablet Styles */
        @media (min-width: 769px) and (max-width: 1024px) {
          .desk-nav {
            gap: 24px !important;
          }
          .container {
            padding: 0 20px !important;
          }
        }
      `}</style>
    </>
  );
}
