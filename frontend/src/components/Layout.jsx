import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const { user, logout, isAdmin } = useAuth();

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="logo">🎬 Cinema</div>
        <div className="subtitle">Microservices Platform</div>

        <nav>
          <NavLink to="/" end className={({ isActive }) => isActive ? "active" : ""}>
            📊 Dashboard
          </NavLink>

          <div className="nav-section">Catalogue</div>
          <NavLink to="/films" className={({ isActive }) => isActive ? "active" : ""}>
            🎞️ Films
          </NavLink>

          {isAdmin && (
            <>
              <div className="nav-section">Infrastructure</div>
              <NavLink to="/cinemas" className={({ isActive }) => isActive ? "active" : ""}>
                🏛️ Cinémas
              </NavLink>
              <NavLink to="/rooms" className={({ isActive }) => isActive ? "active" : ""}>
                🚪 Salles
              </NavLink>
            </>
          )}

          <div className="nav-section">{isAdmin ? "Programmation" : "Programme"}</div>
          <NavLink to="/sessions" className={({ isActive }) => isActive ? "active" : ""}>
            🕐 Séances
          </NavLink>

          <div className="nav-section">Réservation</div>
          <NavLink to="/bookings" className={({ isActive }) => isActive ? "active" : ""}>
            🎫 {isAdmin ? "Toutes les réservations" : "Mes réservations"}
          </NavLink>

          {isAdmin && (
            <>
              <div className="nav-section">Administration</div>
              <NavLink to="/accounts" className={({ isActive }) => isActive ? "active" : ""}>
                👥 Comptes
              </NavLink>
            </>
          )}
        </nav>

        <div style={{ marginTop: "auto", paddingTop: 32, borderTop: "1px solid var(--border)" }}>
          <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: 8 }}>
            Connecté: <strong style={{ color: "var(--text)" }}>{user?.login}</strong>
            <span style={{
              marginLeft: 8,
              fontSize: "0.7rem",
              padding: "2px 8px",
              borderRadius: 4,
              background: isAdmin ? "#f59e0b" : "#10b981",
              color: "#000",
              fontWeight: 600,
            }}>
              {isAdmin ? "🛡️ Admin" : "👤 User"}
            </span>
          </div>
          <button className="btn btn-outline btn-sm" onClick={logout} style={{ width: "100%" }}>
            🚪 Déconnexion
          </button>
        </div>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
