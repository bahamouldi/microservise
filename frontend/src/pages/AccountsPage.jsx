import { useEffect, useState } from "react";
import { accountApi } from "../api";

export default function AccountsPage() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ login: "", password: "", roles: ["ROLE_USER"] });

  const load = async () => {
    try {
      const { data } = await accountApi.getAll();
      setAccounts(data);
    } catch (e) {
      setError("Impossible de charger les comptes. Le Auth Service est-il démarré ?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await accountApi.create(form);
      setShowForm(false);
      setForm({ login: "", password: "", roles: ["ROLE_USER"] });
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Erreur");
    }
  };

  if (loading) return <div className="loading"><div className="spinner" /><p>Chargement...</p></div>;

  return (
    <>
      <div className="page-header">
        <h1>👥 Comptes Utilisateurs</h1>
        <div>
          <span className="badge">{accounts.length} comptes</span>
          <button className="btn btn-primary" style={{ marginLeft: 12 }} onClick={() => setShowForm(true)}>
            + Créer un compte
          </button>
        </div>
      </div>

      {error && <div className="error-box">{error}</div>}

      {accounts.length === 0 ? (
        <div className="empty-state">
          <div className="emoji">👥</div>
          <p>Aucun compte utilisateur</p>
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Login</th>
                <th>UID</th>
                <th>Rôles</th>
                <th>Statut</th>
                <th>Créé le</th>
              </tr>
            </thead>
            <tbody>
              {accounts.map((a) => (
                <tr key={a.uid}>
                  <td><strong>{a.login}</strong></td>
                  <td style={{ fontFamily: "monospace", fontSize: "0.8rem" }}>{a.uid.slice(0, 8)}...</td>
                  <td>
                    {a.roles?.map((r) => (
                      <span className={`tag ${r === "ROLE_ADMIN" ? "warning" : "success"}`} key={r} style={{ marginRight: 4 }}>
                        {r}
                      </span>
                    ))}
                  </td>
                  <td>
                    <span className={`status ${a.status === "open" ? "confirmed" : "canceled"}`}>
                      {a.status === "open" ? "✅ Actif" : "❌ Fermé"}
                    </span>
                  </td>
                  <td>{new Date(a.createdAt).toLocaleDateString("fr-FR")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showForm && (
        <div className="form-overlay" onClick={() => setShowForm(false)}>
          <div className="form-modal" onClick={(e) => e.stopPropagation()}>
            <h2>Créer un Compte</h2>
            <form onSubmit={handleCreate}>
              <div className="form-group">
                <label>Login</label>
                <input value={form.login} onChange={(e) => setForm({ ...form, login: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Mot de passe</label>
                <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Rôle</label>
                <select value={form.roles[0]} onChange={(e) => setForm({ ...form, roles: [e.target.value] })}>
                  <option value="ROLE_USER">Utilisateur</option>
                  <option value="ROLE_ADMIN">Administrateur</option>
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
