"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Play, Square, ArrowLeft, Camera } from "lucide-react";

const emotionEmojis: Record<string, string> = {
  Angry: "😠", Disgusted: "🤢", Fearful: "😨", Happy: "😊", Sad: "😢", Surprised: "😲", Neutral: "😐",
};

const emotionColors: Record<string, string> = {
  Happy: "#fbbf24", Sad: "#60a5fa", Angry: "#f87171", Surprised: "#a78bfa",
  Fearful: "#818cf8", Neutral: "#94a3b8", Disgusted: "#4ade80",
};

const suggestions: Record<string, { title: string; desc: string; activities: string[]; quote: string }> = {
  Happy: { title: "🌸 Maintain Your Joy", desc: "You're radiating positivity! Here are ways to sustain this beautiful energy:", activities: ["📝 Write in a gratitude journal", "🎵 Listen to uplifting music", "🌿 Practice mindful meditation", "📞 Share your joy with loved ones"], quote: '"Happiness is not something ready-made. It comes from your own actions." — Dalai Lama' },
  Sad: { title: "🌈 Lift Your Spirits", desc: "It's okay to feel sad. Here are gentle ways to nurture yourself:", activities: ["😂 Watch funny videos or comedy shows", "🚶 Take a gentle walk in nature", "☕ Enjoy a warm cup of tea", "📚 Read an inspiring book"], quote: '"Every storm runs out of rain. Every dark night turns into day." — Maya Angelou' },
  Angry: { title: "🧘 Channel Your Energy", desc: "Transform this powerful energy into positive action:", activities: ["🥊 Do physical exercise or boxing", "📝 Write your feelings in a journal", "🌬️ Practice deep breathing (4-7-8)", "🧘 Try progressive muscle relaxation"], quote: '"For every minute you remain angry, you give up sixty seconds of peace." — Emerson' },
  Fearful: { title: "💪 Build Your Courage", desc: "Fear is natural. Here's how to move through it with strength:", activities: ["🗣️ Talk to a trusted friend", "📋 Break down fears into smaller steps", "🧘 Practice grounding (5-4-3-2-1)", "💪 Recall past challenges you overcame"], quote: '"Courage is not the absence of fear, but action in spite of it." — Mark Twain' },
  Surprised: { title: "✨ Embrace the Unexpected", desc: "Surprise opens doors to new possibilities:", activities: ["📝 Journal about this moment", "🤔 Reflect on what this teaches you", "📞 Share with someone special", "🎯 Use this energy to try something new"], quote: '"Life is full of surprises, but never when you need one." — Calvin & Hobbes' },
  Disgusted: { title: "🌱 Reset and Refresh", desc: "Sometimes we need to cleanse our mental space:", activities: ["🚿 Take a refreshing shower", "🌿 Spend time in nature", "🧹 Organize your living space", "🎵 Listen to uplifting songs"], quote: '"Every moment is a fresh beginning." — T.S. Eliot' },
  Neutral: { title: "🎯 Ignite Your Passion", desc: "This calm state is perfect for new beginnings:", activities: ["📚 Learn something new online", "🎨 Start a creative project", "📞 Reconnect with an old friend", "🏃 Try a new physical activity"], quote: '"The way to get started is to quit talking and begin doing." — Walt Disney' },
};

type Reading = { time: string; emotion: string; confidence: number };

