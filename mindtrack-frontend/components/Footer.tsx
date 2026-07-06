import Link from "next/link";
import { Brain } from "lucide-react";

const cols = [
  { title: "Platform", links: ["Live Demo", "AI Features", "Model Training", "Technical Docs"] },
  { title: "Resources", links: ["Mental Health Tools", "Support Center", "API Docs", "Research Papers"] },
  { title: "Company", links: ["About Us", "Contact", "Privacy Policy", "Terms of Service"] },
];

export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid rgba(255,255,255,0.08)", marginTop: "40px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 24px 40px", display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "40px" }}>

        {/* Brand */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
            <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "linear-gradient(135deg, #14b8a6, #7c3aed)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Brain size={18} color="white" />
            </div>
            <span style={{ fontSize: "1.1rem", fontWeight: 900, color: "white" }}>MindTrack</span>
          </div>
          <p style={{ color: "rgba(148,163,184,0.7)", fontSize: "0.875rem", lineHeight: 1.7, marginBottom: "20px" }}>
            AI-powered emotion detection & mental health tracking. Empowering your wellness journey with cutting-edge technology.
          </p>
          <div style={{ display: "flex", gap: "10px" }}>
            {["🐦", "📷", "💼"].map((icon, i) => (
              <a key={i} href="#" style={{ width: "36px", height: "36px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", fontSize: "1rem", transition: "all 0.2s ease" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(20,184,166,0.15)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(20,184,166,0.3)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)"; }}
              >{icon}</a>
            ))}
          </div>
        </div>

        {/* Link Columns */}
        {cols.map((col) => (
          <div key={col.title}>
            <h4 style={{ color: "white", fontWeight: 700, fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "16px" }}>{col.title}</h4>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#" style={{ color: "rgba(148,163,184,0.7)", fontSize: "0.875rem", textDecoration: "none", transition: "color 0.2s ease" }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#2dd4bf"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "rgba(148,163,184,0.7)"; }}
                  >{l}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "20px 24px", textAlign: "center", color: "rgba(100,116,139,0.8)", fontSize: "0.8rem" }}>
        © 2025 MindTrack. All rights reserved. Built with ❤️ for Mental Health | Powered by TensorFlow & OpenCV
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer > div:first-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
