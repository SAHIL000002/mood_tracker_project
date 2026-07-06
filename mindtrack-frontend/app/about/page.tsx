import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Zap, Shield, Cpu, Eye, Target, Heart } from "lucide-react";

const team = [
  { name: "Alex Johnson", role: "CEO & Co-Founder", bio: "AI researcher with 10+ years in ML and computer vision. PhD from MIT.", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face" },
  { name: "Sarah Chen", role: "CTO & Co-Founder", bio: "Full-stack developer and AI engineer specializing in deep learning architectures.", img: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face" },
  { name: "Michael Rodriguez", role: "Lead Data Scientist", bio: "Expert in computer vision and facial recognition with extensive emotion analysis experience.", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face" },
];

const mission = [
  { icon: Eye, title: "Vision", desc: "A world where technology understands and responds to human emotions with unprecedented accuracy.", color: "#2dd4bf", bg: "rgba(20,184,166,0.1)" },
  { icon: Target, title: "Mission", desc: "Developing cutting-edge AI solutions that recognize and interpret human emotions in real-time.", color: "#a78bfa", bg: "rgba(139,92,246,0.1)" },
  { icon: Heart, title: "Values", desc: "Privacy, accuracy, innovation, and ethical AI development guide every decision we make.", color: "#f472b6", bg: "rgba(244,114,182,0.1)" },
];

const techFeatures = [
  { icon: Zap, title: "Real-time Processing", desc: "Instant emotion recognition with 70%+ accuracy at 30 FPS" },
  { icon: Shield, title: "Privacy First", desc: "All processing happens locally, no data leaves your device" },
  { icon: Cpu, title: "Advanced AI", desc: "Powered by TensorFlow and custom CNN neural networks" },
];

const stats = [
  { number: "70%+", label: "Accuracy Rate", icon: "🎯" },
  { number: "35K+", label: "Training Images", icon: "🖼️" },
  { number: "7", label: "Emotions Detected", icon: "🎭" },
  { number: "30", label: "FPS Processing", icon: "⚡" },
];

export default function AboutPage() {
  return (
    <div style={{ minHeight: "100vh", background: "#030712", overflowX: "hidden" }}>
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: "-10%", left: "20%", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(20,184,166,0.1) 0%, transparent 70%)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", bottom: "20%", right: "15%", width: "350px", height: "350px", background: "radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
      </div>

      <Navbar />

      {/* Hero */}
      <section style={{ paddingTop: "140px", paddingBottom: "80px", padding: "140px 24px 80px", textAlign: "center", position: "relative" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          <div className="section-badge" style={{ marginBottom: "24px" }}>About MindTrack</div>
          <h1 style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 900, color: "white", lineHeight: 1.1, marginBottom: "20px" }}>
            Revolutionizing{" "}
            <span className="gradient-text">Emotion Recognition</span>
          </h1>
          <p style={{ color: "rgba(148,163,184,0.8)", fontSize: "1.15rem", lineHeight: 1.7 }}>
            We&apos;re pioneering the future of AI-powered emotion detection, making technology more human and empathetic.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: "0 24px 80px", position: "relative" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "20px" }}>
          {stats.map((s) => (
            <div key={s.label} className="glass card-hover" style={{ borderRadius: "20px", padding: "28px 20px", textAlign: "center" }}>
              <div style={{ fontSize: "2rem", marginBottom: "8px" }}>{s.icon}</div>
              <div className="gradient-text" style={{ fontSize: "2.2rem", fontWeight: 900, lineHeight: 1, marginBottom: "8px" }}>{s.number}</div>
              <div style={{ color: "rgba(148,163,184,0.7)", fontSize: "0.85rem", fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section style={{ padding: "0 24px 80px", position: "relative" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <div className="section-badge" style={{ marginBottom: "16px" }}>Our Purpose</div>
            <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 900, color: "white", marginBottom: "12px" }}>Our Mission</h2>
            <p style={{ color: "rgba(148,163,184,0.7)", fontSize: "1rem" }}>Bridging the gap between human emotions and artificial intelligence</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
            {mission.map((m) => (
              <div key={m.title} className="glass card-hover" style={{ borderRadius: "20px", padding: "32px" }}>
                <div style={{ width: "56px", height: "56px", background: m.bg, borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px", border: `1px solid ${m.color}25` }}>
                  <m.icon size={28} style={{ color: m.color }} />
                </div>
                <h3 style={{ color: "white", fontWeight: 700, fontSize: "1.15rem", marginBottom: "12px" }}>{m.title}</h3>
                <p style={{ color: "rgba(148,163,184,0.8)", lineHeight: 1.6, fontSize: "0.9rem" }}>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={{ padding: "0 24px 80px", position: "relative" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <div className="section-badge" style={{ marginBottom: "16px" }}>The Team</div>
            <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 900, color: "white" }}>Meet Our Team</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
            {team.map((member) => (
              <div key={member.name} className="glass card-hover" style={{ borderRadius: "20px", overflow: "hidden" }}>
                <div style={{ position: "relative", overflow: "hidden" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={member.img} alt={member.name} style={{ width: "100%", height: "220px", objectFit: "cover", display: "block", transition: "transform 0.5s ease" }} />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(3,7,18,0.8) 0%, transparent 60%)" }} />
                </div>
                <div style={{ padding: "24px" }}>
                  <h3 style={{ color: "white", fontWeight: 700, fontSize: "1.1rem", marginBottom: "4px" }}>{member.name}</h3>
                  <p style={{ color: "#2dd4bf", fontSize: "0.85rem", fontWeight: 600, marginBottom: "12px" }}>{member.role}</p>
                  <p style={{ color: "rgba(148,163,184,0.8)", fontSize: "0.875rem", lineHeight: 1.6 }}>{member.bio}</p>
                  <div style={{ display: "flex", gap: "8px", marginTop: "16px" }}>
                    {["💼", "🐦", "💻"].map((icon, i) => (
                      <a key={i} href="#" style={{ width: "32px", height: "32px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", fontSize: "0.9rem" }}>{icon}</a>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech */}
      <section style={{ padding: "0 24px 80px", position: "relative" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <div className="glass" style={{ borderRadius: "28px", padding: "60px 48px", position: "relative", overflow: "hidden", background: "linear-gradient(135deg, rgba(20,184,166,0.06) 0%, rgba(139,92,246,0.06) 100%)", border: "1px solid rgba(20,184,166,0.15)" }}>
            <div style={{ position: "absolute", top: "-60px", left: "-60px", width: "200px", height: "200px", background: "radial-gradient(circle, rgba(20,184,166,0.12) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px", alignItems: "center", position: "relative" }}>
              <div>
                <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)", fontWeight: 900, color: "white", marginBottom: "16px" }}>Cutting-Edge Technology</h2>
                <p style={{ color: "rgba(148,163,184,0.8)", marginBottom: "32px", lineHeight: 1.7 }}>Our emotion detection system leverages state-of-the-art deep learning models trained on thousands of facial expressions.</p>
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  {techFeatures.map((f) => (
                    <div key={f.title} style={{ display: "flex", alignItems: "flex-start", gap: "16px" }}>
                      <div style={{ width: "40px", height: "40px", background: "rgba(20,184,166,0.1)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <f.icon size={20} style={{ color: "#2dd4bf" }} />
                      </div>
                      <div>
                        <h4 style={{ color: "white", fontWeight: 600, marginBottom: "4px" }}>{f.title}</h4>
                        <p style={{ color: "rgba(148,163,184,0.7)", fontSize: "0.875rem" }}>{f.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px" }}>
                {["🧠", "👁️", "⚡", "🔒", "📊", "🎯"].map((emoji, i) => (
                  <div key={i} className="glass" style={{ aspectRatio: "1", borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.8rem", transition: "transform 0.2s ease", cursor: "default" }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1.1)"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
                  >{emoji}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
