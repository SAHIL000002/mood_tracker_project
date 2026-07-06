"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Brain, Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/#features", label: "Features" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? "rgba(3,7,18,0.85)" : "transparent",
      backdropFilter: scrolled ? "blur(24px)" : "none",
      WebkitBackdropFilter: scrolled ? "blur(24px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,255,255,0.08)" : "none",
      transition: "all 0.4s ease",
    }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px", height: "72px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>

        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "12px", textDecoration: "none" }}>
          <div style={{ width: "40px", height: "40px", borderRadius: "12px", background: "linear-gradient(135deg, #14b8a6, #7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 16px rgba(20,184,166,0.3)" }}>
            <Brain size={20} color="white" />
          </div>
          <span style={{ fontSize: "1.25rem", fontWeight: 900, color: "white", letterSpacing: "-0.02em" }}>MindTrack</span>
          <span style={{ fontSize: "0.65rem", fontWeight: 700, background: "linear-gradient(135deg, #fbbf24, #f97316)", color: "white", padding: "2px 8px", borderRadius: "100px", textTransform: "uppercase", letterSpacing: "0.05em" }}>AI</span>
        </Link>

        {/* Desktop Nav */}
        <ul style={{ display: "flex", listStyle: "none", gap: "4px", margin: 0, padding: 0 }} className="hide-mobile">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} style={{ display: "block", padding: "8px 16px", borderRadius: "10px", color: "rgba(203,213,225,0.9)", fontWeight: 500, fontSize: "0.9rem", textDecoration: "none", transition: "all 0.2s ease" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "white"; (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.08)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "rgba(203,213,225,0.9)"; (e.currentTarget as HTMLElement).style.background = "transparent"; }}
              >{l.label}</Link>
            </li>
          ))}
        </ul>

        {/* Auth Buttons */}
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }} className="hide-mobile">
          <Link href="/login" style={{ padding: "9px 20px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.15)", color: "white", fontWeight: 500, fontSize: "0.9rem", textDecoration: "none", transition: "all 0.2s ease", background: "transparent" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.08)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
          >Login</Link>
          <Link href="/signup" style={{ padding: "9px 20px", borderRadius: "10px", background: "linear-gradient(135deg, #14b8a6, #0d9488)", color: "white", fontWeight: 600, fontSize: "0.9rem", textDecoration: "none", boxShadow: "0 4px 16px rgba(20,184,166,0.3)", transition: "all 0.2s ease" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 24px rgba(20,184,166,0.4)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 16px rgba(20,184,166,0.3)"; }}
          >Sign Up</Link>
          <Link href="/emotion-detection" style={{ padding: "9px 20px", borderRadius: "10px", background: "linear-gradient(135deg, #7c3aed, #6d28d9)", color: "white", fontWeight: 600, fontSize: "0.9rem", textDecoration: "none", boxShadow: "0 4px 16px rgba(124,58,237,0.3)", transition: "all 0.2s ease" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
          >Live Demo</Link>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setOpen(!open)} style={{ display: "none", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px", padding: "8px", cursor: "pointer", color: "white" }} className="show-mobile">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div style={{ background: "rgba(3,7,18,0.95)", backdropFilter: "blur(24px)", borderTop: "1px solid rgba(255,255,255,0.08)", padding: "16px 24px 24px" }}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} style={{ display: "block", padding: "12px 0", color: "rgba(203,213,225,0.9)", fontWeight: 500, textDecoration: "none", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>{l.label}</Link>
          ))}
          <div style={{ display: "flex", gap: "10px", marginTop: "16px" }}>
            <Link href="/login" onClick={() => setOpen(false)} style={{ flex: 1, textAlign: "center", padding: "11px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.15)", color: "white", fontWeight: 500, fontSize: "0.9rem", textDecoration: "none" }}>Login</Link>
            <Link href="/signup" onClick={() => setOpen(false)} style={{ flex: 1, textAlign: "center", padding: "11px", borderRadius: "10px", background: "linear-gradient(135deg, #14b8a6, #0d9488)", color: "white", fontWeight: 600, fontSize: "0.9rem", textDecoration: "none" }}>Sign Up</Link>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hide-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
