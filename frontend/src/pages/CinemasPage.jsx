import { useEffect, useState } from "react";
import { cinemaApi } from "../api";

export default function CinemasPage() {
  const [cinemas, setCinemas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", address: "", city: "" });

  const load = async () => {
    try {
      const { data } = await cinemaApi.getAll();
      setCinemas(data);
    } catch (e) {
      setError("Impossible de charger les cinémas. Le Cinema Service est-il démarré ?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await cinemaApi.create(form);
      setShowForm(false);
      setForm({ name: "", address: "", city: "" });
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Erreur");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Supprimer ce cinéma ?")) return;
    try {
      await cinemaApi.remove(id);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Erreur suppression");
    }
  };

  if (loading) return <div className="loading"><div className="spinner" /><p>Chargement...</p></div>;

  return (
    <>
      <div className="page-header">
        <h1>🏛️ Cinémas</h1>
        <div>
          <span className="badge">{cinemas.length} cinémas</span>
          <button className="btn btn-primary" style={{ marginLeft: 12 }} onClick={() => setShowForm(true)}>
            + Ajouter
          </button>
        </div>
      </div>

      {error && <div className="error-box">{error}</div>}

      {cinemas.length === 0 ? (
        <div className="empty-state">
          <div className="emoji">🏛️</div>
          <p>Aucun cinéma pour le moment</p>
        </div>
      ) : (
        <div className="card-grid">
          {cinemas.map((c) => (
            <div className="card" key={c.id}>
              <div className="card-title">{c.name}</div>
              <div className="card-subtitle">
                {c.address && `📍 ${c.address}`} {c.city && `— ${c.city}`}
              </div>
              <div className="card-meta">
                <span className="tag">🚪 {c.rooms?.length || 0} salles</span>
                <span className="tag warning">
                  {new Date(c.createdAt).toLocaleDateString("fr-FR")}
                </span>
              </div>
              {c.rooms?.length > 0 && (
                <div style={{ marginTop: 12 }}>
                  <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: 6 }}>Salles :</div>
                  <div className="card-meta">
                    {c.rooms.map((r) => (
                      <span className="tag success" key={r.id}>{r.name} ({r.capacity} places)</span>
                    ))}
                  </div>
                </div>
              )}
              <div className="btn-group">
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(c.id)}>Supprimer</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <div className="form-overlay" onClick={() => setShowForm(false)}>
          <div className="form-modal" onClick={(e) => e.stopPropagation()}>
            <h2>Ajouter un Cinéma</h2>
            <form onSubmit={handleCreate}>
              <div className="form-group">
                <label>Nom</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Adresse</label>
                <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Ville</label>
                <input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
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
