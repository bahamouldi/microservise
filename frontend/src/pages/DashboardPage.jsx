import { useEffect, useState } from "react";
import { filmApi, cinemaApi, sessionApi, bookingApi } from "../api";
import { useAuth } from "../context/AuthContext";

export default function DashboardPage() {
  const { user, isAdmin } = useAuth();
  const [stats, setStats] = useState({ films: 0, cinemas: 0, sessions: 0, bookings: 0 });
  const [sessions, setSessions] = useState([]);
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.allSettled([
      filmApi.getAll(),
      cinemaApi.getAll(),
      sessionApi.getAll(),
      bookingApi.getAll(),
    ]).then(([filmsRes, cinemas, sessionsRes, bookings]) => {
      const filmsList = filmsRes.status === "fulfilled" ? filmsRes.value.data : [];
      const sessionsList = sessionsRes.status === "fulfilled" ? sessionsRes.value.data : [];
      setFilms(filmsList);
      setSessions(sessionsList);
      setStats({
        films: filmsList.length,
        cinemas: cinemas.status === "fulfilled" ? cinemas.value.data.length : 0,
        sessions: sessionsList.length,
        bookings: bookings.status === "fulfilled" ? bookings.value.data.length : 0,
      });
      setLoading(false);
    });
  }, []);

  const getFilmTitle = (filmId) => {
    const f = films.find((x) => x.id === filmId);
    return f ? f.title : "—";
  };

  // For users: show upcoming sessions
  const upcomingSessions = sessions
    .filter((s) => new Date(s.startsAt) > new Date())
    .sort((a, b) => new Date(a.startsAt) - new Date(b.startsAt))
    .slice(0, 5);

  return (
    <>
      <div className="dashboard-welcome">
        <h1>
          {isAdmin ? "🛡️" : "👋"} Bienvenue, {user?.login}
        </h1>
        <p>
          {isAdmin
            ? "Tableau de bord administrateur — Gestion complète de la plateforme"
            : "Découvrez les films et séances disponibles, et réservez vos places"}
        </p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{loading ? "..." : stats.films}</div>
          <div className="stat-label">🎞️ Films</div>
        </div>
        {isAdmin && (
          <div className="stat-card">
            <div className="stat-value">{loading ? "..." : stats.cinemas}</div>
            <div className="stat-label">🏛️ Cinémas</div>
          </div>
        )}
        <div className="stat-card">
          <div className="stat-value">{loading ? "..." : stats.sessions}</div>
          <div className="stat-label">🕐 Séances</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{loading ? "..." : stats.bookings}</div>
          <div className="stat-label">🎫 Réservations</div>
        </div>
      </div>

      {/* User view: upcoming sessions */}
      {!isAdmin && upcomingSessions.length > 0 && (
        <div className="card" style={{ marginTop: 20 }}>
          <h2 style={{ marginBottom: 16 }}>🕐 Prochaines séances</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Date & Heure</th>
                  <th>Film</th>
                  <th>Salle</th>
                  <th>Cinéma</th>
                  <th>Prix</th>
                </tr>
              </thead>
              <tbody>
                {upcomingSessions.map((s) => (
                  <tr key={s.id}>
                    <td>
                      <strong>{new Date(s.startsAt).toLocaleDateString("fr-FR")}</strong>{" "}
                      {new Date(s.startsAt).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}
                    </td>
                    <td><span className="tag">{getFilmTitle(s.filmId)}</span></td>
                    <td>{s.room?.name || "—"}</td>
                    <td>{s.room?.cinema?.name || "—"}</td>
                    <td><strong>{s.price} €</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Admin view: architecture table */}
      {isAdmin && (
        <div className="card" style={{ marginTop: 20 }}>
          <h2 style={{ marginBottom: 16 }}>🏗️ Architecture Microservices</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Service</th>
                  <th>Port</th>
                  <th>Description</th>
                  <th>Swagger</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><span className="tag">Auth Service</span></td>
                  <td>3000</td>
                  <td>Authentification, Comptes, Tokens</td>
                  <td><a href="http://localhost:3000/api" target="_blank" rel="noreferrer">Swagger</a></td>
                </tr>
                <tr>
                  <td><span className="tag">Film Service</span></td>
                  <td>3001</td>
                  <td>Catalogue de films, Genres, Acteurs</td>
                  <td><a href="http://localhost:3001/api-docs" target="_blank" rel="noreferrer">Swagger</a></td>
                </tr>
                <tr>
                  <td><span className="tag">Cinema Service</span></td>
                  <td>3002</td>
                  <td>Cinémas, Salles, Séances</td>
                  <td><a href="http://localhost:3002/api-docs" target="_blank" rel="noreferrer">Swagger</a></td>
                </tr>
                <tr>
                  <td><span className="tag">Booking Service</span></td>
                  <td>3004</td>
                  <td>Réservations, Tickets</td>
                  <td><a href="http://localhost:3004/api-docs" target="_blank" rel="noreferrer">Swagger</a></td>
                </tr>
                <tr>
                  <td><span className="tag warning">API Gateway</span></td>
                  <td>3005</td>
                  <td>Point d'entrée unique</td>
                  <td><a href="http://localhost:3005/api-docs" target="_blank" rel="noreferrer">Swagger</a></td>
                </tr>
                <tr>
                  <td><span className="tag success">Frontend</span></td>
                  <td>5173</td>
                  <td>Interface utilisateur React</td>
                  <td>—</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}
