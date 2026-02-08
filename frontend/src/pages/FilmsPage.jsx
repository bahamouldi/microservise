import { useEffect, useState } from "react";
import { filmApi, genreApi } from "../api";
import { useAuth } from "../context/AuthContext";

export default function FilmsPage() {
  const { isAdmin } = useAuth();
  const [films, setFilms] = useState([]);
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", duration: 120, genreId: "", releaseDate: "" });

  const load = async () => {
    try {
      const [fRes, gRes] = await Promise.allSettled([filmApi.getAll(), genreApi.getAll()]);
      if (fRes.status === "fulfilled") setFilms(fRes.value.data);
      if (gRes.status === "fulfilled") setGenres(gRes.value.data);
    } catch (e) {
      setError("Impossible de charger les films. Le Film Service est-il démarré ?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        title: form.title,
        description: form.description || undefined,
        duration: parseInt(form.duration),
        genreId: form.genreId,
      };
      if (form.releaseDate) payload.releaseDate = new Date(form.releaseDate).toISOString();
      await filmApi.create(payload);
      setShowForm(false);
      setForm({ title: "", description: "", duration: 120, genreId: "", releaseDate: "" });
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Erreur création");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Supprimer ce film ?")) return;
    try {
      await filmApi.remove(id);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Erreur suppression");
    }
  };

  if (loading) return <div className="loading"><div className="spinner" /><p>Chargement...</p></div>;

  return (
    <>
      <div className="page-header">
        <h1>🎞️ Films</h1>
        <div>
          <span className="badge">{films.length} films</span>
          {isAdmin && (
            <button className="btn btn-primary" style={{ marginLeft: 12 }} onClick={() => setShowForm(true)}>
              + Ajouter
            </button>
          )}
        </div>
      </div>

      {error && <div className="error-box">{error}</div>}

      {films.length === 0 ? (
        <div className="empty-state">
          <div className="emoji">🎬</div>
          <p>Aucun film pour le moment</p>
          {isAdmin && (
            <button className="btn btn-primary" style={{ marginTop: 12 }} onClick={() => setShowForm(true)}>
              Ajouter le premier film
            </button>
          )}
        </div>
      ) : (
        <div className="card-grid">
          {films.map((f) => (
            <div className="card" key={f.id}>
              <div className="card-title">{f.title}</div>
              <div className="card-subtitle">{f.description || "Pas de description"}</div>
              <div className="card-meta">
                <span className="tag">⏱ {f.duration} min</span>
                {f.genre && <span className="tag warning">{f.genre.name}</span>}
                {f.releaseDate && (
                  <span className="tag">{new Date(f.releaseDate).toLocaleDateString("fr-FR")}</span>
                )}
              </div>
              {f.actors?.length > 0 && (
                <div className="card-meta" style={{ marginTop: 8 }}>
                  {f.actors.map((a) => (
                    <span className="tag success" key={a.id}>
                      {a.firstName} {a.lastName}
                    </span>
                  ))}
                </div>
              )}
              {isAdmin && (
                <div className="btn-group">
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(f.id)}>
                    Supprimer
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <div className="form-overlay" onClick={() => setShowForm(false)}>
          <div className="form-modal" onClick={(e) => e.stopPropagation()}>
            <h2>Ajouter un Film</h2>
            <form onSubmit={handleCreate}>
              <div className="form-group">
                <label>Titre</label>
                <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} />
              </div>
              <div className="form-group">
                <label>Durée (min)</label>
                <input type="number" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} min={1} required />
              </div>
              <div className="form-group">
                <label>Genre</label>
                <select value={form.genreId} onChange={(e) => setForm({ ...form, genreId: e.target.value })} required>
                  <option value="">Sélectionner un genre</option>
                  {genres.map((g) => (
                    <option key={g.id} value={g.id}>{g.name}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Date de sortie</label>
                <input type="date" value={form.releaseDate} onChange={(e) => setForm({ ...form, releaseDate: e.target.value })} />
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