export default function EmotionDetectionPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<{ msg: string; type: "loading" | "success" | "error" }>({ msg: "Initializing camera...", type: "loading" });
  const [isDetecting, setIsDetecting] = useState(false);
  const [timeLeft, setTimeLeft] = useState(10);
  const [currentEmotion, setCurrentEmotion] = useState<{ emotion: string; confidence: number } | null>(null);
  const [readings, setReadings] = useState<Reading[]>([]);
  const [emotionCounts, setEmotionCounts] = useState<Record<string, number>>({});
  const [dominantEmotion, setDominantEmotion] = useState<string | null>(null);
  const detectionRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeLeftRef = useRef(10);
  const emotionCountsRef = useRef<Record<string, number>>({});

  useEffect(() => {
    initCamera();
    return () => {
      if (videoRef.current?.srcObject) (videoRef.current.srcObject as MediaStream).getTracks().forEach((t) => t.stop());
    };
  }, []);

  async function initCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480, facingMode: "user" } });
      if (videoRef.current) videoRef.current.srcObject = stream;
      setStatus({ msg: 'Camera ready! Click "Start Detection" to begin.', type: "success" });
    } catch {
      setStatus({ msg: "Error: Could not access camera. Please allow camera permissions.", type: "error" });
    }
  }

  async function predictEmotion() {
    if (!videoRef.current || !canvasRef.current) return null;
    const canvas = canvasRef.current;
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    canvas.getContext("2d")?.drawImage(videoRef.current, 0, 0);
    const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, "image/jpeg", 0.8));
    if (!blob) return null;
    const fd = new FormData();
    fd.append("frame", blob);
    try {
      const res = await fetch("http://localhost:5000/predict", { method: "POST", body: fd });
      if (res.ok) return await res.json();
    } catch { /* Flask not running */ }
    return null;
  }

  function stopDetection() {
    setIsDetecting(false);
    if (detectionRef.current) clearInterval(detectionRef.current);
    if (timerRef.current) clearInterval(timerRef.current);
    const counts = emotionCountsRef.current;
    if (Object.keys(counts).length > 0) {
      const dominant = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
      setDominantEmotion(dominant);
      setStatus({ msg: `Session complete! Dominant emotion: ${dominant} ${emotionEmojis[dominant]}`, type: "success" });
    }
  }

  function startDetection() {
    setReadings([]); setEmotionCounts({}); emotionCountsRef.current = {};
    setDominantEmotion(null); setCurrentEmotion(null); setIsDetecting(true);
    timeLeftRef.current = 10; setTimeLeft(10);
    setStatus({ msg: "Detecting emotions for 10 seconds...", type: "success" });

    detectionRef.current = setInterval(async () => {
      const result = await predictEmotion();
      if (result) {
        const { emotion, confidence } = result;
        setCurrentEmotion({ emotion, confidence });
        const time = new Date().toLocaleTimeString();
        setReadings((prev) => [{ time, emotion, confidence }, ...prev].slice(0, 20));
        emotionCountsRef.current[emotion] = (emotionCountsRef.current[emotion] || 0) + 1;
        setEmotionCounts({ ...emotionCountsRef.current });
      }
    }, 2000);

    timerRef.current = setInterval(() => {
      timeLeftRef.current -= 1;
      setTimeLeft(timeLeftRef.current);
      if (timeLeftRef.current <= 0) stopDetection();
    }, 1000);
  }

  const statusStyle = {
    loading: { background: "rgba(251,191,36,0.1)", border: "1px solid rgba(251,191,36,0.25)", color: "#fbbf24" },
    success: { background: "rgba(20,184,166,0.1)", border: "1px solid rgba(20,184,166,0.25)", color: "#2dd4bf" },
    error: { background: "rgba(248,113,113,0.1)", border: "1px solid rgba(248,113,113,0.25)", color: "#f87171" },
  };

  const total = Object.values(emotionCounts).reduce((a, b) => a + b, 0);
  const suggestion = dominantEmotion ? suggestions[dominantEmotion] : null;
  const domColor = dominantEmotion ? emotionColors[dominantEmotion] : "#2dd4bf";

  return (
    <div style={{ minHeight: "100vh", background: "#030712", padding: "24px", overflowX: "hidden" }}>
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: "-10%", left: "20%", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(20,184,166,0.08) 0%, transparent 70%)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", bottom: "10%", right: "15%", width: "350px", height: "350px", background: "radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 70%)", borderRadius: "50%" }} />
      </div>

      <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative" }}>
        <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "rgba(148,163,184,0.7)", textDecoration: "none", fontSize: "0.875rem", fontWeight: 500, marginBottom: "24px", transition: "color 0.2s" }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "white"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "rgba(148,163,184,0.7)"; }}
        >
          <ArrowLeft size={16} /> Back to Home
        </Link>

        {/* Header */}
        <div className="glass" style={{ borderRadius: "20px", padding: "36px", textAlign: "center", marginBottom: "20px", border: "1px solid rgba(255,255,255,0.1)" }}>
          <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 900, color: "white", marginBottom: "8px" }}>🎭 Real-Time Emotion Detection</h1>
          <p style={{ color: "rgba(148,163,184,0.8)" }}>AI-powered emotion recognition using your webcam</p>
        </div>

        {/* Status */}
        <div style={{ ...statusStyle[status.type], borderRadius: "12px", padding: "14px 18px", marginBottom: "20px", fontSize: "0.875rem", fontWeight: 500 }}>{status.msg}</div>

        <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: "20px" }}>

          {/* Camera Panel */}
          <div className="glass" style={{ borderRadius: "20px", padding: "24px", border: "1px solid rgba(255,255,255,0.1)" }}>
            <div style={{ position: "relative", borderRadius: "14px", overflow: "hidden", background: "rgba(0,0,0,0.5)", marginBottom: "20px" }}>
              <video ref={videoRef} autoPlay muted playsInline style={{ width: "100%", display: "block", borderRadius: "14px" }} />
              <canvas ref={canvasRef} style={{ display: "none" }} />
              {!isDetecting && (
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.3)" }}>
                  <Camera size={48} style={{ color: "rgba(255,255,255,0.2)" }} />
                </div>
              )}
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
              <button onClick={startDetection} disabled={isDetecting} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px 24px", borderRadius: "12px", background: isDetecting ? "rgba(20,184,166,0.3)" : "linear-gradient(135deg, #14b8a6, #0d9488)", color: "white", fontWeight: 600, fontSize: "0.9rem", border: "none", cursor: isDetecting ? "not-allowed" : "pointer", opacity: isDetecting ? 0.6 : 1, boxShadow: isDetecting ? "none" : "0 4px 16px rgba(20,184,166,0.3)", transition: "all 0.3s ease" }}>
                <Play size={17} /> Start Detection (10s)
              </button>
              <button onClick={stopDetection} disabled={!isDetecting} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px 20px", borderRadius: "12px", background: "rgba(248,113,113,0.1)", border: "1px solid rgba(248,113,113,0.25)", color: "#f87171", fontWeight: 600, fontSize: "0.9rem", cursor: !isDetecting ? "not-allowed" : "pointer", opacity: !isDetecting ? 0.4 : 1, transition: "all 0.3s ease" }}>
                <Square size={17} /> Stop
              </button>
              <div style={{ marginLeft: "auto", padding: "10px 18px", borderRadius: "10px", background: isDetecting ? "rgba(20,184,166,0.1)" : "rgba(255,255,255,0.04)", border: `1px solid ${isDetecting ? "rgba(20,184,166,0.3)" : "rgba(255,255,255,0.1)"}`, color: isDetecting ? "#2dd4bf" : "rgba(148,163,184,0.7)", fontWeight: 700, fontSize: "0.875rem" }}>
                {isDetecting ? `${timeLeft}s remaining` : "Ready"}
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

            {/* Current Emotion */}
            <div className="glass" style={{ borderRadius: "20px", padding: "28px", textAlign: "center", border: "1px solid rgba(255,255,255,0.1)" }}>
              <div style={{ fontSize: "3.5rem", marginBottom: "8px" }}>{currentEmotion ? emotionEmojis[currentEmotion.emotion] : "🎭"}</div>
              <div style={{ fontSize: "1.6rem", fontWeight: 900, color: currentEmotion ? emotionColors[currentEmotion.emotion] : "white", marginBottom: "6px" }}>{currentEmotion?.emotion ?? "Ready"}</div>
              <div style={{ color: "rgba(148,163,184,0.7)", fontSize: "0.875rem" }}>{currentEmotion ? `Confidence: ${(currentEmotion.confidence * 100).toFixed(1)}%` : 'Click "Start Detection" to begin'}</div>
            </div>

            {/* Distribution */}
            {total > 0 && (
              <div className="glass" style={{ borderRadius: "20px", padding: "20px", border: "1px solid rgba(255,255,255,0.1)" }}>
                <h3 style={{ color: "white", fontWeight: 700, fontSize: "0.875rem", marginBottom: "16px" }}>📊 Emotion Distribution</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {Object.entries(emotionCounts).sort((a, b) => b[1] - a[1]).map(([emotion, count]) => {
                    const pct = ((count / total) * 100).toFixed(0);
                    return (
                      <div key={emotion} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <span style={{ fontSize: "1.1rem" }}>{emotionEmojis[emotion]}</span>
                        <span style={{ color: "rgba(203,213,225,0.8)", fontSize: "0.8rem", width: "72px", fontWeight: 500 }}>{emotion}</span>
                        <div style={{ flex: 1, height: "6px", background: "rgba(255,255,255,0.08)", borderRadius: "3px", overflow: "hidden" }}>
                          <div style={{ height: "100%", width: `${pct}%`, background: `linear-gradient(90deg, ${emotionColors[emotion]}, ${emotionColors[emotion]}99)`, borderRadius: "3px", transition: "width 0.5s ease" }} />
                        </div>
                        <span style={{ color: "rgba(148,163,184,0.7)", fontSize: "0.75rem", width: "30px", textAlign: "right" }}>{pct}%</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Readings */}
            {readings.length > 0 && (
              <div className="glass" style={{ borderRadius: "20px", padding: "20px", border: "1px solid rgba(255,255,255,0.1)", maxHeight: "220px", overflowY: "auto" }}>
                <h3 style={{ color: "white", fontWeight: 700, fontSize: "0.875rem", marginBottom: "12px" }}>📋 Readings</h3>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.8rem" }}>
                  <thead>
                    <tr style={{ color: "rgba(100,116,139,0.8)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                      <th style={{ textAlign: "left", paddingBottom: "8px", fontWeight: 600 }}>Time</th>
                      <th style={{ textAlign: "left", paddingBottom: "8px", fontWeight: 600 }}>Emotion</th>
                      <th style={{ textAlign: "right", paddingBottom: "8px", fontWeight: 600 }}>Conf.</th>
                    </tr>
                  </thead>
                  <tbody>
                    {readings.map((r, i) => (
                      <tr key={i} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                        <td style={{ padding: "7px 0", color: "rgba(100,116,139,0.8)" }}>{r.time}</td>
                        <td style={{ padding: "7px 0", color: "rgba(203,213,225,0.9)" }}>{emotionEmojis[r.emotion]} {r.emotion}</td>
                        <td style={{ padding: "7px 0", color: "#2dd4bf", textAlign: "right" }}>{(r.confidence * 100).toFixed(1)}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Suggestion */}
        {suggestion && dominantEmotion && (
          <div className="glass" style={{ marginTop: "20px", borderRadius: "24px", padding: "40px", border: `1px solid ${domColor}25`, background: `linear-gradient(135deg, ${domColor}08 0%, rgba(139,92,246,0.05) 100%)` }}>
            <h2 style={{ fontSize: "1.6rem", fontWeight: 900, color: "white", marginBottom: "8px" }}>{suggestion.title}</h2>
            <p style={{ color: "rgba(148,163,184,0.8)", marginBottom: "28px" }}>{suggestion.desc}</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
              <div>
                <h3 style={{ color: "white", fontWeight: 700, fontSize: "0.875rem", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "14px" }}>💡 Recommended Activities</h3>
                <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
                  {suggestion.activities.map((a) => (
                    <li key={a} className="glass" style={{ padding: "12px 16px", borderRadius: "12px", color: "rgba(203,213,225,0.9)", fontSize: "0.875rem", border: "1px solid rgba(255,255,255,0.08)", cursor: "default", transition: "all 0.2s ease" }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.06)"; (e.currentTarget as HTMLElement).style.transform = "translateX(4px)"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = ""; (e.currentTarget as HTMLElement).style.transform = "translateX(0)"; }}
                    >{a}</li>
                  ))}
                </ul>
              </div>
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <blockquote className="glass" style={{ padding: "20px", borderRadius: "16px", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(203,213,225,0.8)", fontStyle: "italic", fontSize: "0.9rem", lineHeight: 1.6 }}>{suggestion.quote}</blockquote>
                <div style={{ display: "flex", gap: "12px", marginTop: "16px" }}>
                  <button onClick={() => { const j = JSON.parse(localStorage.getItem("emotionJournal") || "[]"); j.push({ timestamp: new Date().toLocaleString(), emotion: dominantEmotion }); localStorage.setItem("emotionJournal", JSON.stringify(j)); alert("✅ Saved to journal!"); }} style={{ flex: 1, padding: "12px", borderRadius: "12px", background: "rgba(20,184,166,0.1)", border: "1px solid rgba(20,184,166,0.25)", color: "#2dd4bf", fontWeight: 600, fontSize: "0.875rem", cursor: "pointer", transition: "all 0.2s ease" }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(20,184,166,0.2)"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(20,184,166,0.1)"; }}
                  >📝 Save to Journal</button>
                  <button onClick={() => { navigator.clipboard?.writeText(`My dominant emotion: ${dominantEmotion} ${emotionEmojis[dominantEmotion]} — tracked with MindTrack AI`); alert("📋 Copied!"); }} style={{ flex: 1, padding: "12px", borderRadius: "12px", background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.25)", color: "#a78bfa", fontWeight: 600, fontSize: "0.875rem", cursor: "pointer", transition: "all 0.2s ease" }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(139,92,246,0.2)"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(139,92,246,0.1)"; }}
                  >📤 Share Result</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
