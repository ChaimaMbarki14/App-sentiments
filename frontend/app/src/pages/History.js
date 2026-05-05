import { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import "../styles/global.css";

function History() {
  const [history, setHistory] = useState([]);
  const [filter, setFilter] = useState("all");

  // Récupérer l'utilisateur connecté depuis localStorage
  const currentUser = localStorage.getItem("username") || "guest";

  useEffect(() => {
    // Clé unique par utilisateur : "history_chaima", "history_alice"...
    const saved = JSON.parse(localStorage.getItem(`history_${currentUser}`) || "[]");
    setHistory(saved);
  }, [currentUser]);

  const filtered = filter === "all" ? history : history.filter((h) => h.label === filter);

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
    return "var(--mixed, #f5a623)";
  };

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
          <div className="page-title">Historique</div>
          <div className="page-desc">
            Analyses de <strong>{currentUser}</strong> ({history.length})
          </div>
        </div>

        {/* Filtres — ajout MIXTE */}
        <div className="history-filters">
          {[
            ["all", "Tous"],
            ["POSITIVE", "😊 Positifs"],
            ["NEGATIVE", "😞 Négatifs"],
            ["MIXTE", "😐 Mixtes"],
          ].map(([val, label]) => (
            <button
              key={val}
              className={`filter-btn ${filter === val ? "active" : ""}`}
              onClick={() => setFilter(val)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="card">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Texte analysé</th>
                  <th>Sentiment</th>
                  <th>Score</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan="4" style={{ color: "var(--muted)", textAlign: "center", padding: "40px" }}>
                      Aucune analyse trouvée
                    </td>
                  </tr>
                ) : (
                  filtered.map((item, i) => (
                    <tr key={i}>
                      <td style={{ maxWidth: "350px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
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
                            <div
                              className="score-fill"
                              style={{
                                width: `${item.score}%`,
                                background: getScoreColor(item.label),
                              }}
                            ></div>
                          </div>
                          <span style={{ fontSize: "0.82rem", color: "var(--muted)" }}>
                            {item.score}%
                          </span>
                        </div>
                      </td>
                      <td style={{ color: "var(--muted)", fontSize: "0.85rem" }}>
                        {item.date || "—"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default History;
