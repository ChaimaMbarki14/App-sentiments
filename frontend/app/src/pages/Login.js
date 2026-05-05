import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/global.css";
function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [alert, setAlert] = useState({ msg: "", type: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const doLogin = async () => {
    if (!username || !password) {
      setAlert({ msg: "Remplissez tous les champs", type: "error" });
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
 const data = await res.json();
      if (data.token) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("username", username);
        navigate("/dashboard");
      } else {
        setAlert({ msg: "Identifiants incorrects", type: "error" });
      }
    } catch {
      setAlert({ msg: "Erreur de connexion au serveur", type: "error" });
    }
    setLoading(false);
  };
  return (
    <div className="auth-page">
      <div className="bg-orbs">
        <div className="orb orb1"></div>
        <div className="orb orb2"></div>
      </div>
      <nav className="navbar">
        <Link to="/" className="nav-logo">SentimentAI</Link>
<div></div>
        <Link to="/register" className="nav-btn">S'inscrire</Link>
      </nav>
      <div className="auth-card">
        <div className="auth-title">Bon retour 👋</div>
        <div className="auth-sub">Connectez-vous à votre compte</div>
        {alert.msg && (
          <div className={`alert alert-${alert.type}`}>{alert.msg}</div>
        )}
        <div className="form-group">
          <label className="form-label">Nom d'utilisateur</label>
          <input
            className="form-input"
            type="text"
            placeholder="votre_username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && doLogin()}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Mot de passe</label>
 <input
            className="form-input"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && doLogin()}
          />
        </div>
        <button className="btn-primary" onClick={doLogin} disabled={loading}>
          {loading ? "Connexion..." : "Se connecter →"}
        </button>
        <div className="auth-switch">
          Pas encore de compte ? <Link to="/register">S'inscrire</Link>
        </div>
      </div>
    </div>
  );
}
export default Login;
