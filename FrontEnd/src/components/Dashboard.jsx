import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Flame, Clock, Trophy, GitCommit, ChevronRight } from "lucide-react";


const PLATFORM_META = {
  LEETCODE: {
    label: "LeetCode",
    logo: "https://leetcode.com/favicon.ico",
  },
  CODEFORCES: {
    label: "Codeforces",
    logo: "https://codeforces.org/favicon.ico",
  },
  CODECHEF: {
    label: "CodeChef",
    logo: "https://www.codechef.com/favicon.ico",
  },
  VSCODE: {
    label: "VS Code",
    logo: "https://code.visualstudio.com/favicon.ico",
  },
};

const LEADERBOARD = {
  daily: [
    { rank: 1, user: "rishi99876", time: "1h 25m", platforms: ["VSCODE"] },
    { rank: 2, user: "vinit_xx_kumar", time: "58m", platforms: ["LEETCODE"] },
    { rank: 3, user: "pantharshit007", time: "44m", platforms: ["LEETCODE", "CODEFORCES"] },
    { rank: 4, user: "dixxhant", time: "31m", platforms: ["CODECHEF"] },
    { rank: 5, user: "lovelin", time: "19m", platforms: ["VSCODE"] },
    { rank: 6, user: "dunkelkron", time: "12m", platforms: ["CODEFORCES"] },
    { rank: 7, user: "iamcodeblooded", time: "6m", platforms: ["LEETCODE"] },
  ],
  weekly: [
    { rank: 1, user: "pantharshit007", time: "9h 40m", platforms: ["LEETCODE", "CODEFORCES"] },
    { rank: 2, user: "rishi99876", time: "8h 05m", platforms: ["VSCODE"] },
    { rank: 3, user: "dixxhant", time: "6h 52m", platforms: ["CODECHEF"] },
    { rank: 4, user: "vinit_xx_kumar", time: "5h 18m", platforms: ["LEETCODE"] },
    { rank: 5, user: "lovelin", time: "3h 44m", platforms: ["VSCODE"] },
    { rank: 6, user: "iamcodeblooded", time: "2h 10m", platforms: ["LEETCODE"] },
    { rank: 7, user: "dunkelkron", time: "1h 02m", platforms: ["CODEFORCES"] },
  ],
};

const LOG_POOL = [
  { user: "rishi99876", status: "solved", problem: "Two Sum", platform: "LEETCODE" },
  { user: "pantharshit007", status: "attempted", problem: "Segment Tree Range Query", platform: "CODEFORCES" },
  { user: "dixxhant", status: "solved", problem: "Snakes and Ladders", platform: "CODECHEF" },
  { user: "vinit_xx_kumar", status: "solved", problem: "Merge Intervals", platform: "LEETCODE" },
  { user: "lovelin", status: "attempted", problem: "index.js", platform: "VSCODE" },
  { user: "dunkelkron", status: "solved", problem: "Binary Lifting", platform: "CODEFORCES" },
  { user: "iamcodeblooded", status: "solved", problem: "Course Schedule II", platform: "LEETCODE" },
];

const STREAK_DAYS = 12;
const STREAK_TOTAL_SLOTS = 20;

function timestamp() {
  return new Date().toTimeString().slice(0, 8);
}

function PlatformLogo({ code }) {
  const meta = PLATFORM_META[code];
  return (
    <img
      src={meta.logo}
      alt={meta.label}
      title={meta.label}
      width={14}
      height={14}
      style={{ borderRadius: 3, objectFit: "contain" }}
      onError={(e) => { e.target.style.display = "none"; }}
    />
  );
}

