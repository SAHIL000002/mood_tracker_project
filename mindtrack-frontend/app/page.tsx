"use client";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Bot, Camera, Zap, BarChart3, Lock, Database, ArrowRight, Play, ChevronRight } from "lucide-react";

const emotions = [
  { emoji: "😊", label: "Happy", color: "#fbbf24" },
  { emoji: "😢", label: "Sad", color: "#60a5fa" },
  { emoji: "😠", label: "Angry", color: "#f87171" },
  { emoji: "😲", label: "Surprised", color: "#a78bfa" },
  { emoji: "😨", label: "Fearful", color: "#818cf8" },
  { emoji: "😐", label: "Neutral", color: "#94a3b8" },
  { emoji: "🤢", label: "Disgusted", color: "#4ade80" },
];

const features = [
  { icon: Bot, title: "Deep Learning Model", desc: "TensorFlow-powered CNN trained on 35,000+ facial expressions with 7 emotion categories", color: "#2dd4bf", bg: "rgba(20,184,166,0.1)" },
  { icon: Camera, title: "Multi-Emotion Detection", desc: "Detects Happy, Sad, Angry, Surprised, Fearful, Disgusted, and Neutral emotions in real-time", color: "#a78bfa", bg: "rgba(139,92,246,0.1)" },
  { icon: Zap, title: "Real-time Processing", desc: "Live webcam feed with instant emotion classification and confidence scoring at 30 FPS", color: "#fbbf24", bg: "rgba(251,191,36,0.1)" },
  { icon: BarChart3, title: "Mood Analytics", desc: "Track your emotional patterns over time with detailed charts and insights", color: "#60a5fa", bg: "rgba(96,165,250,0.1)" },
  { icon: Database, title: "FER2013 Dataset", desc: "Trained on industry-standard facial expression recognition dataset for maximum accuracy", color: "#f472b6", bg: "rgba(244,114,182,0.1)" },
  { icon: Lock, title: "Local Processing", desc: "Complete privacy — all AI computations happen on your device, no data uploaded", color: "#4ade80", bg: "rgba(74,222,128,0.1)" },
];

const stats = [
  { number: "35K+", label: "Training Images", icon: "🖼️" },
  { number: "7", label: "Emotion Classes", icon: "🎭" },
  { number: "70%+", label: "Model Accuracy", icon: "🎯" },
  { number: "30", label: "FPS Processing", icon: "⚡" },
];

const techStack = [
  { title: "📊 Model Architecture", items: ["Convolutional Neural Network (CNN)", "48×48 grayscale input images", "Multiple Conv2D + MaxPooling layers", "Dropout regularization"], accent: "#2dd4bf" },
  { title: "🛠️ Technology Stack", items: ["TensorFlow/Keras for deep learning", "OpenCV for computer vision", "Flask for web application", "NumPy for numerical computations"], accent: "#a78bfa" },
  { title: "🎯 Performance Metrics", items: ["Training Accuracy: 70%+", "Real-time processing: 30 FPS", "Model size: Optimized for web", "Cross-platform compatibility"], accent: "#fbbf24" },
];

