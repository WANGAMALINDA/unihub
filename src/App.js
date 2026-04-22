import { useState, useEffect, useRef } from "react";

// ─── GLOBAL STYLES ───────────────────────────────────────────────────────────
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&family=JetBrains+Mono:wght@400;500&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --ink: #0f0e17;
      --paper: #fffbf5;
      --cream: #f5efe6;
      --sage: #3d6b4f;
      --sage-light: #6aab7f;
      --gold: #c8922a;
      --gold-light: #f0b84b;
      --rust: #c0392b;
      --sky: #2e7db5;
      --sky-light: #5ba4d4;
      --lavender: #7c6fcd;
      --border: #e0d6ca;
      --muted: #8a8078;
      --radius: 12px;
      --shadow: 0 4px 24px rgba(15,14,23,0.08);
      --shadow-lg: 0 12px 48px rgba(15,14,23,0.14);
    }

    html, body { height: 100%; font-family: 'DM Sans', sans-serif; background: var(--paper); color: var(--ink); }

    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: var(--cream); }
    ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }

    .syne { font-family: 'Syne', sans-serif; }
    .mono { font-family: 'JetBrains Mono', monospace; }

    @keyframes fadeIn { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.5; } }
    @keyframes spin { to { transform: rotate(360deg); } }
    @keyframes countdown { from { stroke-dashoffset: 0; } to { stroke-dashoffset: 283; } }
    @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
    @keyframes pop { 0% { transform: scale(1); } 50% { transform: scale(1.08); } 100% { transform: scale(1); } }

    .fade-in { animation: fadeIn 0.4s ease both; }
    .fade-in-2 { animation: fadeIn 0.4s 0.1s ease both; }
    .fade-in-3 { animation: fadeIn 0.4s 0.2s ease both; }
    .fade-in-4 { animation: fadeIn 0.4s 0.3s ease both; }
  `}</style>
);

// ─── ICONS ───────────────────────────────────────────────────────────────────
const Icon = ({ name, size = 20, color = "currentColor" }) => {
  const icons = {
    study: <><rect x="3" y="3" width="18" height="18" rx="3" stroke={color} strokeWidth="1.8" fill="none"/><line x1="8" y1="8" x2="16" y2="8" stroke={color} strokeWidth="1.8" strokeLinecap="round"/><line x1="8" y1="12" x2="16" y2="12" stroke={color} strokeWidth="1.8" strokeLinecap="round"/><line x1="8" y1="16" x2="12" y2="16" stroke={color} strokeWidth="1.8" strokeLinecap="round"/></>,
    news: <><path d="M4 4h16v14a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" stroke={color} strokeWidth="1.8" fill="none"/><line x1="8" y1="9" x2="16" y2="9" stroke={color} strokeWidth="1.8" strokeLinecap="round"/><line x1="8" y1="13" x2="13" y2="13" stroke={color} strokeWidth="1.8" strokeLinecap="round"/></>,
    quiz: <><circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8" fill="none"/><path d="M9.5 9a2.5 2.5 0 015 .5c0 1.5-2.5 2-2.5 4" stroke={color} strokeWidth="1.8" strokeLinecap="round"/><circle cx="12" cy="17" r="0.8" fill={color}/></>,
    map: <><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke={color} strokeWidth="1.8" fill="none"/><circle cx="12" cy="9" r="2.5" stroke={color} strokeWidth="1.8" fill="none"/></>,
    community: <><circle cx="9" cy="7" r="3" stroke={color} strokeWidth="1.8" fill="none"/><circle cx="16" cy="7" r="2" stroke={color} strokeWidth="1.8" fill="none"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke={color} strokeWidth="1.8" fill="none" strokeLinecap="round"/><path d="M17 14c1.7.3 3 1.9 3 3.8" stroke={color} strokeWidth="1.8" fill="none" strokeLinecap="round"/></>,
    focus: <><circle cx="12" cy="12" r="3" fill={color}/><circle cx="12" cy="12" r="7" stroke={color} strokeWidth="1.8" fill="none"/><circle cx="12" cy="12" r="11" stroke={color} strokeWidth="1.4" fill="none" strokeOpacity="0.3"/></>,
    flash: <><polygon points="13,2 3,14 12,14 11,22 21,10 12,10 13,2" stroke={color} strokeWidth="1.8" fill="none" strokeLinejoin="round"/></>,
    vote: <><rect x="3" y="10" width="4" height="10" rx="1" stroke={color} strokeWidth="1.8" fill="none"/><rect x="10" y="6" width="4" height="14" rx="1" stroke={color} strokeWidth="1.8" fill="none"/><rect x="17" y="13" width="4" height="7" rx="1" stroke={color} strokeWidth="1.8" fill="none"/></>,
    lost: <><circle cx="11" cy="11" r="8" stroke={color} strokeWidth="1.8" fill="none"/><line x1="21" y1="21" x2="16.65" y2="16.65" stroke={color} strokeWidth="1.8" strokeLinecap="round"/></>,
    home: <><path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" stroke={color} strokeWidth="1.8" fill="none"/><rect x="9" y="14" width="6" height="7" rx="1" stroke={color} strokeWidth="1.8" fill="none"/></>,
    bell: <><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" stroke={color} strokeWidth="1.8" fill="none"/><path d="M13.73 21a2 2 0 01-3.46 0" stroke={color} strokeWidth="1.8" fill="none" strokeLinecap="round"/></>,
    check: <><polyline points="20,6 9,17 4,12" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></>,
    x: <><line x1="18" y1="6" x2="6" y2="18" stroke={color} strokeWidth="2" strokeLinecap="round"/><line x1="6" y1="6" x2="18" y2="18" stroke={color} strokeWidth="2" strokeLinecap="round"/></>,
    arrow: <><line x1="5" y1="12" x2="19" y2="12" stroke={color} strokeWidth="2" strokeLinecap="round"/><polyline points="12,5 19,12 12,19" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></>,
    plus: <><line x1="12" y1="5" x2="12" y2="19" stroke={color} strokeWidth="2" strokeLinecap="round"/><line x1="5" y1="12" x2="19" y2="12" stroke={color} strokeWidth="2" strokeLinecap="round"/></>,
    star: <><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2" stroke={color} strokeWidth="1.8" fill="none" strokeLinejoin="round"/></>,
    bus: <><rect x="2" y="6" width="20" height="12" rx="3" stroke={color} strokeWidth="1.8" fill="none"/><line x1="2" y1="11" x2="22" y2="11" stroke={color} strokeWidth="1.5"/><circle cx="7" cy="20" r="1.5" stroke={color} strokeWidth="1.5" fill="none"/><circle cx="17" cy="20" r="1.5" stroke={color} strokeWidth="1.5" fill="none"/></>,
    wrench: <><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" stroke={color} strokeWidth="1.8" fill="none"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {icons[name] || null}
    </svg>
  );
};

// ─── NAV ─────────────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { id: "home", label: "Home", icon: "home" },
  { id: "study", label: "Study", icon: "study" },
  { id: "news", label: "Campus News", icon: "news" },
  { id: "learn", label: "Learn", icon: "quiz" },
  { id: "survival", label: "Survival Hub", icon: "map" },
  { id: "community", label: "Community", icon: "community" },
];

// ─── HOMEPAGE ────────────────────────────────────────────────────────────────
const HomePage = ({ setPage }) => {
  const features = [
    { id: "study", icon: "focus", color: "var(--sage)", bg: "#e8f4ec", label: "Study Sessions", desc: "Focus mode, Pomodoro timer & session tracking" },
    { id: "news", icon: "news", color: "var(--sky)", bg: "#e3f0f9", label: "Campus News", desc: "Articles, announcements & activity polls" },
    { id: "learn", icon: "flash", color: "var(--gold)", bg: "#fdf3e0", label: "Learn & Quiz", desc: "Flashcards, quizzes & AI-powered questions" },
    { id: "survival", icon: "map", color: "var(--rust)", bg: "#fce8e6", label: "Survival Hub", desc: "Navigate town, landmarks & local guide" },
    { id: "community", icon: "community", color: "var(--lavender)", bg: "#ede9fa", label: "Community Board", desc: "Accommodation, transport, lost & found" },
  ];
  const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const day = new Date().toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });

  return (
    <div style={{ padding: "0 0 48px" }}>
      {/* Hero */}
      <div style={{ background: "var(--ink)", color: "#fff", padding: "56px 32px 48px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 80% 50%, #3d6b4f33 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, #c8922a22 0%, transparent 50%)" }} />
        <div style={{ position: "relative", maxWidth: 720, margin: "0 auto" }}>
          <div className="fade-in" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#ffffff18", border: "1px solid #ffffff25", borderRadius: 99, padding: "6px 14px", marginBottom: 20 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--sage-light)", animation: "pulse 2s infinite" }} />
            <span className="mono" style={{ fontSize: 12, color: "#ffffffcc" }}>{time} · {day}</span>
          </div>
          <h1 className="syne fade-in-2" style={{ fontSize: "clamp(2rem,5vw,3.2rem)", fontWeight: 800, lineHeight: 1.1, marginBottom: 16 }}>
            Your Campus,<br /><span style={{ color: "var(--gold-light)" }}>All in One Place.</span>
          </h1>
          <p className="fade-in-3" style={{ fontSize: 17, color: "#ffffffaa", maxWidth: 480, lineHeight: 1.7, marginBottom: 32 }}>
            Study smarter, stay informed, learn faster, navigate confidently, and connect with your campus community.
          </p>
          <div className="fade-in-4" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button onClick={() => setPage("study")} style={{ background: "var(--sage)", color: "#fff", border: "none", borderRadius: 8, padding: "12px 24px", fontFamily: "Syne", fontWeight: 600, fontSize: 15, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
              <Icon name="focus" size={18} /> Start Studying
            </button>
            <button onClick={() => setPage("learn")} style={{ background: "transparent", color: "#fff", border: "1px solid #ffffff40", borderRadius: 8, padding: "12px 24px", fontFamily: "Syne", fontWeight: 600, fontSize: 15, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
              <Icon name="flash" size={18} /> Quick Quiz
            </button>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "40px 24px 0" }}>
        <h2 className="syne" style={{ fontSize: 22, fontWeight: 700, marginBottom: 24, color: "var(--ink)" }}>Everything you need</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
          {features.map((f, i) => (
            <button key={f.id} onClick={() => setPage(f.id)} className={`fade-in-${Math.min(i + 2, 4)}`}
              style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: var_radius, padding: "24px 20px", cursor: "pointer", textAlign: "left", transition: "all 0.2s", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "var(--shadow)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.04)"; }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: f.bg, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
                <Icon name={f.icon} size={22} color={f.color} />
              </div>
              <div className="syne" style={{ fontWeight: 700, fontSize: 15, marginBottom: 6, color: "var(--ink)" }}>{f.label}</div>
              <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.5 }}>{f.desc}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const var_radius = "var(--radius)";

// ─── STUDY HUB ───────────────────────────────────────────────────────────────
const StudyHub = () => {
  const [mode, setMode] = useState("dashboard"); // dashboard | focus
  const [subject, setSubject] = useState("");
  const [timerMode, setTimerMode] = useState("pomodoro"); // pomodoro | short | custom
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState([
    { subject: "Mathematics", duration: 50, date: "Today" },
    { subject: "Chemistry", duration: 25, date: "Yesterday" },
    { subject: "Economics", duration: 75, date: "Mon" },
  ]);
  const [focusMode, setFocusMode] = useState(false);
  const [notes, setNotes] = useState("");
  const intervalRef = useRef(null);
  const totalSecs = timerMode === "pomodoro" ? 25 * 60 : timerMode === "short" ? 5 * 60 : 45 * 60;

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) { clearInterval(intervalRef.current); setRunning(false); return 0; }
          return t - 1;
        });
      }, 1000);
    } else clearInterval(intervalRef.current);
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const fmt = s => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  const progress = ((totalSecs - timeLeft) / totalSecs) * 283;
  const circumference = 283;

  const startSession = () => {
    if (!subject.trim()) return;
    setMode("focus");
    setTimeLeft(totalSecs);
    setRunning(true);
  };

  const endSession = () => {
    setRunning(false);
    if (subject.trim()) setSessions(s => [{ subject, duration: Math.round((totalSecs - timeLeft) / 60), date: "Today" }, ...s]);
    setMode("dashboard");
    setTimeLeft(totalSecs);
    setFocusMode(false);
  };

  if (focusMode && mode === "focus") return (
    <div style={{ position: "fixed", inset: 0, background: "#0f0e17", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", zIndex: 999, color: "#fff" }}>
      <div className="mono" style={{ fontSize: 13, color: "#ffffff55", marginBottom: 8, letterSpacing: 3 }}>DEEP FOCUS · {subject.toUpperCase()}</div>
      <svg width="220" height="220" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="45" fill="none" stroke="#ffffff0f" strokeWidth="3" />
        <circle cx="50" cy="50" r="45" fill="none" stroke="var(--sage-light)" strokeWidth="3"
          strokeDasharray={circumference} strokeDashoffset={circumference - progress}
          strokeLinecap="round" transform="rotate(-90 50 50)" style={{ transition: "stroke-dashoffset 1s linear" }} />
      </svg>
      <div className="syne" style={{ fontSize: "4rem", fontWeight: 800, marginTop: -170, marginBottom: 100, letterSpacing: -2 }}>{fmt(timeLeft)}</div>
      <div style={{ display: "flex", gap: 12 }}>
        <button onClick={() => setRunning(r => !r)} style={{ background: running ? "#ffffff18" : "var(--sage)", border: "1px solid #ffffff30", color: "#fff", borderRadius: 8, padding: "12px 28px", fontFamily: "Syne", fontWeight: 600, cursor: "pointer" }}>{running ? "Pause" : "Resume"}</button>
        <button onClick={() => setFocusMode(false)} style={{ background: "transparent", border: "1px solid #ffffff30", color: "#ffffffaa", borderRadius: 8, padding: "12px 20px", fontFamily: "Syne", cursor: "pointer" }}>Exit Focus</button>
        <button onClick={endSession} style={{ background: "var(--rust)", border: "none", color: "#fff", borderRadius: 8, padding: "12px 20px", fontFamily: "Syne", fontWeight: 600, cursor: "pointer" }}>End Session</button>
      </div>
    </div>
  );

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "32px 24px" }}>
      <h2 className="syne fade-in" style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>Study Hub</h2>
      <p className="fade-in" style={{ color: "var(--muted)", marginBottom: 32, fontSize: 14 }}>Focused sessions, Pomodoro timers, and session tracking.</p>

      {mode === "dashboard" ? (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          {/* New Session Card */}
          <div className="fade-in" style={{ gridColumn: "1/-1", background: "#fff", border: "1px solid var(--border)", borderRadius: 16, padding: 28 }}>
            <h3 className="syne" style={{ fontWeight: 700, marginBottom: 20 }}>New Study Session</h3>
            <div style={{ display: "flex", gap: 12, marginBottom: 16, flexWrap: "wrap" }}>
              {["pomodoro", "short", "custom"].map(m => (
                <button key={m} onClick={() => { setTimerMode(m); setTimeLeft(m === "pomodoro" ? 25*60 : m === "short" ? 5*60 : 45*60); }}
                  style={{ padding: "8px 18px", borderRadius: 99, border: timerMode === m ? "2px solid var(--sage)" : "1.5px solid var(--border)", background: timerMode === m ? "#e8f4ec" : "#fff", color: timerMode === m ? "var(--sage)" : "var(--muted)", fontFamily: "Syne", fontWeight: 600, fontSize: 13, cursor: "pointer" }}>
                  {m === "pomodoro" ? "🍅 Pomodoro 25m" : m === "short" ? "☕ Short 5m" : "⚡ Long 45m"}
                </button>
              ))}
            </div>
            <input value={subject} onChange={e => setSubject(e.target.value)} placeholder="What are you studying? e.g. Calculus, History..."
              style={{ width: "100%", border: "1.5px solid var(--border)", borderRadius: 10, padding: "12px 16px", fontFamily: "DM Sans", fontSize: 15, marginBottom: 14, outline: "none" }} />
            <textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Session notes (optional)..."
              rows={3} style={{ width: "100%", border: "1.5px solid var(--border)", borderRadius: 10, padding: "12px 16px", fontFamily: "DM Sans", fontSize: 14, marginBottom: 16, outline: "none", resize: "none" }} />
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={startSession} style={{ flex: 1, background: "var(--sage)", color: "#fff", border: "none", borderRadius: 10, padding: "13px", fontFamily: "Syne", fontWeight: 700, fontSize: 15, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                <Icon name="focus" size={18} /> Start Session
              </button>
              <button onClick={() => { startSession(); setTimeout(() => setFocusMode(true), 50); }}
                style={{ background: "var(--ink)", color: "#fff", border: "none", borderRadius: 10, padding: "13px 20px", fontFamily: "Syne", fontWeight: 600, fontSize: 14, cursor: "pointer" }}>
                🎯 Deep Focus
              </button>
            </div>
          </div>

          {/* Sessions History */}
          <div className="fade-in-2" style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: 16, padding: 24 }}>
            <h3 className="syne" style={{ fontWeight: 700, marginBottom: 16, fontSize: 16 }}>Recent Sessions</h3>
            {sessions.map((s, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: i < sessions.length - 1 ? "1px solid var(--border)" : "none" }}>
                <div>
                  <div style={{ fontWeight: 500, fontSize: 14 }}>{s.subject}</div>
                  <div style={{ fontSize: 12, color: "var(--muted)" }}>{s.date}</div>
                </div>
                <div className="mono" style={{ fontSize: 13, color: "var(--sage)", fontWeight: 600 }}>{s.duration}m</div>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="fade-in-3" style={{ background: "var(--ink)", color: "#fff", borderRadius: 16, padding: 24 }}>
            <h3 className="syne" style={{ fontWeight: 700, marginBottom: 16, fontSize: 16 }}>This Week</h3>
            {[["Total Study Time", "2h 30m"], ["Sessions Completed", "3"], ["Best Subject", "Economics"], ["Streak", "3 days 🔥"]].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #ffffff15" }}>
                <span style={{ fontSize: 13, color: "#ffffffaa" }}>{k}</span>
                <span className="mono" style={{ fontSize: 13, color: "var(--gold-light)" }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        // In-session view
        <div className="fade-in" style={{ textAlign: "center" }}>
          <div style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: 20, padding: "48px 32px", maxWidth: 420, margin: "0 auto" }}>
            <div className="mono" style={{ fontSize: 12, color: "var(--muted)", letterSpacing: 3, marginBottom: 8 }}>{subject.toUpperCase()}</div>
            <svg width="200" height="200" viewBox="0 0 100 100" style={{ display: "block", margin: "0 auto" }}>
              <circle cx="50" cy="50" r="45" fill="none" stroke="var(--cream)" strokeWidth="4" />
              <circle cx="50" cy="50" r="45" fill="none" stroke="var(--sage)" strokeWidth="4"
                strokeDasharray={circumference} strokeDashoffset={circumference - progress}
                strokeLinecap="round" transform="rotate(-90 50 50)" style={{ transition: "stroke-dashoffset 1s linear" }} />
            </svg>
            <div className="syne" style={{ fontSize: "3.5rem", fontWeight: 800, marginTop: -155, marginBottom: 110, color: "var(--ink)" }}>{fmt(timeLeft)}</div>
            <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
              <button onClick={() => setRunning(r => !r)} style={{ background: running ? "var(--cream)" : "var(--sage)", color: running ? "var(--ink)" : "#fff", border: "1.5px solid var(--border)", borderRadius: 10, padding: "11px 24px", fontFamily: "Syne", fontWeight: 700, cursor: "pointer" }}>{running ? "Pause" : "Resume"}</button>
              <button onClick={() => setFocusMode(true)} style={{ background: "var(--ink)", color: "#fff", border: "none", borderRadius: 10, padding: "11px 20px", fontFamily: "Syne", fontWeight: 600, cursor: "pointer" }}>🎯 Focus Mode</button>
              <button onClick={endSession} style={{ background: "var(--rust)", color: "#fff", border: "none", borderRadius: 10, padding: "11px 18px", fontFamily: "Syne", fontWeight: 600, cursor: "pointer" }}>End</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── CAMPUS NEWS ─────────────────────────────────────────────────────────────
const CampusNews = () => {
  const [activeTab, setActiveTab] = useState("news");
  const [votes, setVotes] = useState({ hiking: 34, movie: 28, karaoke: 19, cleanup: 15 });
  const [voted, setVoted] = useState(null);

  const articles = [
    { tag: "Academic", tagColor: "var(--sage)", title: "Registration for Semester 2 Opens Monday", summary: "Students are reminded that course registration for the upcoming semester opens this Monday at 8AM. Make sure your financial clearance is done.", author: "Student Affairs", time: "2h ago", reading: "2 min" },
    { tag: "Events", tagColor: "var(--gold)", title: "Annual Cultural Night Returns This Friday", summary: "The much-anticipated Cultural Night is back. Come celebrate diversity with food, performances, and exhibitions from students across all faculties.", author: "SRC Events", time: "5h ago", reading: "3 min" },
    { tag: "Sports", tagColor: "var(--rust)", title: "Football Team Wins Regional Championship", summary: "Our university football team claimed victory at the regional championship, defeating rival institutions with a stunning 3-1 final score.", author: "Sports Desk", time: "1d ago", reading: "2 min" },
    { tag: "Campus", tagColor: "var(--lavender)", title: "Library Extended Hours During Exams", summary: "The main library will be open 24/7 during the upcoming examination period. Bring your student card for after-hours access.", author: "Library Services", time: "2d ago", reading: "1 min" },
  ];

  const activities = [
    { id: "hiking", label: "Campus Nature Hike 🌿", key: "hiking" },
    { id: "movie", label: "Outdoor Movie Night 🎬", key: "movie" },
    { id: "karaoke", label: "Campus Karaoke Night 🎤", key: "karaoke" },
    { id: "cleanup", label: "Community Clean-Up Day ♻️", key: "cleanup" },
  ];

  const total = Object.values(votes).reduce((a, b) => a + b, 0);

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "32px 24px" }}>
      <h2 className="syne fade-in" style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>Campus News</h2>
      <p className="fade-in" style={{ color: "var(--muted)", marginBottom: 24, fontSize: 14 }}>Stay informed and have your say.</p>

      <div className="fade-in" style={{ display: "flex", gap: 4, background: "var(--cream)", borderRadius: 10, padding: 4, marginBottom: 28, width: "fit-content" }}>
        {[["news", "📰 News"], ["vote", "🗳️ Vote"]].map(([t, l]) => (
          <button key={t} onClick={() => setActiveTab(t)}
            style={{ padding: "8px 20px", borderRadius: 8, border: "none", fontFamily: "Syne", fontWeight: 600, fontSize: 14, cursor: "pointer", background: activeTab === t ? "#fff" : "transparent", color: activeTab === t ? "var(--ink)" : "var(--muted)", boxShadow: activeTab === t ? "0 1px 4px rgba(0,0,0,0.1)" : "none", transition: "all 0.2s" }}>
            {l}
          </button>
        ))}
      </div>

      {activeTab === "news" ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {articles.map((a, i) => (
            <div key={i} className={`fade-in`} style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: 14, padding: "22px 24px", cursor: "pointer", transition: "box-shadow 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "var(--shadow)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", gap: 8, marginBottom: 10, alignItems: "center" }}>
                    <span style={{ background: a.tagColor + "22", color: a.tagColor, borderRadius: 99, padding: "3px 10px", fontSize: 11, fontFamily: "Syne", fontWeight: 700 }}>{a.tag}</span>
                    <span style={{ fontSize: 12, color: "var(--muted)" }}>{a.time} · {a.reading} read</span>
                  </div>
                  <h3 className="syne" style={{ fontWeight: 700, fontSize: 16, marginBottom: 8, lineHeight: 1.3 }}>{a.title}</h3>
                  <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.6 }}>{a.summary}</p>
                  <div style={{ marginTop: 10, fontSize: 12, color: "var(--muted)", fontWeight: 500 }}>By {a.author}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="fade-in" style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: 16, padding: "28px 24px" }}>
          <h3 className="syne" style={{ fontWeight: 700, fontSize: 18, marginBottom: 6 }}>Next Campus Activity Poll</h3>
          <p style={{ fontSize: 14, color: "var(--muted)", marginBottom: 24 }}>Which activity should SRC organize next month? Vote below!</p>
          {activities.map(a => {
            const pct = Math.round((votes[a.key] / total) * 100);
            const isVoted = voted === a.key;
            return (
              <div key={a.key} style={{ marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontWeight: 500, fontSize: 14 }}>{a.label}</span>
                  <span className="mono" style={{ fontSize: 13, color: "var(--muted)" }}>{pct}% ({votes[a.key]})</span>
                </div>
                <div style={{ height: 36, background: "var(--cream)", borderRadius: 8, overflow: "hidden", cursor: voted ? "default" : "pointer", position: "relative", border: isVoted ? "2px solid var(--sage)" : "2px solid transparent" }}
                  onClick={() => { if (!voted) { setVotes(v => ({ ...v, [a.key]: v[a.key] + 1 })); setVoted(a.key); } }}>
                  <div style={{ height: "100%", width: `${pct}%`, background: isVoted ? "var(--sage)" : "var(--border)", borderRadius: 6, transition: "width 0.6s ease" }} />
                  {!voted && <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", paddingLeft: 12, fontSize: 12, color: "var(--muted)", fontWeight: 500 }}>Click to vote</div>}
                </div>
              </div>
            );
          })}
          {voted && <div style={{ marginTop: 20, padding: "12px 16px", background: "#e8f4ec", borderRadius: 10, fontSize: 14, color: "var(--sage)", fontWeight: 500, display: "flex", alignItems: "center", gap: 8 }}>
            <Icon name="check" size={16} color="var(--sage)" /> Your vote has been counted! Results update in real-time.
          </div>}
        </div>
      )}
    </div>
  );
};

// ─── LEARN HUB (Quiz + Flashcards) ───────────────────────────────────────────
const LearnHub = () => {
  const [mode, setMode] = useState("home"); // home | flashcard | quiz
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [quizIdx, setQuizIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [subject, setSubject] = useState("Mathematics");

  const cards = [
    { q: "What is the derivative of sin(x)?", a: "cos(x)" },
    { q: "Define integration by parts.", a: "∫u dv = uv − ∫v du" },
    { q: "What is Euler's number e approximately equal to?", a: "≈ 2.71828" },
    { q: "What does the Fundamental Theorem of Calculus state?", a: "Differentiation and integration are inverse operations." },
    { q: "What is a matrix determinant?", a: "A scalar value computed from a square matrix that encodes certain properties." },
  ];

  const quizQ = [
    { q: "What is the square root of 144?", opts: ["10", "12", "14", "11"], ans: 1 },
    { q: "If f(x) = x², what is f'(x)?", opts: ["x", "2x", "x²", "2"], ans: 1 },
    { q: "What is 15% of 200?", opts: ["25", "30", "35", "20"], ans: 1 },
    { q: "Solve: 2x + 6 = 18", opts: ["x=4", "x=6", "x=8", "x=5"], ans: 1 },
    { q: "What is the area of a circle with radius 5?", opts: ["25π", "10π", "50π", "5π"], ans: 0 },
  ];

  const handleAnswer = (i) => {
    setSelected(i);
    if (i === quizQ[quizIdx].ans) setScore(s => s + 1);
    setTimeout(() => {
      if (quizIdx + 1 >= quizQ.length) setDone(true);
      else { setQuizIdx(q => q + 1); setSelected(null); }
    }, 900);
  };

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "32px 24px" }}>
      <h2 className="syne fade-in" style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>Learn Hub</h2>
      <p className="fade-in" style={{ color: "var(--muted)", marginBottom: 24, fontSize: 14 }}>Flashcards, quizzes, and AI-powered random questions.</p>

      {mode === "home" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {/* Flashcards */}
          <div className="fade-in" style={{ background: "linear-gradient(135deg, #c8922a11, #f0b84b22)", border: "1px solid #c8922a33", borderRadius: 16, padding: 28 }}>
            <div style={{ width: 48, height: 48, background: "#fdf3e0", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
              <Icon name="flash" size={24} color="var(--gold)" />
            </div>
            <h3 className="syne" style={{ fontWeight: 700, fontSize: 18, marginBottom: 8 }}>Flashcards</h3>
            <p style={{ fontSize: 14, color: "var(--muted)", marginBottom: 20, lineHeight: 1.6 }}>Flip through subject cards to memorize key concepts fast.</p>
            <button onClick={() => setMode("flashcard")} style={{ background: "var(--gold)", color: "#fff", border: "none", borderRadius: 10, padding: "10px 20px", fontFamily: "Syne", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
              Study Cards <Icon name="arrow" size={16} />
            </button>
          </div>

          {/* Quiz */}
          <div className="fade-in-2" style={{ background: "linear-gradient(135deg, #7c6fcd11, #7c6fcd22)", border: "1px solid #7c6fcd33", borderRadius: 16, padding: 28 }}>
            <div style={{ width: 48, height: 48, background: "#ede9fa", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
              <Icon name="quiz" size={24} color="var(--lavender)" />
            </div>
            <h3 className="syne" style={{ fontWeight: 700, fontSize: 18, marginBottom: 8 }}>Quick Quiz</h3>
            <p style={{ fontSize: 14, color: "var(--muted)", marginBottom: 20, lineHeight: 1.6 }}>Test your knowledge with timed multiple-choice questions.</p>
            <button onClick={() => { setMode("quiz"); setQuizIdx(0); setSelected(null); setScore(0); setDone(false); }}
              style={{ background: "var(--lavender)", color: "#fff", border: "none", borderRadius: 10, padding: "10px 20px", fontFamily: "Syne", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
              Take Quiz <Icon name="arrow" size={16} />
            </button>
          </div>

          {/* Random Questions */}
          <div className="fade-in-3" style={{ gridColumn: "1/-1", background: "var(--ink)", color: "#fff", borderRadius: 16, padding: 28 }}>
            <h3 className="syne" style={{ fontWeight: 700, fontSize: 18, marginBottom: 8 }}>🎲 Random Challenge</h3>
            <p style={{ fontSize: 14, color: "#ffffffaa", marginBottom: 16 }}>Get a surprise question based on your chosen subject.</p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <select value={subject} onChange={e => setSubject(e.target.value)}
                style={{ background: "#ffffff15", color: "#fff", border: "1px solid #ffffff25", borderRadius: 8, padding: "9px 14px", fontFamily: "DM Sans", fontSize: 14, cursor: "pointer" }}>
                {["Mathematics", "Physics", "Chemistry", "History", "Economics"].map(s => <option key={s} value={s} style={{ color: "#000" }}>{s}</option>)}
              </select>
              <button onClick={() => { setMode("quiz"); setQuizIdx(0); setSelected(null); setScore(0); setDone(false); }}
                style={{ background: "var(--gold)", color: "#fff", border: "none", borderRadius: 8, padding: "9px 20px", fontFamily: "Syne", fontWeight: 700, cursor: "pointer" }}>
                🎲 Random Question
              </button>
            </div>
          </div>
        </div>
      )}

      {mode === "flashcard" && (
        <div className="fade-in" style={{ textAlign: "center" }}>
          <button onClick={() => setMode("home")} style={{ background: "none", border: "none", color: "var(--muted)", fontFamily: "DM Sans", cursor: "pointer", marginBottom: 24, fontSize: 14, display: "flex", alignItems: "center", gap: 6 }}>
            ← Back
          </button>
          <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 12 }} className="mono">Card {cardIdx + 1} of {cards.length}</div>
          <div onClick={() => setFlipped(f => !f)} style={{ background: flipped ? "var(--ink)" : "#fff", color: flipped ? "#fff" : "var(--ink)", border: "1px solid var(--border)", borderRadius: 20, padding: "56px 32px", cursor: "pointer", minHeight: 220, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transition: "all 0.4s", boxShadow: "var(--shadow-lg)", maxWidth: 480, margin: "0 auto 24px" }}>
            <div style={{ fontSize: 11, letterSpacing: 3, marginBottom: 16, opacity: 0.5 }} className="mono">{flipped ? "ANSWER" : "QUESTION — CLICK TO FLIP"}</div>
            <div className="syne" style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.4, textAlign: "center" }}>{flipped ? cards[cardIdx].a : cards[cardIdx].q}</div>
          </div>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <button onClick={() => { setCardIdx(i => (i - 1 + cards.length) % cards.length); setFlipped(false); }}
              style={{ background: "#fff", border: "1.5px solid var(--border)", borderRadius: 10, padding: "10px 20px", cursor: "pointer", fontFamily: "Syne", fontWeight: 600 }}>← Prev</button>
            <button onClick={() => { setCardIdx(i => (i + 1) % cards.length); setFlipped(false); }}
              style={{ background: "var(--sage)", color: "#fff", border: "none", borderRadius: 10, padding: "10px 20px", cursor: "pointer", fontFamily: "Syne", fontWeight: 600 }}>Next →</button>
          </div>
        </div>
      )}

      {mode === "quiz" && (
        <div className="fade-in">
          <button onClick={() => setMode("home")} style={{ background: "none", border: "none", color: "var(--muted)", fontFamily: "DM Sans", cursor: "pointer", marginBottom: 24, fontSize: 14 }}>← Back</button>
          {done ? (
            <div style={{ textAlign: "center", background: "#fff", border: "1px solid var(--border)", borderRadius: 20, padding: "48px 32px", maxWidth: 440, margin: "0 auto" }}>
              <div style={{ fontSize: 56, marginBottom: 16 }}>{score >= 4 ? "🎉" : score >= 2 ? "👍" : "📚"}</div>
              <h3 className="syne" style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>Quiz Complete!</h3>
              <p style={{ color: "var(--muted)", marginBottom: 8 }}>You scored</p>
              <div className="syne" style={{ fontSize: 48, fontWeight: 800, color: score >= 4 ? "var(--sage)" : score >= 2 ? "var(--gold)" : "var(--rust)" }}>{score}/{quizQ.length}</div>
              <button onClick={() => { setQuizIdx(0); setSelected(null); setScore(0); setDone(false); }}
                style={{ marginTop: 28, background: "var(--lavender)", color: "#fff", border: "none", borderRadius: 10, padding: "12px 28px", fontFamily: "Syne", fontWeight: 700, cursor: "pointer" }}>Try Again</button>
            </div>
          ) : (
            <div style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: 20, padding: "32px 28px", maxWidth: 520, margin: "0 auto" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
                <span className="mono" style={{ fontSize: 12, color: "var(--muted)" }}>Q {quizIdx + 1}/{quizQ.length}</span>
                <span className="mono" style={{ fontSize: 12, color: "var(--sage)" }}>Score: {score}</span>
              </div>
              <h3 className="syne" style={{ fontWeight: 700, fontSize: 19, marginBottom: 28, lineHeight: 1.4 }}>{quizQ[quizIdx].q}</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {quizQ[quizIdx].opts.map((o, i) => {
                  let bg = "#fff", border = "var(--border)", color = "var(--ink)";
                  if (selected !== null) {
                    if (i === quizQ[quizIdx].ans) { bg = "#e8f4ec"; border = "var(--sage)"; color = "var(--sage)"; }
                    else if (i === selected && i !== quizQ[quizIdx].ans) { bg = "#fce8e6"; border = "var(--rust)"; color = "var(--rust)"; }
                  }
                  return (
                    <button key={i} onClick={() => selected === null && handleAnswer(i)}
                      style={{ background: bg, border: `2px solid ${border}`, color, borderRadius: 10, padding: "14px 18px", textAlign: "left", fontFamily: "DM Sans", fontSize: 15, cursor: selected === null ? "pointer" : "default", transition: "all 0.2s", fontWeight: selected !== null && i === quizQ[quizIdx].ans ? 600 : 400 }}>
                      <span className="mono" style={{ marginRight: 10, opacity: 0.5 }}>{String.fromCharCode(65 + i)}.</span> {o}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ─── SURVIVAL HUB ────────────────────────────────────────────────────────────
const SurvivalHub = () => {
  const [active, setActive] = useState(null);
  const landmarks = [
    { icon: "🏥", name: "Campus Clinic", cat: "Health", dist: "300m", desc: "Student health services, Mon–Fri 8AM–5PM. Bring student card. After-hours: call Campus Security.", color: "var(--rust)" },
    { icon: "📚", name: "Main Library", cat: "Academic", dist: "200m", desc: "Open daily. Exam season: 24/7. Print, scan, borrow textbooks. Quiet zones on floors 2 & 3.", color: "var(--sky)" },
    { icon: "🍽️", name: "Student Cafeteria", cat: "Food", dist: "100m", desc: "Hot meals, snacks, and halal options. Student meal plan accepted. Open 7AM–8PM weekdays.", color: "var(--gold)" },
    { icon: "🏦", name: "ATM & Bank", cat: "Finance", dist: "450m", desc: "Multiple ATMs available near the admin block. Nearest full branch is 1.2km in town center.", color: "var(--sage)" },
    { icon: "🚌", name: "Bus Terminal", cat: "Transport", dist: "600m", desc: "Town routes depart every 30 mins, 6AM–9PM. Campus shuttle every 20 mins from 7AM–7PM.", color: "var(--lavender)" },
    { icon: "🛒", name: "Pick n Pay / Shoprite", cat: "Shops", dist: "1.2km", desc: "Main supermarket for groceries. Walk 15min or take the 08:00/12:00/17:00 campus shuttle.", color: "var(--gold)" },
    { icon: "🔒", name: "Campus Security", cat: "Safety", dist: "On campus", desc: "24/7 security. Emergency line: 0800-123-456. Panic buttons located at all residence entrances.", color: "var(--rust)" },
    { icon: "📮", name: "Post Office", cat: "Admin", dist: "1.5km", desc: "Parcel collection and sending. ID required. Open Mon–Fri 9AM–4PM. Closed public holidays.", color: "var(--muted)" },
  ];

  const tips = [
    "🚇 Campus shuttle runs every 20 mins — check the notice board for schedule changes.",
    "💊 Stock up on basics at the on-campus tuckshop before heading to town.",
    "📱 Save Campus Security in your phone: 0800-123-456",
    "🌧️ The shortcut through the Science building saves 5 mins in rainy weather.",
    "💰 Student discounts available at most restaurants in town — always show your student card.",
  ];

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "32px 24px" }}>
      <h2 className="syne fade-in" style={{ fontSize: 26, fontWeight: 800, marginBottom: 4 }}>Survival Hub</h2>
      <p className="fade-in" style={{ color: "var(--muted)", marginBottom: 32, fontSize: 14 }}>Landmarks, local tips, and everything you need to navigate campus life.</p>

      {/* Tips Banner */}
      <div className="fade-in" style={{ background: "linear-gradient(135deg, var(--sage), var(--sage-light))", borderRadius: 14, padding: "20px 24px", marginBottom: 28, color: "#fff" }}>
        <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: 2, marginBottom: 8, opacity: 0.8 }} className="mono">SURVIVAL TIP</div>
        <p style={{ fontSize: 15, lineHeight: 1.6 }}>{tips[Math.floor(Math.random() * tips.length)]}</p>
      </div>

      <h3 className="syne fade-in" style={{ fontWeight: 700, fontSize: 18, marginBottom: 16 }}>Key Locations</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 }}>
        {landmarks.map((l, i) => (
          <div key={i} onClick={() => setActive(active === i ? null : i)}
            className="fade-in"
            style={{ background: "#fff", border: active === i ? `2px solid ${l.color}` : "1.5px solid var(--border)", borderRadius: 14, padding: "20px 18px", cursor: "pointer", transition: "all 0.2s", animation: `fadeIn 0.4s ${i * 0.05}s both` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
              <span style={{ fontSize: 28 }}>{l.icon}</span>
              <span style={{ fontSize: 11, color: l.color, fontWeight: 600, background: l.color + "18", borderRadius: 99, padding: "2px 8px" }} className="mono">{l.dist}</span>
            </div>
            <div className="syne" style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{l.name}</div>
            <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: active === i ? 12 : 0 }}>{l.cat}</div>
            {active === i && <p style={{ fontSize: 13, color: "var(--ink)", lineHeight: 1.6, borderTop: "1px solid var(--border)", paddingTop: 10 }}>{l.desc}</p>}
          </div>
        ))}
      </div>

      {/* All Tips */}
      <div className="fade-in" style={{ marginTop: 32, background: "#fff", border: "1px solid var(--border)", borderRadius: 16, padding: 24 }}>
        <h3 className="syne" style={{ fontWeight: 700, fontSize: 17, marginBottom: 16 }}>Newcomer Tips</h3>
        {tips.map((t, i) => (
          <div key={i} style={{ display: "flex", gap: 12, padding: "10px 0", borderBottom: i < tips.length - 1 ? "1px solid var(--border)" : "none", fontSize: 14, lineHeight: 1.6 }}>
            <span style={{ minWidth: 20, color: "var(--gold)", fontWeight: 700 }}>{i + 1}.</span>
            <span>{t}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── COMMUNITY BOARD ─────────────────────────────────────────────────────────
const CommunityBoard = () => {
  const [tab, setTab] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ cat: "accommodation", title: "", body: "" });
  const [posts, setPosts] = useState([
    { cat: "accommodation", title: "Room available in Ferndale area", body: "Single room, R2800/month, 5 min walk to campus. WiFi included, own bathroom. DM for details.", author: "Thandeka M.", time: "1h ago", icon: "🏠" },
    { cat: "transport", title: "Lift share to Pretoria every Friday", body: "Offering a lift every Friday afternoon, leaving campus at 4PM. Petrol contribution R50. WhatsApp 082-xxx-xxxx.", author: "James K.", time: "3h ago", icon: "🚗" },
    { cat: "lost", title: "LOST: Black scientific calculator", body: "Lost my Casio FX-991ES in the Science Block lecture room 2B. Has my name scratched on the back.", author: "Nomsa D.", time: "5h ago", icon: "🔍" },
    { cat: "found", title: "FOUND: Student card near cafeteria", body: "Found a student card near the cafeteria entrance. Name on card starts with 'R'. Handed in at admin.", author: "Security Desk", time: "1d ago", icon: "✅" },
    { cat: "fix", title: "Water leaking in Res Block C bathroom", body: "The tap on floor 2 bathroom has been leaking for 3 days. Maintenance request submitted — ref #4823.", author: "Sipho A.", time: "2d ago", icon: "🔧" },
    { cat: "accommodation", title: "Need flatmate for 2-bedroom apartment", body: "Looking for a female student to share a 2-bed apartment. R3200/month each. Near campus, secure building.", author: "Lerato P.", time: "2d ago", icon: "🏠" },
  ]);

  const CATS = [
    { id: "all", label: "All Posts" },
    { id: "accommodation", label: "🏠 Accommodation" },
    { id: "transport", label: "🚗 Transport" },
    { id: "lost", label: "🔍 Lost" },
    { id: "found", label: "✅ Found" },
    { id: "fix", label: "🔧 Report Issue" },
  ];

  const catColors = { accommodation: "var(--sky)", transport: "var(--sage)", lost: "var(--rust)", found: "var(--sage)", fix: "var(--gold)" };

  const filtered = tab === "all" ? posts : posts.filter(p => p.cat === tab);

  const submit = () => {
    if (!form.title || !form.body) return;
    const icons = { accommodation: "🏠", transport: "🚗", lost: "🔍", found: "✅", fix: "🔧" };
    setPosts(p => [{ ...form, author: "You", time: "Just now", icon: icons[form.cat] }, ...p]);
    setForm({ cat: "accommodation", title: "", body: "" });
    setShowForm(false);
    setTab("all");
  };

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "32px 24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
        <h2 className="syne fade-in" style={{ fontSize: 26, fontWeight: 800 }}>Community Board</h2>
        <button onClick={() => setShowForm(s => !s)} style={{ background: "var(--ink)", color: "#fff", border: "none", borderRadius: 10, padding: "10px 18px", fontFamily: "Syne", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontSize: 14 }}>
          <Icon name="plus" size={16} /> Post
        </button>
      </div>
      <p className="fade-in" style={{ color: "var(--muted)", marginBottom: 24, fontSize: 14 }}>Accommodation, transport, lost & found, and campus issues.</p>

      {showForm && (
        <div className="fade-in" style={{ background: "#fff", border: "1.5px solid var(--sage)", borderRadius: 16, padding: 24, marginBottom: 24 }}>
          <h3 className="syne" style={{ fontWeight: 700, marginBottom: 16, fontSize: 16 }}>New Post</h3>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
            {CATS.filter(c => c.id !== "all").map(c => (
              <button key={c.id} onClick={() => setForm(f => ({ ...f, cat: c.id }))}
                style={{ padding: "6px 14px", borderRadius: 99, border: form.cat === c.id ? "2px solid var(--sage)" : "1.5px solid var(--border)", background: form.cat === c.id ? "#e8f4ec" : "#fff", color: form.cat === c.id ? "var(--sage)" : "var(--muted)", fontFamily: "Syne", fontWeight: 600, fontSize: 12, cursor: "pointer" }}>
                {c.label}
              </button>
            ))}
          </div>
          <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="Title..."
            style={{ width: "100%", border: "1.5px solid var(--border)", borderRadius: 10, padding: "11px 14px", fontFamily: "DM Sans", fontSize: 14, marginBottom: 10, outline: "none" }} />
          <textarea value={form.body} onChange={e => setForm(f => ({ ...f, body: e.target.value }))} placeholder="Details..."
            rows={3} style={{ width: "100%", border: "1.5px solid var(--border)", borderRadius: 10, padding: "11px 14px", fontFamily: "DM Sans", fontSize: 14, marginBottom: 14, outline: "none", resize: "none" }} />
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={submit} style={{ background: "var(--sage)", color: "#fff", border: "none", borderRadius: 9, padding: "10px 20px", fontFamily: "Syne", fontWeight: 700, cursor: "pointer" }}>Post</button>
            <button onClick={() => setShowForm(false)} style={{ background: "var(--cream)", border: "none", borderRadius: 9, padding: "10px 18px", fontFamily: "Syne", fontWeight: 600, cursor: "pointer", color: "var(--muted)" }}>Cancel</button>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="fade-in" style={{ display: "flex", gap: 6, marginBottom: 20, overflowX: "auto", paddingBottom: 4 }}>
        {CATS.map(c => (
          <button key={c.id} onClick={() => setTab(c.id)}
            style={{ padding: "7px 14px", borderRadius: 99, border: "none", fontFamily: "Syne", fontWeight: 600, fontSize: 12, cursor: "pointer", background: tab === c.id ? "var(--ink)" : "var(--cream)", color: tab === c.id ? "#fff" : "var(--muted)", whiteSpace: "nowrap", transition: "all 0.2s" }}>
            {c.label}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {filtered.map((p, i) => (
          <div key={i} style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: 14, padding: "20px 22px", animation: `fadeIn 0.35s ${i * 0.06}s both` }}>
            <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
              <div style={{ width: 42, height: 42, borderRadius: 12, background: "var(--cream)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{p.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, gap: 8, flexWrap: "wrap" }}>
                  <div className="syne" style={{ fontWeight: 700, fontSize: 15 }}>{p.title}</div>
                  <span style={{ fontSize: 11, color: catColors[p.cat] || "var(--muted)", fontWeight: 600, background: (catColors[p.cat] || "var(--muted)") + "18", borderRadius: 99, padding: "2px 9px", whiteSpace: "nowrap" }} className="mono">{p.cat}</span>
                </div>
                <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.6, marginBottom: 8 }}>{p.body}</p>
                <div style={{ fontSize: 12, color: "var(--muted)" }}>Posted by <strong style={{ color: "var(--ink)" }}>{p.author}</strong> · {p.time}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── APP SHELL ────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");

  const pages = { home: <HomePage setPage={setPage} />, study: <StudyHub />, news: <CampusNews />, learn: <LearnHub />, survival: <SurvivalHub />, community: <CommunityBoard /> };

  return (
    <>
      <GlobalStyle />
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "var(--paper)" }}>
        {/* Top Nav */}
        <nav style={{ background: "#fff", borderBottom: "1px solid var(--border)", position: "sticky", top: 0, zIndex: 100 }}>
          <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 20px", display: "flex", alignItems: "center", gap: 4, overflowX: "auto" }}>
            <button onClick={() => setPage("home")} style={{ padding: "16px 12px", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 7, flexShrink: 0 }}>
              <div className="syne" style={{ fontWeight: 800, fontSize: 16, color: "var(--ink)", letterSpacing: -0.5 }}>
                <span style={{ color: "var(--sage)" }}>Uni</span>Hub
              </div>
            </button>
            <div style={{ flex: 1 }} />
            {NAV_ITEMS.filter(n => n.id !== "home").map(n => (
              <button key={n.id} onClick={() => setPage(n.id)}
                style={{ padding: "16px 14px", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, color: page === n.id ? "var(--sage)" : "var(--muted)", borderBottom: page === n.id ? "2px solid var(--sage)" : "2px solid transparent", transition: "all 0.2s", flexShrink: 0, whiteSpace: "nowrap" }}>
                <Icon name={n.icon} size={16} color={page === n.id ? "var(--sage)" : "var(--muted)"} />
                <span className="syne" style={{ fontWeight: page === n.id ? 700 : 500, fontSize: 13 }}>{n.label}</span>
              </button>
            ))}
          </div>
        </nav>

        {/* Page Content */}
        <main style={{ flex: 1 }} key={page}>
          {pages[page]}
        </main>

        {/* Footer */}
        <footer style={{ borderTop: "1px solid var(--border)", padding: "20px 24px", textAlign: "center" }}>
          <span className="mono" style={{ fontSize: 12, color: "var(--muted)" }}>UniHub · Your campus companion · Built with ❤️ for students</span>
        </footer>
      </div>
    </>
  );
}
