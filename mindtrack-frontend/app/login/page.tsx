"use client";
import { useState } from "react";
import Link from "next/link";
import { Brain, Eye, EyeOff, Mail, Lock, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ email: "", password: "", remember: false });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Login successful! Welcome back to MindTrack.");
    window.location.href = "/";
  };

  return (
    <div style={{ minHeight: "100vh", background: "#030712", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", position: "relative", overflow: "hidden" }}>

      {/* Background */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: "-10%", left: "20%", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(20,184,166,0.12) 0%, transparent 70%)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", bottom: "10%", right: "20%", width: "350px", height: "350px", background: "radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
      </div>

      <Link href="/" style={{ position: "absolute", top: "24px", left: "24px", color: "rgba(148,163,184,0.7)", textDecoration: "none", fontSize: "0.875rem", fontWeight: 500, display: "flex", alignItems: "center", gap: "6px", transition: "color 0.2s" }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "white"; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "rgba(148,163,184,0.7)"; }}
      >← Back to Home</Link>

      <div style={{ width: "100%", maxWidth: "440px", position: "relative" }}>

        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{ width: "64px", height: "64px", borderRadius: "18px", background: "linear-gradient(135deg, #14b8a6, #7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", boxShadow: "0 8px 32px rgba(20,184,166,0.35)" }}>
            <Brain size={30} color="white" />
          </div>
          <h1 style={{ fontSize: "1.9rem", fontWeight: 900, color: "white", marginBottom: "8px" }}>Welcome Back 👋</h1>
          <p style={{ color: "rgba(148,163,184,0.8)", fontSize: "0.95rem" }}>Login to continue your wellness journey</p>
        </div>

        {/* Card */}
        <div style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(30px)", WebkitBackdropFilter: "blur(30px)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "24px", padding: "36px", boxShadow: "0 24px 80px rgba(0,0,0,0.5)" }}>
          <form onSubmit={handleSubmit}>

            {/* Email */}
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", color: "rgba(203,213,225,0.9)", fontWeight: 600, fontSize: "0.85rem", marginBottom: "8px" }}>Email Address</label>
              <div style={{ position: "relative" }}>
                <Mail size={17} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "rgba(100,116,139,0.8)" }} />
                <input
                  type="email"
                  placeholder="your.email@example.com"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="input-field"
                  style={{ paddingLeft: "44px" }}
                />
              </div>
            </div>

            {/* Password */}
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", color: "rgba(203,213,225,0.9)", fontWeight: 600, fontSize: "0.85rem", marginBottom: "8px" }}>Password</label>
              <div style={{ position: "relative" }}>
                <Lock size={17} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "rgba(100,116,139,0.8)" }} />
                <input
                  type={showPass ? "text" : "password"}
                  placeholder="Enter your password"
                  required
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="input-field"
                  style={{ paddingLeft: "44px", paddingRight: "44px" }}
                />
                <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "rgba(100,116,139,0.8)", display: "flex" }}>
                  {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {/* Options */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
              <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                <input type="checkbox" checked={form.remember} onChange={(e) => setForm({ ...form, remember: e.target.checked })} style={{ width: "16px", height: "16px", accentColor: "#14b8a6" }} />
                <span style={{ color: "rgba(148,163,184,0.8)", fontSize: "0.875rem" }}>Remember me</span>
              </label>
              <a href="#" style={{ color: "#2dd4bf", fontSize: "0.875rem", fontWeight: 600, textDecoration: "none" }}>Forgot Password?</a>
            </div>

            {/* Submit */}
            <button type="submit" style={{ width: "100%", padding: "14px", borderRadius: "12px", background: "linear-gradient(135deg, #14b8a6, #0d9488)", color: "white", fontWeight: 700, fontSize: "1rem", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", boxShadow: "0 8px 24px rgba(20,184,166,0.35)", transition: "all 0.3s ease" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 32px rgba(20,184,166,0.5)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 24px rgba(20,184,166,0.35)"; }}
            >
              Login to MindTrack <ArrowRight size={18} />
            </button>
          </form>

          {/* Divider */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "24px 0" }}>
            <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.08)" }} />
            <span style={{ color: "rgba(100,116,139,0.8)", fontSize: "0.8rem" }}>Or continue with</span>
            <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.08)" }} />
          </div>

          {/* Social */}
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
            Don&apos;t have an account?{" "}
            <Link href="/signup" style={{ color: "#2dd4bf", fontWeight: 700, textDecoration: "none" }}>Sign up here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
