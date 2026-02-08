import { useEffect, useState } from "react";
import { bookingApi, sessionApi, filmApi } from "../api";
import { useAuth } from "../context/AuthContext";

export default function BookingsPage() {
  const { user, isAdmin } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ sessionId: "", nbTickets: 1, price: "" });

  const load = async () => {
    try {
      const [bRes, sRes, fRes] = await Promise.allSettled([bookingApi.getAll(), sessionApi.getAll(), filmApi.getAll()]);
      if (bRes.status === "fulfilled") {
        const allBookings = bRes.value.data;
        // Admin sees all bookings, User sees only their own
        if (isAdmin) {
          setBookings(allBookings);
        } else {
          setBookings(allBookings.filter((b) => b.userId === user?.uid));
        }
      }
      if (sRes.status === "fulfilled") setSessions(sRes.value.data);
      if (fRes.status === "fulfilled") setFilms(fRes.value.data);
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
      // Build tickets array with proper UUIDs for seatIds
      const nbTickets = parseInt(form.nbTickets) || 1;
      const tickets = Array.from({ length: nbTickets }, () => ({
        seatId: crypto.randomUUID(),
        price: parseFloat(form.price),
      }));
      await bookingApi.create({
        userId: user?.uid, // Use actual logged-in user's UID
        sessionId: form.sessionId,
        tickets,
      });
      setShowForm(false);
      setForm({ sessionId: "", nbTickets: 1, price: "" });
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Erreur");
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await bookingApi.updateStatus(id, status);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Erreur");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Supprimer cette réservation ?")) return;
    try {
      await bookingApi.remove(id);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Erreur");
    }
  };

  const getFilmName = (filmId) => {
    const f = films.find((x) => x.id === filmId);
    return f?.title || "Film inconnu";
  };

  const getSessionInfo = (sessionId) => {
    const s = sessions.find((x) => x.id === sessionId);
    if (!s) return sessionId;
    return `🎬 ${getFilmName(s.filmId)} — ${s.room?.cinema?.name || ""} — ${s.room?.name || ""} — ${new Date(s.startsAt).toLocaleString("fr-FR")}`;
  };

  if (loading) return <div className="loading"><div className="spinner" /><p>Chargement...</p></div>;

  return (
    <>
      <div className="page-header">
        <h1>🎫 {isAdmin ? "Toutes les Réservations" : "Mes Réservations"}</h1>
        <div>
          <span className="badge">{bookings.length} réservations</span>
          <button className="btn btn-primary" style={{ marginLeft: 12 }} onClick={() => setShowForm(true)}>
            + Réserver
          </button>
        </div>
      </div>

      {error && <div className="error-box">{error}</div>}

      {bookings.length === 0 ? (
        <div className="empty-state">
          <div className="emoji">🎫</div>
          <p>Aucune réservation pour le moment</p>
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Séance</th>
                <th>Tickets</th>
                <th>Statut</th>
                <th>Date</th>
                {isAdmin && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td style={{ fontFamily: "monospace", fontSize: "0.8rem" }}>{b.id.slice(0, 8)}...</td>
                  <td style={{ fontSize: "0.85rem" }}>{getSessionInfo(b.sessionId)}</td>
                  <td>
                    <span className="tag">{b.tickets?.length || 0} ticket(s)</span>
                    {b.tickets?.length > 0 && (
                      <span className="tag warning" style={{ marginLeft: 4 }}>
                        {b.tickets.reduce((sum, t) => sum + t.price, 0).toFixed(2)} €
                      </span>
                    )}
                  </td>
                  <td>
                    <span className={`status ${b.status.toLowerCase()}`}>
                      {b.status === "PENDING" && "⏳"} 
                      {b.status === "CONFIRMED" && "✅"} 
                      {b.status === "CANCELED" && "❌"} 
                      {b.status}
                    </span>
                  </td>
                  <td>{new Date(b.createdAt).toLocaleDateString("fr-FR")}</td>
                  {isAdmin && (
                    <td>
                      <div className="btn-group" style={{ margin: 0 }}>
                        {b.status === "PENDING" && (
                          <button className="btn btn-primary btn-sm" onClick={() => handleStatusChange(b.id, "CONFIRMED")}>
                            Confirmer
                          </button>
                        )}
                        {b.status !== "CANCELED" && (
                          <button className="btn btn-outline btn-sm" onClick={() => handleStatusChange(b.id, "CANCELED")}>
                            Annuler
                          </button>
                        )}
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(b.id)}>
                          🗑
                        </button>
                      </div>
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
            <h2>Nouvelle Réservation</h2>
            <form onSubmit={handleCreate}>
              <div className="form-group">
                <label>Réservé par</label>
                <input value={`${user?.login} (${user?.uid?.slice(0, 8)}...)`} disabled style={{ background: "var(--bg-secondary)", color: "var(--text-muted)" }} />
              </div>
              <div className="form-group">
                <label>Séance</label>
                <select value={form.sessionId} onChange={(e) => {
                  const ses = sessions.find((s) => s.id === e.target.value);
                  setForm({ ...form, sessionId: e.target.value, price: ses?.price || form.price });
                }} required>
                  <option value="">Sélectionner une séance</option>
                  {sessions.filter((s) => new Date(s.startsAt) > new Date()).map((s) => (
                    <option key={s.id} value={s.id}>
                      🎬 {getFilmName(s.filmId)} — {s.room?.cinema?.name} — {s.room?.name} — {new Date(s.startsAt).toLocaleString("fr-FR")} ({s.price}€)
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Nombre de tickets</label>
                <input type="number" value={form.nbTickets} onChange={(e) => setForm({ ...form, nbTickets: e.target.value })} min={1} max={10} required />
              </div>
              {form.sessionId && (
                <div className="form-group">
                  <label>💲 Prix par ticket (fixé par la séance)</label>
                  <input type="text" value={form.price ? `${form.price} €` : "—"} disabled style={{ background: "var(--bg-secondary)", color: "var(--text-muted)", fontWeight: 600 }} />
                </div>
              )}
              {form.sessionId && form.price && (
                <div style={{ padding: "12px 16px", background: "linear-gradient(135deg, var(--bg-secondary), var(--bg))", borderRadius: 8, marginBottom: 16, fontSize: "0.95rem", border: "1px solid var(--border)" }}>
                  🎫 {form.nbTickets} ticket(s) × {form.price}€ = <strong style={{ fontSize: "1.1rem", color: "var(--primary)" }}>{((parseInt(form.nbTickets) || 1) * parseFloat(form.price || 0)).toFixed(2)} €</strong>
                </div>
              )}
              <div className="form-actions">
                <button type="button" className="btn btn-outline" onClick={() => setShowForm(false)}>Annuler</button>
                <button type="submit" className="btn btn-primary">Réserver</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
