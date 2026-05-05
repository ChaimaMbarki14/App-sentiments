import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Sidebar from "./Sidebar";
import "../styles/global.css";

function Dashboard() {
  const [stats, setStats] = useState({ total: 0, positive: 0, negative: 0, mixed: 0 });
  const [history, setHistory] = useState([]);

  // Récupérer l'utilisateur connecté
  const currentUser = localStorage.getItem("username") || "guest";

  useEffect(() => {
    // Clé unique par utilisateur
    const saved = JSON.parse(localStorage.getItem(`history_${currentUser}`) || "[]");
    setHistory(saved);
    fetchStats(saved);
  }, [currentUser]);

  const fetchStats = (saved) => {
    // Basé sur le label MIXTE (cohérent avec Analyze.js)
    const pos = saved.filter((h) => h.label === "POSITIVE").length;
    const neg = saved.filter((h) => h.label === "NEGATIVE").length;
    const mixed = saved.filter((h) => h.label === "MIXTE").length;
    setStats({ total: saved.length, positive: pos, negative: neg, mixed });
  };

  const getBadge = (label) => {
    if (label === "POSITIVE") return "😊 Positif";
    if (label === "NEGATIVE") return "😞 Négatif";
    return "😐 Mixte";
  };

  const getBadgeClass = (label) => {
    if (label === "POSITIVE") return "badge badge-positive";
    if (label === "NEGATIVE") return "badge badge-negative";
    return "badge badge-mixte";
  };

  const getScoreColor = (label) => {
    if (label === "POSITIVE") return "var(--positive)";
    if (label === "NEGATIVE") return "var(--negative)";
    return "#f8c94e";
  };

  const pct = stats.total > 0 ? Math.round((stats.positive / stats.total) * 100) : 0;
  const circ = 2 * Math.PI * 50;
  const posOffset = circ - (stats.positive / Math.max(stats.total, 1)) * circ;
  const maxVal = Math.max(stats.positive, stats.negative, stats.mixed, 1);

  return (
    <div className="app-layout">
      <div className="bg-orbs">
        <div className="orb orb1"></div>
        <div className="orb orb2"></div>
      </div>
      <nav className="navbar">
        <div className="nav-logo">SentimentAI</div>
      </nav>
      <Sidebar />
      <div className="main-content">
        <div className="page-header">
          <div className="page-title">Dashboard</div>
          <div className="page-desc">
            Bienvenue <strong>{currentUser}</strong> — {stats.total} analyses
          </div>
        </div>

        {/* Stats 4 cartes */}
        <div className="stats-grid" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
          <div className="stat-card">
            <div className="stat-label">Total analyses</div>
            <div className="stat-value accent">{stats.total}</div>
            <div className="stat-badge badge-acc">📊 Toutes</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Positives</div>
            <div className="stat-value positive">{stats.positive}</div>
            <div className="stat-badge badge-pos">😊 Positif</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Négatives</div>
            <div className="stat-value negative">{stats.negative}</div>
            <div className="stat-badge badge-neg">😞 Négatif</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Mixtes</div>
            <div className="stat-value" style={{ color: "#f8c94e" }}>{stats.mixed}</div>
            <div className="stat-badge" style={{ background: "rgba(248,201,78,0.1)", color: "#f8c94e" }}>🔄 Mixte</div>
          </div>
        </div>

        {/* Charts */}
        <div className="chart-row">
          <div className="card">
            <div className="card-title">Répartition des sentiments</div>
            <div className="donut-wrap">
              <div className="donut">
                <svg width="120" height="120" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="50" fill="none" stroke="#1a1a26" strokeWidth="16" />
                  <circle cx="60" cy="60" r="50" fill="none" stroke="#43e97b" strokeWidth="16"
                    strokeDasharray={circ} strokeDashoffset={posOffset} strokeLinecap="round" />
                </svg>
                <div className="donut-label">
                  <div className="donut-pct">{pct}%</div>
                  <div className="donut-sub">positif</div>
                </div>
              </div>
              <div className="legend">
                <div className="legend-item">
                  <div className="legend-dot" style={{ background: "var(--positive)" }}></div>
                  Positif ({stats.positive})
                </div>
                <div className="legend-item">
                  <div className="legend-dot" style={{ background: "var(--negative)" }}></div>
                  Négatif ({stats.negative})
                </div>
                <div className="legend-item">
                  <div className="legend-dot" style={{ background: "#f8c94e" }}></div>
                  Mixte ({stats.mixed})
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-title">Volume par sentiment</div>
            <div className="bar-chart">
              <div className="bar-row">
                <div className="bar-label">Positif</div>
                <div className="bar-track">
                  <div className="bar-fill" style={{
                    width: `${(stats.positive / maxVal) * 100}%`,
                    background: "var(--positive)"
                  }}></div>
                </div>
                <div className="bar-val">{stats.positive}</div>
              </div>
              <div className="bar-row">
                <div className="bar-label">Négatif</div>
                <div className="bar-track">
                  <div className="bar-fill" style={{
                    width: `${(stats.negative / maxVal) * 100}%`,
                    background: "var(--negative)"
                  }}></div>
                </div>
                <div className="bar-val">{stats.negative}</div>
              </div>
              <div className="bar-row">
                <div className="bar-label">Mixte</div>
                <div className="bar-track">
                  <div className="bar-fill" style={{
                    width: `${(stats.mixed / maxVal) * 100}%`,
                    background: "#f8c94e"
                  }}></div>
                </div>
                <div className="bar-val">{stats.mixed}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Tableau récent */}
        <div className="card">
          <div className="card-title" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            Analyses récentes — {currentUser}
            <a href="/analyze" className="nav-btn" style={{ fontSize: "0.82rem", padding: "7px 16px", textDecoration: "none" }}>
              + Nouvelle analyse
            </a>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Texte</th><th>Sentiment</th><th>Score</th><th>Date</th></tr>
              </thead>
              <tbody>
                {history.length === 0 ? (
                  <tr>
                    <td colSpan="4" style={{ color: "var(--muted)", textAlign: "center", padding: "30px" }}>
                      Aucune analyse — <a href="/analyze" style={{ color: "var(--accent)" }}>Commencer</a>
                    </td>
                  </tr>
                ) : history.slice(0, 6).map((item, i) => (
                  <tr key={i}>
                    <td style={{ maxWidth: "280px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {item.text}
                    </td>
                    <td>
                      <span className={getBadgeClass(item.label)}>
                        {getBadge(item.label)}
                      </span>
                    </td>
                    <td>
                      <div className="score-bar">
                        <div className="score-track">
                          <div className="score-fill" style={{
                            width: `${item.score}%`,
                            background: getScoreColor(item.label)
                          }}></div>
                        </div>
                        <span style={{ fontSize: "0.82rem", color: "var(--muted)" }}>{item.score}%</span>
                      </div>
                    </td>
                    <td style={{ color: "var(--muted)", fontSize: "0.85rem" }}>
                      {item.date || "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