export default function Home() {
  return (
    <div style={{ minHeight: "100vh", background: "#030712", position: "relative", overflowX: "hidden" }}>

      {/* Animated Background */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{ position: "absolute", top: "-10%", left: "20%", width: "500px", height: "500px", background: "radial-gradient(circle, rgba(20,184,166,0.12) 0%, transparent 70%)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", top: "30%", right: "10%", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", bottom: "10%", left: "30%", width: "350px", height: "350px", background: "radial-gradient(circle, rgba(251,191,36,0.07) 0%, transparent 70%)", borderRadius: "50%" }} />
        {/* Grid pattern */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
      </div>

      <Navbar />

      {/* ===== HERO ===== */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "120px 24px 80px", zIndex: 1 }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>

          {/* Badge */}
          <div className="section-badge" style={{ marginBottom: "32px" }}>
            <span style={{ width: "8px", height: "8px", background: "#2dd4bf", borderRadius: "50%", display: "inline-block", animation: "pulse 2s infinite" }} />
            AI-Powered Emotion Detection Platform
          </div>

          {/* Heading */}
          <h1 style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)", fontWeight: 900, color: "white", lineHeight: 1.1, marginBottom: "24px", letterSpacing: "-0.02em" }}>
            Understand Your{" "}
            <span className="gradient-text">Emotions</span>
            <br />
            <span style={{ color: "rgba(255,255,255,0.7)", fontWeight: 300 }}>with the power of</span>{" "}
            <span style={{ color: "white" }}>AI</span>
          </h1>

          <p style={{ fontSize: "1.2rem", color: "rgba(148,163,184,0.9)", maxWidth: "600px", margin: "0 auto 48px", lineHeight: 1.7 }}>
            Real-time emotion recognition using advanced deep learning. Track your mental wellness journey with intelligent mood analysis powered by TensorFlow & OpenCV.
          </p>

          {/* Emotion Pills */}
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px", marginBottom: "48px" }}>
            {emotions.map((e, i) => (
              <div
                key={e.label}
                className="glass"
                style={{
                  padding: "10px 20px",
                  borderRadius: "100px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  cursor: "default",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  animation: `float ${3 + i * 0.3}s ease-in-out infinite`,
                  animationDelay: `${i * 0.2}s`,
                  borderColor: `${e.color}30`,
                }}
                onMouseEnter={(el) => { (el.currentTarget as HTMLElement).style.transform = "scale(1.08)"; (el.currentTarget as HTMLElement).style.boxShadow = `0 8px 24px ${e.color}30`; }}
                onMouseLeave={(el) => { (el.currentTarget as HTMLElement).style.transform = "scale(1)"; (el.currentTarget as HTMLElement).style.boxShadow = "none"; }}
              >
                <span style={{ fontSize: "1.3rem" }}>{e.emoji}</span>
                <span style={{ fontSize: "0.85rem", fontWeight: 600, color: e.color }}>{e.label}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "center" }}>
            <Link href="/emotion-detection" className="btn-primary" style={{ fontSize: "1.05rem" }}>
              <Play size={20} />
              Start AI Detection
              <ArrowRight size={18} />
            </Link>
            <Link href="/signup" className="btn-ghost" style={{ fontSize: "1.05rem" }}>
              Get Started Free
              <ChevronRight size={18} />
            </Link>
          </div>

          {/* Trust badges */}
          <div style={{ marginTop: "48px", display: "flex", justifyContent: "center", gap: "32px", flexWrap: "wrap" }}>
            {["🔒 Privacy First", "⚡ Real-time AI", "🆓 Free to Use"].map((badge) => (
              <span key={badge} style={{ color: "rgba(148,163,184,0.6)", fontSize: "0.85rem", fontWeight: 500 }}>{badge}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section style={{ position: "relative", padding: "0 24px 100px", zIndex: 1 }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "20px" }}>
          {stats.map((s) => (
            <div
              key={s.label}
              className="glass card-hover"
              style={{ borderRadius: "20px", padding: "28px 20px", textAlign: "center" }}
            >
              <div style={{ fontSize: "2rem", marginBottom: "8px" }}>{s.icon}</div>
              <div className="gradient-text" style={{ fontSize: "2.5rem", fontWeight: 900, lineHeight: 1, marginBottom: "8px" }}>{s.number}</div>
              <div style={{ color: "rgba(148,163,184,0.8)", fontSize: "0.85rem", fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section id="features" style={{ position: "relative", padding: "0 24px 100px", zIndex: 1 }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <div className="section-badge" style={{ marginBottom: "20px" }}>Features</div>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900, color: "white", marginBottom: "16px" }}>Advanced AI Technology</h2>
            <p style={{ color: "rgba(148,163,184,0.8)", fontSize: "1.1rem", maxWidth: "500px", margin: "0 auto" }}>Cutting-edge deep learning meets real-time emotion analysis</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "24px" }}>
            {features.map((f) => (
              <div
                key={f.title}
                className="glass card-hover"
                style={{ borderRadius: "20px", padding: "28px" }}
              >
                <div style={{ width: "52px", height: "52px", background: f.bg, borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px", border: `1px solid ${f.color}25` }}>
                  <f.icon size={26} style={{ color: f.color }} />
                </div>
                <h3 style={{ color: "white", fontWeight: 700, fontSize: "1.1rem", marginBottom: "10px" }}>{f.title}</h3>
                <p style={{ color: "rgba(148,163,184,0.8)", fontSize: "0.9rem", lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TECH SPECS ===== */}
      <section style={{ position: "relative", padding: "0 24px 100px", zIndex: 1 }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <div className="section-badge" style={{ marginBottom: "20px" }}>Under the Hood</div>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900, color: "white" }}>Technical Specifications</h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
            {techStack.map((t) => (
              <div
                key={t.title}
                className="glass card-hover"
                style={{ borderRadius: "20px", padding: "28px", borderLeft: `3px solid ${t.accent}` }}
              >
                <h3 style={{ color: "white", fontWeight: 700, fontSize: "1.05rem", marginBottom: "20px" }}>{t.title}</h3>
                <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
                  {t.items.map((item) => (
                    <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: "10px", color: "rgba(148,163,184,0.85)", fontSize: "0.9rem" }}>
                      <span style={{ color: t.accent, fontWeight: 700, marginTop: "1px", flexShrink: 0 }}>✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section style={{ position: "relative", padding: "0 24px 100px", zIndex: 1 }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div
            className="glass"
            style={{
              borderRadius: "28px",
              padding: "72px 48px",
              textAlign: "center",
              position: "relative",
              overflow: "hidden",
              background: "linear-gradient(135deg, rgba(20,184,166,0.08) 0%, rgba(139,92,246,0.08) 100%)",
              border: "1px solid rgba(20,184,166,0.2)",
            }}
          >
            {/* Glow orbs inside card */}
            <div style={{ position: "absolute", top: "-50px", left: "-50px", width: "200px", height: "200px", background: "radial-gradient(circle, rgba(20,184,166,0.15) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
            <div style={{ position: "absolute", bottom: "-50px", right: "-50px", width: "200px", height: "200px", background: "radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />

            <div style={{ position: "relative" }}>
              <div style={{ fontSize: "3rem", marginBottom: "16px" }}>🧠</div>
              <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 900, color: "white", marginBottom: "16px" }}>
                Ready to Understand Your Emotions?
              </h2>
              <p style={{ color: "rgba(148,163,184,0.8)", fontSize: "1.1rem", marginBottom: "36px", maxWidth: "500px", margin: "0 auto 36px" }}>
                Start your free AI emotion detection session now. No signup required.
              </p>
              <Link href="/emotion-detection" className="btn-primary" style={{ fontSize: "1.1rem", padding: "16px 40px" }}>
                <Play size={22} />
                Launch Live Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
