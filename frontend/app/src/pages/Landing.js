import { Link } from "react-router-dom";
import "../styles/global.css";

function Landing() {
  return (
    <div className="landing">
      <div className="bg-orbs">
        <div className="orb orb1"></div>
        <div className="orb orb2"></div>
        <div className="orb orb3"></div>
      </div>
      <nav className="navbar">
        <div className="nav-logo">SentimentAI</div>
        <div className="nav-links">
          <Link to="/login" className="nav-link">Connexion</Link>
        </div>
        <Link to="/register" className="nav-btn">Commencer →</Link>
      </nav>
      <div className="hero">
        <div className="hero-badge">✨ Propulsé par DistilBERT</div>
        <h1 className="hero-title">
          Analysez vos textes avec l'<span>Intelligence Artificielle</span>
        </h1>
        <p className="hero-desc">
          Détectez instantanément les émotions dans vos textes grâce à des modèles NLP de pointe. Simple, rapide, précis.
        </p>
        <div className="hero-btns">
          <Link to="/register" className="btn-big">Créer un compte</Link>
          <Link to="/login" className="btn-outline">Se connecter</Link>
        </div>
      </div>
      <div className="features">
        <div className="feature-card">
          <div className="feature-icon">🧠</div>
          <div className="feature-title">IA Avancée</div>
          <div className="feature-desc">Modèle DistilBERT fine-tuné sur des millions de textes pour une précision maximale.</div>
        </div>
        <div className="feature-card">
          <div className="feature-icon">⚡</div>
          <div className="feature-title">Temps Réel</div>
          <div className="feature-desc">Résultats instantanés avec score de confiance détaillé pour chaque analyse.</div>
        </div>
        <div className="feature-card">
          <div className="feature-icon">📊</div>
          <div className="feature-title">Dashboard</div>
          <div className="feature-desc">Visualisez vos statistiques avec des graphiques interactifs et un historique complet.</div>
        </div>
      </div>
    </div>
  );
}

export default Landing;
