import { useState } from "react";
import Sidebar from "./Sidebar";
import "../styles/global.css";

function Analyze() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const getLabel = (label, score) => {
    if (score < 60) return "MIXTE";
    return label;
  };

  const getEmoji = (label) => {
    if (label === "POSITIVE") return "😊";
    if (label === "NEGATIVE") return "😞";
    return "😐";
  };

  const getLabelFR = (label) => {
    if (label === "POSITIVE") return "POSITIF";
    if (label === "NEGATIVE") return "NÉGATIF";
    return "MIXTE";
  };

  const getColor = (label) => {
    if (label === "POSITIVE") return "var(--positive)";
    if (label === "NEGATIVE") return "var(--negative)";
    return "#f5a623";
  };

  const doAnalyze = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("http://localhost:8000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();
      const rawLabel = data.label || "POSITIVE";
      const score = Math.round((data.score || 0) * 100);
      const label = getLabel(rawLabel, score);

      setResult({ label, score });

      // Sauvegarder dans localStorage avec clé par utilisateur
      const currentUser = localStorage.getItem("username") || "guest";
      const history = JSON.parse(localStorage.getItem(`history_${currentUser}`) || "[]");
      history.unshift({
        text,
        label,
        score,
        date: new Date().toLocaleDateString("fr-FR")
      });
      if (history.length > 50) history.pop();
      localStorage.setItem(`history_${currentUser}`, JSON.stringify(history));

    } catch {
      setResult({ error: "Erreur de connexion au backend" });
    }
    setLoading(false);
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
          <div className="page-title">Analyser un texte</div>
          <div className="page-desc">Entrez votre texte pour détecter son sentiment</div>
        </div>
        <div className="analyze-layout">

          {/* Input */}
          <div className="card" style={{ borderRadius: "20px", padding: "32px" }}>
            <div className="card-title">Votre texte</div>
            <textarea
              className="analyze-textarea"
              placeholder="Entrez votre texte ici... Ex: I love this product, it's amazing!"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <div className="char-count">{text.length} caractères</div>
            <button
              className="analyze-btn"
              onClick={doAnalyze}
              disabled={loading || !text.trim()}
            >
              {loading ? (
                <><div className="spinner"></div> Analyse en cours...</>
              ) : (
                "🔍 Analyser le sentiment"
              )}
            </button>
          </div>

          {/* Résultat */}
          <div className="result-card">
            {!result && !loading && (
              <div style={{ color: "var(--muted)", textAlign: "center" }}>
                <div style={{ fontSize: "3rem", marginBottom: "12px" }}>💬</div>
                <div>Le résultat apparaîtra ici</div>
              </div>
            )}

            {loading && (
              <div style={{ color: "var(--muted)", textAlign: "center" }}>
                <div className="spinner" style={{ margin: "0 auto 16px", width: "40px", height: "40px", borderWidth: "3px" }}></div>
                <div>Analyse en cours...</div>
              </div>
            )}

            {result && result.error && (
              <div style={{ color: "var(--negative)", textAlign: "center" }}>
                <div style={{ fontSize: "2.5rem", marginBottom: "12px" }}>⚠️</div>
                <div>{result.error}</div>
              </div>
            )}

            {result && !result.error && (
              <div style={{ width: "100%", textAlign: "center" }}>
                <div className="result-emoji">
                  {getEmoji(result.label)}
                </div>
                <div
                  className={`result-label ${result.label}`}
                  style={{ color: getColor(result.label) }}
                >
                  {getLabelFR(result.label)}
                </div>
                {result.label === "MIXTE" && (
                  <div style={{ color: "var(--muted)", fontSize: "0.85rem", marginBottom: "8px" }}>
                    Sentiment ambigu ou neutre
                  </div>
                )}
                <div style={{ color: "var(--muted)", fontSize: "0.9rem", marginBottom: "12px" }}>
                  Score de confiance
                </div>
                <div
                  className={`score-big ${result.label}`}
                  style={{ color: getColor(result.label) }}
                >
                  {result.score}%
                </div>
                <div style={{ width: "100%", height: "6px", background: "var(--surface2)", borderRadius: "3px", marginTop: "12px" }}>
                  <div style={{
                    height: "100%",
                    borderRadius: "3px",
                    width: `${result.score}%`,
                    background: getColor(result.label),
                    transition: "width 0.8s ease"
                  }}></div>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default Analyze;
