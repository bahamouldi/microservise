import { useEffect, useState } from "react";
import { roomApi, cinemaApi } from "../api";

export default function RoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [cinemas, setCinemas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", capacity: 100, cinemaId: "" });

  const load = async () => {
    try {
      const [roomRes, cinemaRes] = await Promise.allSettled([roomApi.getAll(), cinemaApi.getAll()]);
      if (roomRes.status === "fulfilled") setRooms(roomRes.value.data);
      if (cinemaRes.status === "fulfilled") setCinemas(cinemaRes.value.data);
    } catch (e) {
      setError("Erreur de chargement");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await roomApi.create({ ...form, capacity: parseInt(form.capacity) });
      setShowForm(false);
      setForm({ name: "", capacity: 100, cinemaId: "" });
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Erreur");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Supprimer cette salle ?")) return;
    try {
      await roomApi.remove(id);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Erreur");
    }
  };

  if (loading) return <div className="loading"><div className="spinner" /><p>Chargement...</p></div>;

  return (
    <>
      <div className="page-header">
        <h1>🚪 Salles</h1>
        <div>
          <span className="badge">{rooms.length} salles</span>
          <button className="btn btn-primary" style={{ marginLeft: 12 }} onClick={() => setShowForm(true)}>
            + Ajouter
          </button>
        </div>
      </div>

      {error && <div className="error-box">{error}</div>}

      {rooms.length === 0 ? (
        <div className="empty-state">
          <div className="emoji">🚪</div>
          <p>Aucune salle pour le moment</p>
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Nom</th>
                <th>Capacité</th>
                <th>Cinéma</th>
                <th>Séances</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rooms.map((r) => (
                <tr key={r.id}>
                  <td><strong>{r.name}</strong></td>
                  <td>{r.capacity} places</td>
                  <td>{r.cinema?.name || r.cinemaId}</td>
                  <td><span className="tag">{r.sessions?.length || 0} séances</span></td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(r.id)}>Supprimer</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showForm && (
        <div className="form-overlay" onClick={() => setShowForm(false)}>
          <div className="form-modal" onClick={(e) => e.stopPropagation()}>
            <h2>Ajouter une Salle</h2>
            <form onSubmit={handleCreate}>
              <div className="form-group">
                <label>Nom</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Salle 1" required />
              </div>
              <div className="form-group">
                <label>Capacité</label>
                <input type="number" value={form.capacity} onChange={(e) => setForm({ ...form, capacity: e.target.value })} min={1} required />
              </div>
              <div className="form-group">
                <label>Cinéma</label>
                <select value={form.cinemaId} onChange={(e) => setForm({ ...form, cinemaId: e.target.value })} required>
                  <option value="">Sélectionner un cinéma</option>
                  {cinemas.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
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
