import { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import "../styles/global.css";

function Stats() {
  const [stats, setStats] = useState({
    total: 0,
    positive: 0,
    negative: 0,
    avgScore: 0,
    ratePos: 0,
    mixed: 0
  });

  // Récupérer l'utilisateur connecté
  const currentUser = localStorage.getItem("username") || "guest";

  useEffect(() => {
    // Clé unique par utilisateur
    const history = JSON.parse(localStorage.getItem(`history_${currentUser}`) || "[]");

    const pos = history.filter((h) => h.label === "POSITIVE").length;
    const neg = history.filter((h) => h.label === "NEGATIVE").length;
    const mixed = history.filter((h) => h.label === "MIXTE").length;
    const total = history.length;
    const avg = total > 0 ? Math.round(history.reduce((s, h) => s + h.score, 0) / total) : 0;
    const rate = total > 0 ? Math.round((pos / total) * 100) : 0;

    setStats({ total, positive: pos, negative: neg, avgScore: avg, ratePos: rate, mixed });
  }, [currentUser]);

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
          <div className="page-title">Statistiques</div>
          <div className="page-desc">
            Données de <strong>{currentUser}</strong> — {stats.total} analyses
          </div>
        </div>

        {/* 4 stat cards */}
        <div className="stats-grid" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
          <div className="stat-card">
            <div className="stat-label">Taux positif</div>
            <div className="stat-value positive">{stats.ratePos}%</div>
            <div className="stat-badge badge-pos">Sur total</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Score moyen</div>
            <div className="stat-value accent">{stats.avgScore}%</div>
            <div className="stat-badge badge-acc">Confiance moy.</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Total analyses</div>
            <div className="stat-value" style={{ color: "var(--text)" }}>{stats.total}</div>
            <div className="stat-badge" style={{ background: "rgba(255,255,255,0.05)", color: "var(--muted)" }}>Cumulé</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Mixtes</div>
            <div className="stat-value" style={{ color: "#f8c94e" }}>{stats.mixed}</div>
            <div className="stat-badge" style={{ background: "rgba(248,201,78,0.1)", color: "#f8c94e" }}>🔄 Mixte</div>
          </div>
        </div>

        <div className="chart-row" style={{ marginTop: "20px" }}>
          {/* Bar chart */}
          <div className="card">
            <div className="card-title">Distribution des sentiments</div>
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

          {/* Résumé */}
          <div className="card">
            <div className="card-title">Résumé complet — {currentUser}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              {[
                { label: "Analyses totales", value: stats.total, color: "var(--text)" },
                { label: "Positives", value: stats.positive, color: "var(--positive)" },
                { label: "Négatives", value: stats.negative, color: "var(--negative)" },
                { label: "Mixtes", value: stats.mixed, color: "#f8c94e" },
                { label: "Taux de positivité", value: stats.ratePos + "%", color: "var(--positive)" },
                { label: "Score moyen confiance", value: stats.avgScore + "%", color: "var(--accent)" },
              ].map((item, i) => (
                <div key={i} style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  padding: "12px 0", borderBottom: "1px solid var(--border)"
                }}>
                  <span style={{ color: "var(--muted)", fontSize: "0.9rem" }}>{item.label}</span>
                  <span style={{ color: item.color, fontFamily: "'Syne', sans-serif", fontWeight: 700 }}>
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Explications */}
        <div className="card" style={{ marginTop: "20px" }}>
          <div className="card-title">📖 Guide d'interprétation</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginTop: "8px" }}>
            <div style={{ padding: "16px", background: "rgba(67,233,123,0.05)", borderRadius: "12px", border: "1px solid var(--positive)" }}>
              <div style={{ fontSize: "1.5rem", marginBottom: "8px" }}>😊</div>
              <div style={{ color: "var(--positive)", fontWeight: 700, marginBottom: "4px" }}>POSITIF</div>
              <div style={{ color: "var(--muted)", fontSize: "0.85rem", lineHeight: 1.5 }}>
                Score &gt; 80% — Le modèle est très confiant. Le texte exprime clairement un sentiment positif.
              </div>
            </div>
            <div style={{ padding: "16px", background: "rgba(255,101,132,0.05)", borderRadius: "12px", border: "1px solid var(--negative)" }}>
              <div style={{ fontSize: "1.5rem", marginBottom: "8px" }}>😞</div>
              <div style={{ color: "var(--negative)", fontWeight: 700, marginBottom: "4px" }}>NÉGATIF</div>
              <div style={{ color: "var(--muted)", fontSize: "0.85rem", lineHeight: 1.5 }}>
                Score &gt; 80% — Le modèle est très confiant. Le texte exprime clairement un sentiment négatif.
              </div>
            </div>
            <div style={{ padding: "16px", background: "rgba(248,201,78,0.05)", borderRadius: "12px", border: "1px solid #f8c94e" }}>
              <div style={{ fontSize: "1.5rem", marginBottom: "8px" }}>🔄</div>
              <div style={{ color: "#f8c94e", fontWeight: 700, marginBottom: "4px" }}>MIXTE</div>
              <div style={{ color: "var(--muted)", fontSize: "0.85rem", lineHeight: 1.5 }}>
                Score &lt; 60% — Le modèle hésite. Le texte contient des éléments positifs et négatifs.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stats;
