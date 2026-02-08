import { useEffect, useState } from "react";
import { sessionApi, roomApi, filmApi } from "../api";
import { useAuth } from "../context/AuthContext";

export default function SessionsPage() {
  const { isAdmin } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ startsAt: "", price: 10, filmId: "", roomId: "" });

  const load = async () => {
    try {
      const [sRes, rRes, fRes] = await Promise.allSettled([
        sessionApi.getAll(), roomApi.getAll(), filmApi.getAll()
      ]);
      if (sRes.status === "fulfilled") setSessions(sRes.value.data);
      if (rRes.status === "fulfilled") setRooms(rRes.value.data);
      if (fRes.status === "fulfilled") setFilms(fRes.value.data);
    } catch (e) {
      setError("Erreur de chargement");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const getFilmTitle = (filmId) => {
    const f = films.find((x) => x.id === filmId);
    return f ? f.title : filmId;
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await sessionApi.create({
        ...form,
        price: parseFloat(form.price),
        startsAt: new Date(form.startsAt).toISOString(),
      });
      setShowForm(false);
      setForm({ startsAt: "", price: 10, filmId: "", roomId: "" });
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Erreur");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Supprimer cette séance ?")) return;
    try {
      await sessionApi.remove(id);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Erreur");
    }
  };

  if (loading) return <div className="loading"><div className="spinner" /><p>Chargement...</p></div>;

  return (
    <>
      <div className="page-header">
        <h1>🕐 Séances</h1>
        <div>
          <span className="badge">{sessions.length} séances</span>
          {isAdmin && (
            <button className="btn btn-primary" style={{ marginLeft: 12 }} onClick={() => setShowForm(true)}>
              + Ajouter
            </button>
          )}
        </div>
      </div>

      {error && <div className="error-box">{error}</div>}

      {sessions.length === 0 ? (
        <div className="empty-state">
          <div className="emoji">🕐</div>
          <p>Aucune séance pour le moment</p>
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date & Heure</th>
                <th>Film</th>
                <th>Salle</th>
                <th>Cinéma</th>
                <th>Prix</th>
                {isAdmin && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {sessions.map((s) => (
                <tr key={s.id}>
                  <td>
                    <strong>{new Date(s.startsAt).toLocaleDateString("fr-FR")}</strong>
                    <br />
                    <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
                      {new Date(s.startsAt).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </td>
                  <td><span className="tag">{getFilmTitle(s.filmId)}</span></td>
                  <td>{s.room?.name || "—"}</td>
                  <td>{s.room?.cinema?.name || "—"}</td>
                  <td><strong>{s.price} €</strong></td>
                  {isAdmin && (
                    <td>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(s.id)}>Supprimer</button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showForm && (
        <div className="form-overlay" onClick={() => setShowForm(false)}>
          <div className="form-modal" onClick={(e) => e.stopPropagation()}>
            <h2>Ajouter une Séance</h2>
            <form onSubmit={handleCreate}>
              <div className="form-group">
                <label>Date & Heure</label>
                <input type="datetime-local" value={form.startsAt} onChange={(e) => setForm({ ...form, startsAt: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Prix (€)</label>
                <input type="number" step="0.5" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} min={0} required />
              </div>
              <div className="form-group">
                <label>Film</label>
                <select value={form.filmId} onChange={(e) => setForm({ ...form, filmId: e.target.value })} required>
                  <option value="">Sélectionner un film</option>
                  {films.map((f) => (
                    <option key={f.id} value={f.id}>{f.title} ({f.duration} min)</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Salle</label>
                <select value={form.roomId} onChange={(e) => setForm({ ...form, roomId: e.target.value })} required>
                  <option value="">Sélectionner une salle</option>
                  {rooms.map((r) => (
                    <option key={r.id} value={r.id}>{r.name} — {r.cinema?.name || ""} ({r.capacity} pl.)</option>
                  ))}
                </select>
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-outline" onClick={() => setShowForm(false)}>Annuler</button>
                <button type="submit" className="btn btn-primary">Créer</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
