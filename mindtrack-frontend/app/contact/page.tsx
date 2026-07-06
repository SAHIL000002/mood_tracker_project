"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const info = [
  { icon: Mail, title: "Email Us", value: "hello@mindtrack.ai", sub: "We reply within 24 hours", color: "#2dd4bf", bg: "rgba(20,184,166,0.1)" },
  { icon: Phone, title: "Call Us", value: "+1 (555) 123-4567", sub: "Mon-Fri, 9am-6pm EST", color: "#a78bfa", bg: "rgba(139,92,246,0.1)" },
  { icon: MapPin, title: "Visit Us", value: "San Francisco, CA", sub: "123 AI Boulevard, Suite 400", color: "#fbbf24", bg: "rgba(251,191,36,0.1)" },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div style={{ minHeight: "100vh", background: "#030712", overflowX: "hidden" }}>
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: "-10%", right: "25%", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(20,184,166,0.1) 0%, transparent 70%)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", bottom: "15%", left: "20%", width: "350px", height: "350px", background: "radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
      </div>

      <Navbar />

      {/* Hero */}
      <section style={{ paddingTop: "140px", paddingBottom: "60px", padding: "140px 24px 60px", textAlign: "center", position: "relative" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <div className="section-badge" style={{ marginBottom: "24px" }}>Get In Touch</div>
          <h1 style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", fontWeight: 900, color: "white", marginBottom: "16px" }}>
            Contact <span className="gradient-text">Us</span>
          </h1>
          <p style={{ color: "rgba(148,163,184,0.8)", fontSize: "1.1rem" }}>Have questions? We&apos;d love to hear from you.</p>
        </div>
      </section>

      <section style={{ padding: "0 24px 80px", position: "relative" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

          {/* Info Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "20px", marginBottom: "48px" }}>
            {info.map((item) => (
              <div key={item.title} className="glass card-hover" style={{ borderRadius: "20px", padding: "28px", textAlign: "center" }}>
                <div style={{ width: "52px", height: "52px", background: item.bg, borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", border: `1px solid ${item.color}25` }}>
                  <item.icon size={24} style={{ color: item.color }} />
                </div>
                <h3 style={{ color: "white", fontWeight: 700, marginBottom: "6px" }}>{item.title}</h3>
                <p style={{ color: "white", fontWeight: 600, fontSize: "0.9rem", marginBottom: "4px" }}>{item.value}</p>
                <p style={{ color: "rgba(100,116,139,0.8)", fontSize: "0.8rem" }}>{item.sub}</p>
              </div>
            ))}
          </div>

          {/* Form */}
          <div style={{ maxWidth: "640px", margin: "0 auto" }}>
            <div className="glass" style={{ borderRadius: "24px", padding: "40px", border: "1px solid rgba(255,255,255,0.1)" }}>
              <h2 style={{ color: "white", fontWeight: 900, fontSize: "1.5rem", marginBottom: "28px" }}>Send a Message</h2>

              {sent && (
                <div style={{ marginBottom: "24px", padding: "14px 18px", borderRadius: "12px", background: "rgba(20,184,166,0.1)", border: "1px solid rgba(20,184,166,0.25)", color: "#2dd4bf", fontSize: "0.875rem", fontWeight: 500 }}>
                  ✅ Message sent successfully! We&apos;ll get back to you soon.
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
                  <div>
                    <label style={{ display: "block", color: "rgba(203,213,225,0.9)", fontWeight: 600, fontSize: "0.85rem", marginBottom: "8px" }}>Your Name</label>
                    <input type="text" placeholder="John Doe" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" />
                  </div>
                  <div>
                    <label style={{ display: "block", color: "rgba(203,213,225,0.9)", fontWeight: 600, fontSize: "0.85rem", marginBottom: "8px" }}>Email Address</label>
                    <input type="email" placeholder="your@email.com" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-field" />
                  </div>
                </div>

                <div style={{ marginBottom: "16px" }}>
                  <label style={{ display: "block", color: "rgba(203,213,225,0.9)", fontWeight: 600, fontSize: "0.85rem", marginBottom: "8px" }}>Subject</label>
                  <input type="text" placeholder="How can we help?" required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="input-field" />
                </div>

                <div style={{ marginBottom: "24px" }}>
                  <label style={{ display: "block", color: "rgba(203,213,225,0.9)", fontWeight: 600, fontSize: "0.85rem", marginBottom: "8px" }}>Message</label>
                  <textarea rows={5} placeholder="Tell us more about your inquiry..." required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="input-field" style={{ resize: "none" }} />
                </div>

                <button type="submit" style={{ width: "100%", padding: "14px", borderRadius: "12px", background: "linear-gradient(135deg, #14b8a6, #0d9488)", color: "white", fontWeight: 700, fontSize: "1rem", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", boxShadow: "0 8px 24px rgba(20,184,166,0.35)", transition: "all 0.3s ease" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
                >
                  <Send size={18} /> Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
