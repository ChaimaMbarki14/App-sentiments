import { Link, useNavigate, useLocation } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const username = localStorage.getItem("username") || "utilisateur";

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/login");
  };

  const items = [
    { path: "/dashboard", icon: "📊", label: "Dashboard" },
    { path: "/analyze",   icon: "🔍", label: "Analyser" },
    { path: "/history",   icon: "📋", label: "Historique" },
    { path: "/stats",     icon: "📈", label: "Statistiques" },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-menu">
        {items.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`sidebar-item ${location.pathname === item.path ? "active" : ""}`}
          >
            <span className="sidebar-icon">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </div>
      <div className="sidebar-bottom">
        <div className="sidebar-user">
          <div className="avatar">{username[0].toUpperCase()}</div>
          <div>
            <div className="sidebar-username">{username}</div>
            <div className="sidebar-role">Utilisateur</div>
          </div>
        </div>
        <button className="logout-btn" onClick={logout}>
          🚪 Déconnexion
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
