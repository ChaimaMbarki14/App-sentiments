import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/global.css";

function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [alert, setAlert] = useState({ msg: "", type: "" });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const doRegister = async () => {
    if (!username || !password) {
      setAlert({ msg: "Remplissez tous les champs", type: "error" }); return;
    }
    if (password !== confirm) {
      setAlert({ msg: "Les mots de passe ne correspondent pas", type: "error" }); return;
    }
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (data.msg) {
        setDone(true);
      } else {
        setAlert({ msg: "Erreur lors de la création", type: "error" });
      }
    } catch {
      setAlert({ msg: "Erreur de connexion au serveur", type: "error" });
    }
    setLoading(false);
  };

  if (done) {
    return (
      <div className="auth-page">
        <div className="bg-orbs">
          <div className="orb orb1"></div>
          <div className="orb orb2"></div>
        </div>
        <nav className="navbar">
          <Link to="/" className="nav-logo">SentimentAI</Link>
        </nav>
        <div className="auth-card" style={{ textAlign: "center" }}>
          <div style={{ fontSize: "3rem", marginBottom: "16px" }}>🎉</div>
          <div className="auth-title">Compte créé !</div>
          <div className="auth-sub" style={{ marginBottom: "32px" }}>
            Votre compte a été créé avec succès.
          </div>
          <Link to="/login" className="btn-primary"
            style={{ display: "block", textDecoration: "none", textAlign: "center" }}>
            Se connecter →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="bg-orbs">
        <div className="orb orb1"></div>
        <div className="orb orb2"></div>
      </div>
      <nav className="navbar">
        <Link to="/" className="nav-logo">SentimentAI</Link>
        <div></div>
        <Link to="/login" className="nav-btn">Connexion</Link>
      </nav>
      <div className="auth-card">
        <div className="auth-title">Créer un compte</div>
        <div className="auth-sub">Commencez votre analyse dès maintenant</div>
        {alert.msg && (
          <div className={`alert alert-${alert.type}`}>{alert.msg}</div>
        )}
        <div className="form-group">
          <label className="form-label">Nom d'utilisateur</label>
          <input className="form-input" type="text" placeholder="votre_username"
            value={username} onChange={(e) => setUsername(e.target.value)} />
        </div>
        <div className="form-group">
          <label className="form-label">Mot de passe</label>
          <input className="form-input" type="password" placeholder="••••••••"
            value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <div className="form-group">
          <label className="form-label">Confirmer le mot de passe</label>
          <input className="form-input" type="password" placeholder="••••••••"
            value={confirm} onChange={(e) => setConfirm(e.target.value)} />
        </div>
        <button className="btn-primary" onClick={doRegister} disabled={loading}>
          {loading ? "Création..." : "Créer mon compte →"}
        </button>
        <div className="auth-switch">
          Déjà un compte ? <a href="/login">Se connecter</a>
        </div>
      </div>
    </div>
  );
}

export default Register;