export default function Dashboard({ isLoggedIn }) {
  const navigate = useNavigate();
  const [range, setRange] = useState("daily");
  const [activeTab, setActiveTab] = useState("Overview");
  const [log, setLog] = useState(() => [
    { id: 0, t: timestamp(), ...LOG_POOL[0] },
    { id: 1, t: timestamp(), ...LOG_POOL[3] },
  ]);
  const idRef = useRef(2);

  useEffect(() => {
    const interval = setInterval(() => {
      const pick = LOG_POOL[Math.floor(Math.random() * LOG_POOL.length)];
      setLog((prev) => {
        const next = [{ id: idRef.current++, t: timestamp(), ...pick }, ...prev];
        return next.slice(0, 8);
      });
    }, 4200);
    return () => clearInterval(interval);
  }, []);

  const rows = LEADERBOARD[range];

  return (
    <div className="ct-root">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap");

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .ct-root {
          --bg:        #000000;
          --surface:   #161b22;
          --surface-2: #1c2128;
          --border:    #2d333b;
          --fg:        #ffffff;
          --fg-dim:    #768390;
          --green:     #4ade80;
          --green-dim: rgba(74,222,128,0.12);
          --red:       #f87171;
          --amber:     #fbbf24;
          --blue:      #60a5fa;
          --radius:    10px;

          background: var(--bg);
          color: var(--fg);
          font-family: 'Inter', sans-serif;
          min-height: 100vh;
          padding: 24px 28px;
        }

        .ct-shell { max-width: 1400px; margin: 0 auto; }

        /* ── Topbar ── */
        .ct-topbar {
          display: flex; align-items: center; justify-content: space-between;
          padding-bottom: 18px; margin-bottom: 20px;
          border-bottom: 1px solid var(--border);
        }
        .ct-brand { display: flex; align-items: center; gap: 10px; }
        .ct-brand-icon {
          width: 28px; height: 28px; border-radius: 7px;
          background: var(--green-dim); border: 1px solid rgba(74,222,128,0.25);
          display: flex; align-items: center; justify-content: center;
          color: var(--green); font-size: 13px; font-weight: 700; font-family: 'JetBrains Mono', monospace;
        }
        .ct-brand-name { font-weight: 600; font-size: 15px; letter-spacing: -0.2px; }

        .ct-tabs { display: flex; gap: 2px; }
        .ct-tab {
          font-size: 13px; color: var(--fg-dim); padding: 6px 14px;
          border-radius: 6px; cursor: pointer; user-select: none; border: 1px solid transparent;
          transition: all 0.15s;
        }
        .ct-tab:hover { color: var(--fg); }
        .ct-tab.active {
          color: var(--fg); background: var(--surface);
          border-color: var(--border);
        }

        .ct-user-chip { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--fg-dim); }
        .ct-avatar {
          width: 28px; height: 28px; border-radius: 50%;
          background: linear-gradient(135deg, #4ade80, #16a34a);
          display: flex; align-items: center; justify-content: center;
          font-size: 11px; font-weight: 700; color: #052e16;
        }

        /* ── Sign in button ── */
        .ct-signin-btn {
          display: flex; align-items: center; gap: 6px;
          font-family: 'Inter', sans-serif; font-size: 13px; font-weight: 600;
          color: #052e16; background: var(--green);
          border: none; border-radius: 7px; padding: 7px 14px;
          cursor: pointer; transition: filter 0.15s;
        }
        .ct-signin-btn:hover { filter: brightness(1.08); }

        /* ── Hero ── */
        .ct-hero {
          background: var(--surface); border: 1px solid var(--border);
          border-radius: var(--radius); padding: 20px 22px; margin-bottom: 16px;
        }
        .ct-prompt {
          font-family: 'JetBrains Mono', monospace; font-size: 12px;
          color: var(--fg-dim); margin-bottom: 10px;
        }
        .ct-prompt span { color: var(--green); margin-right: 6px; }
        .ct-hero-line {
          font-size: 20px; font-weight: 600; letter-spacing: -0.3px; margin-bottom: 14px;
        }
        .ct-hero-line em { color: var(--green); font-style: normal; }
        .ct-streak-row { display: flex; align-items: center; gap: 12px; }
        .ct-streak-label {
          font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--fg-dim);
          display: flex; align-items: center; gap: 5px; white-space: nowrap;
        }
        .ct-squares { display: flex; gap: 3px; }
        .ct-sq {
          width: 12px; height: 12px; border-radius: 3px;
          background: var(--surface-2); border: 1px solid var(--border);
        }
        .ct-sq.on { background: var(--green); border-color: var(--green); }

        /* ── Stat cards ── */
        .ct-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 16px; }
        .ct-stat {
          background: var(--surface); border: 1px solid var(--border);
          border-radius: var(--radius); padding: 16px;
          transition: border-color 0.2s;
        }
        .ct-stat:hover { border-color: #3d444d; }
        .ct-stat-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
        .ct-stat-label { font-size: 11px; color: var(--fg-dim); text-transform: uppercase; letter-spacing: 0.07em; }
        .ct-stat-icon { color: var(--fg-dim); }
        .ct-stat-value { font-size: 26px; font-weight: 700; letter-spacing: -0.5px; line-height: 1; margin-bottom: 6px; }
        .ct-stat-sub { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--fg-dim); }

        /* ── Two columns ── */
        .ct-cols { display: grid; grid-template-columns: 1.9fr 0.8fr; gap: 14px; }
        .ct-panel {
          background: var(--surface); border: 1px solid var(--border);
          border-radius: var(--radius); overflow: hidden;
        }
        .ct-panel-head {
          display: flex; align-items: center; justify-content: space-between;
          padding: 13px 16px; border-bottom: 1px solid var(--border);
        }
        .ct-panel-title { font-weight: 600; font-size: 14px; display: flex; align-items: center; gap: 8px; }

        /* range toggle */
        .ct-toggle { display: flex; background: var(--surface-2); border: 1px solid var(--border); border-radius: 7px; padding: 2px; }
        .ct-toggle-btn {
          font-size: 11px; padding: 4px 10px; border-radius: 5px;
          font-family: 'JetBrains Mono', monospace; cursor: pointer;
          border: none; background: transparent; color: var(--fg-dim); transition: all 0.15s;
        }
        .ct-toggle-btn.active { background: var(--bg); color: var(--fg); }

        /* leaderboard */
        .ct-lb-header {
          display: grid; grid-template-columns: 38px 1fr 100px 70px;
          gap: 10px; padding: 10px 18px;
          font-family: 'JetBrains Mono', monospace; font-size: 10px;
          color: var(--fg-dim); text-transform: uppercase; letter-spacing: 0.08em;
          border-bottom: 1px solid var(--border);
        }
        .ct-lb-row {
          display: grid; grid-template-columns: 38px 1fr 100px 70px;
          align-items: center; gap: 10px; padding: 13px 18px;
          border-bottom: 1px solid var(--border); transition: background 0.15s;
        }
        .ct-lb-row:last-child { border-bottom: none; }
        .ct-lb-row:hover { background: var(--surface-2); }
        .ct-lb-row.gold { background: rgba(251,191,36,0.05); }
        .ct-lb-rank { font-weight: 700; font-size: 15px; color: var(--fg-dim); font-family: 'JetBrains Mono', monospace; }
        .ct-lb-row.gold .ct-lb-rank { color: var(--amber); }
        .ct-lb-user { display: flex; align-items: center; gap: 10px; }
        .ct-lb-avatar {
          width: 30px; height: 30px; border-radius: 50%;
          background: var(--surface-2); border: 1px solid var(--border);
          display: flex; align-items: center; justify-content: center;
          font-size: 11px; font-weight: 700; color: var(--fg-dim); flex-shrink: 0;
        }
        .ct-lb-username { font-size: 14px; }
        .ct-lb-logos { display: flex; align-items: center; gap: 5px; }
        .ct-lb-time { font-family: 'JetBrains Mono', monospace; font-size: 13px; }

        /* live dot */
        .ct-live-dot {
          width: 7px; height: 7px; border-radius: 50%; background: var(--green);
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0%   { box-shadow: 0 0 0 0 rgba(74,222,128,0.4); }
          70%  { box-shadow: 0 0 0 6px rgba(74,222,128,0); }
          100% { box-shadow: 0 0 0 0 rgba(74,222,128,0); }
        }

        /* activity log */
        .ct-log-meta { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--fg-dim); }
        .ct-log-body { padding: 6px 0; max-height: 300px; overflow-y: auto; }
        .ct-log-body::-webkit-scrollbar { width: 3px; }
        .ct-log-body::-webkit-scrollbar-track { background: transparent; }
        .ct-log-body::-webkit-scrollbar-thumb { background: var(--border); border-radius: 2px; }
        .ct-log-row {
          display: grid; grid-template-columns: 60px 12px 1fr;
          gap: 8px; padding: 6px 16px; align-items: baseline;
          font-family: 'JetBrains Mono', monospace; font-size: 11.5px;
        }
        .ct-log-time { color: var(--fg-dim); }
        .ct-log-mark { font-weight: 700; }
        .ct-log-mark.solved { color: var(--green); }
        .ct-log-mark.attempted { color: var(--red); }
        .ct-log-text { color: var(--fg); line-height: 1.5; }
        .ct-log-text .dim { color: var(--fg-dim); }
        .ct-log-text b { color: var(--fg); font-weight: 500; }
        .ct-cursor {
          display: flex; align-items: center; gap: 8px;
          padding: 7px 16px; font-family: 'JetBrains Mono', monospace;
          font-size: 11px; color: var(--fg-dim);
        }
        .ct-blink {
          width: 6px; height: 11px; background: var(--green);
          animation: blink 1s steps(1) infinite;
        }
        @keyframes blink { 50% { opacity: 0; } }

        @media (max-width: 900px) {
          .ct-stats { grid-template-columns: repeat(2, 1fr); }
          .ct-cols  { grid-template-columns: 1fr; }
          .ct-tabs  { display: none; }
        }
      `}</style>

      <div className="ct-shell">

        {/* Topbar */}
        <div className="ct-topbar">
          <div className="ct-brand">
            <div className="ct-brand-icon">&gt;_</div>
            <span className="ct-brand-name">CodeTrack</span>
          </div>
          <div className="ct-tabs">
            {["Overview", "Leaderboard", "Activity Log"].map((t) => (
              <div
                key={t}
                className={`ct-tab ${activeTab === t ? "active" : ""}`}
                onClick={() => setActiveTab(t)}
              >
                {t}
              </div>
            ))}
          </div>

          {/* Sign in vs Download extension, based on auth state */}
          {isLoggedIn ? (
            <button
              className="ct-signin-btn"
              onClick={() => navigate("/download")}
            >
              Download extension
            </button>
          ) : (
            <button
              className="ct-signin-btn"
              onClick={() => navigate("/login")}
            >
              Sign in
            </button>
          )}
        </div>

        {/* Hero */}
        <div className="ct-hero">
          <div className="ct-prompt"><span>$</span>codetrack --status</div>
          <div className="ct-hero-line">
            <em>3 sessions</em> tracked today &middot; 1h 25m focused &middot; rank #1 today
          </div>
          <div className="ct-streak-row">
            <span className="ct-streak-label">
              <Flame size={12} color="#fbbf24" />
              {STREAK_DAYS}-day streak
            </span>
            <div className="ct-squares">
              {Array.from({ length: STREAK_TOTAL_SLOTS }).map((_, i) => (
                <span key={i} className={`ct-sq ${i < STREAK_DAYS ? "on" : ""}`} />
              ))}
            </div>
          </div>
        </div>

        {/* Stat cards */}
        <div className="ct-stats">
          {[
            { label: "Focus Time", value: "1h 25m", sub: "+18m vs yesterday", icon: <Clock size={14} /> },
            { label: "Solved Today", value: "4", sub: "1 attempted, unresolved", icon: <GitCommit size={14} /> },
            { label: "Streak", value: "12 days", sub: "longest: 27 days", icon: <Flame size={14} /> },
            { label: "Today's Rank", value: "#1", sub: "of 7 tracked users", icon: <Trophy size={14} /> },
          ].map(({ label, value, sub, icon }) => (
            <div className="ct-stat" key={label}>
              <div className="ct-stat-header">
                <span className="ct-stat-label">{label}</span>
                <span className="ct-stat-icon">{icon}</span>
              </div>
              <div className="ct-stat-value">{value}</div>
              <div className="ct-stat-sub">{sub}</div>
            </div>
          ))}
        </div>

        {/* Leaderboard + Activity Log */}
        <div className="ct-cols">

          {/* Leaderboard */}
          <div className="ct-panel">
            <div className="ct-panel-head">
              <span className="ct-panel-title"><Trophy size={15} /> Leaderboard</span>
              <div className="ct-toggle">
                {["daily", "weekly"].map((r) => (
                  <button
                    key={r}
                    className={`ct-toggle-btn ${range === r ? "active" : ""}`}
                    onClick={() => setRange(r)}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
            <div className="ct-lb-header">
              <span>Pos</span><span>User</span><span>Platform</span><span>Time</span>
            </div>
            {rows.map((r) => (
              <div className={`ct-lb-row ${r.rank === 1 ? "gold" : ""}`} key={r.user}>
                <span className="ct-lb-rank">{String(r.rank).padStart(2, "0")}</span>
                <span className="ct-lb-user">
                  <span className="ct-lb-avatar">{r.user[0].toUpperCase()}</span>
                  <span className="ct-lb-username">@{r.user}</span>
                </span>
                <span className="ct-lb-logos">
                  {r.platforms.map((p) => <PlatformLogo code={p} key={p} />)}
                </span>
                <span className="ct-lb-time">{r.time}</span>
              </div>
            ))}
          </div>

          {/* Activity Log */}
          <div className="ct-panel">
            <div className="ct-panel-head">
              <span className="ct-panel-title">
                <span className="ct-live-dot" /> Activity Log
              </span>
              <span className="ct-log-meta">live</span>
            </div>
            <div className="ct-log-body">
              {log.map((l) => (
                <div className="ct-log-row" key={l.id}>
                  <span className="ct-log-time">{l.t}</span>
                  <span className={`ct-log-mark ${l.status}`}>{l.status === "solved" ? "+" : "−"}</span>
                  <span className="ct-log-text">
                    <span className="dim">@{l.user}</span> {l.status}{" "}
                    <b>{l.problem}</b>{" "}
                    <span className="dim">({PLATFORM_META[l.platform].label})</span>
                  </span>
                </div>
              ))}
              <div className="ct-cursor">
                <ChevronRight size={11} />
                <span>listening for events</span>
                <span className="ct-blink" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}