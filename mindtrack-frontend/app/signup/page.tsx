"use client";
import { useState } from "react";
import Link from "next/link";
import { Brain, Eye, EyeOff, Mail, Lock, User, ArrowRight } from "lucide-react";

function getStrength(p: string) {
  let s = 0;
  if (p.length >= 8) s++;
  if (/[a-z]/.test(p) && /[A-Z]/.test(p)) s++;
  if (/[0-9]/.test(p)) s++;
  if (/[^a-zA-Z0-9]/.test(p)) s++;
  return s;
}

const strengthMeta = [
  { label: "", color: "" },
  { label: "Weak", color: "#f87171" },
  { label: "Fair", color: "#fbbf24" },
  { label: "Good", color: "#60a5fa" },
  { label: "Strong", color: "#4ade80" },
];

export default function SignupPage() {
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", password: "", confirm: "", terms: false });
  const strength = getStrength(form.password);
  const meta = strengthMeta[strength];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirm) { alert("Passwords do not match!"); return; }
    alert("Account created! Welcome to MindTrack.");
    window.location.href = "/";
  };

  return (
    <div style={{ minHeight: "100vh", background: "#030712", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", position: "relative", overflow: "hidden" }}>

      <div style={{ position: "fixed", inset: 0, pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: "-10%", right: "20%", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", bottom: "10%", left: "20%", width: "350px", height: "350px", background: "radial-gradient(circle, rgba(20,184,166,0.1) 0%, transparent 70%)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
      </div>

      <Link href="/" style={{ position: "absolute", top: "24px", left: "24px", color: "rgba(148,163,184,0.7)", textDecoration: "none", fontSize: "0.875rem", fontWeight: 500 }}>← Back to Home</Link>

      <div style={{ width: "100%", maxWidth: "480px", position: "relative" }}>

        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{ width: "64px", height: "64px", borderRadius: "18px", background: "linear-gradient(135deg, #7c3aed, #14b8a6)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", boxShadow: "0 8px 32px rgba(124,58,237,0.35)" }}>
            <Brain size={30} color="white" />
          </div>
          <h1 style={{ fontSize: "1.9rem", fontWeight: 900, color: "white", marginBottom: "8px" }}>Join MindTrack 🚀</h1>
          <p style={{ color: "rgba(148,163,184,0.8)", fontSize: "0.95rem" }}>Start your mental wellness journey today</p>
        </div>

        <div style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(30px)", WebkitBackdropFilter: "blur(30px)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "24px", padding: "36px", boxShadow: "0 24px 80px rgba(0,0,0,0.5)" }}>
          <form onSubmit={handleSubmit}>

            {/* Name Row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "18px" }}>
              {[{ id: "firstName", label: "First Name", placeholder: "John" }, { id: "lastName", label: "Last Name", placeholder: "Doe" }].map((f) => (
                <div key={f.id}>
                  <label style={{ display: "block", color: "rgba(203,213,225,0.9)", fontWeight: 600, fontSize: "0.82rem", marginBottom: "7px" }}>{f.label}</label>
                  <div style={{ position: "relative" }}>
                    <User size={15} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "rgba(100,116,139,0.8)" }} />
                    <input type="text" placeholder={f.placeholder} required value={form[f.id as "firstName" | "lastName"]} onChange={(e) => setForm({ ...form, [f.id]: e.target.value })} className="input-field" style={{ paddingLeft: "36px", fontSize: "0.875rem" }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Email */}
            <div style={{ marginBottom: "18px" }}>
              <label style={{ display: "block", color: "rgba(203,213,225,0.9)", fontWeight: 600, fontSize: "0.85rem", marginBottom: "8px" }}>Email Address</label>
              <div style={{ position: "relative" }}>
                <Mail size={17} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "rgba(100,116,139,0.8)" }} />
                <input type="email" placeholder="your.email@example.com" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-field" style={{ paddingLeft: "44px" }} />
              </div>
            </div>

            {/* Password */}
            <div style={{ marginBottom: "18px" }}>
              <label style={{ display: "block", color: "rgba(203,213,225,0.9)", fontWeight: 600, fontSize: "0.85rem", marginBottom: "8px" }}>Password</label>
              <div style={{ position: "relative" }}>
                <Lock size={17} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "rgba(100,116,139,0.8)" }} />
                <input type={showPass ? "text" : "password"} placeholder="Create a strong password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="input-field" style={{ paddingLeft: "44px", paddingRight: "44px" }} />
                <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "rgba(100,116,139,0.8)", display: "flex" }}>
                  {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
              {form.password && (
                <div style={{ marginTop: "8px" }}>
                  <div style={{ display: "flex", gap: "4px", marginBottom: "4px" }}>
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} style={{ flex: 1, height: "3px", borderRadius: "2px", background: i <= strength ? meta.color : "rgba(255,255,255,0.1)", transition: "all 0.3s ease" }} />
                    ))}
                  </div>
                  <span style={{ fontSize: "0.75rem", color: meta.color }}>{meta.label} password</span>
                </div>
              )}
            </div>

            {/* Confirm */}
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", color: "rgba(203,213,225,0.9)", fontWeight: 600, fontSize: "0.85rem", marginBottom: "8px" }}>Confirm Password</label>
              <div style={{ position: "relative" }}>
                <Lock size={17} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "rgba(100,116,139,0.8)" }} />
                <input type="password" placeholder="Re-enter your password" required value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} className="input-field" style={{ paddingLeft: "44px" }} />
              </div>
            </div>

            {/* Terms */}
            <label style={{ display: "flex", alignItems: "flex-start", gap: "10px", cursor: "pointer", marginBottom: "24px" }}>
              <input type="checkbox" required checked={form.terms} onChange={(e) => setForm({ ...form, terms: e.target.checked })} style={{ width: "16px", height: "16px", marginTop: "2px", accentColor: "#14b8a6", flexShrink: 0 }} />
              <span style={{ color: "rgba(148,163,184,0.8)", fontSize: "0.85rem", lineHeight: 1.5 }}>
                I agree to the <a href="#" style={{ color: "#2dd4bf", fontWeight: 600, textDecoration: "none" }}>Terms of Service</a> and <a href="#" style={{ color: "#2dd4bf", fontWeight: 600, textDecoration: "none" }}>Privacy Policy</a>
              </span>
            </label>

            <button type="submit" style={{ width: "100%", padding: "14px", borderRadius: "12px", background: "linear-gradient(135deg, #7c3aed, #14b8a6)", color: "white", fontWeight: 700, fontSize: "1rem", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", boxShadow: "0 8px 24px rgba(124,58,237,0.35)", transition: "all 0.3s ease" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
            >
              Create Account <ArrowRight size={18} />
            </button>
          </form>

          <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "24px 0" }}>
            <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.08)" }} />
            <span style={{ color: "rgba(100,116,139,0.8)", fontSize: "0.8rem" }}>Or sign up with</span>
            <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.08)" }} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px", marginBottom: "24px" }}>
            {[{ icon: "🔍", label: "Google" }, { icon: "📘", label: "Facebook" }, { icon: "🍎", label: "Apple" }].map((s) => (
              <button key={s.label} style={{ padding: "11px", borderRadius: "10px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", cursor: "pointer", color: "rgba(203,213,225,0.8)", fontSize: "0.8rem", fontWeight: 500, display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", transition: "all 0.2s ease" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.08)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)"; }}
              >
                <span style={{ fontSize: "1.1rem" }}>{s.icon}</span> {s.label}
              </button>
            ))}
          </div>

          <p style={{ textAlign: "center", color: "rgba(148,163,184,0.7)", fontSize: "0.875rem" }}>
            Already have an account?{" "}
            <Link href="/login" style={{ color: "#2dd4bf", fontWeight: 700, textDecoration: "none" }}>Login here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
