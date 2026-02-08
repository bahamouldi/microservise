import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
});

// Intercept to add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ── Auth ────────────────────────────────────────────
export const authApi = {
  login: (login, password) =>
    api.post("/token", { login, password, from: "frontend" }),
  validate: (accessToken) => api.get(`/validate/${accessToken}`),
  refresh: (refreshToken) =>
    api.post(`/refresh-token/${refreshToken}/token`),
};

// ── Account ─────────────────────────────────────────
export const accountApi = {
  getAll: () => api.get("/account"),
  getOne: (uid) => api.get(`/account/${uid}`),
  create: (data) => api.post("/account", data),
  update: (uid, data) => api.put(`/account/${uid}`, data),
};

// ── Films ───────────────────────────────────────────
export const filmApi = {
  getAll: () => api.get("/films"),
  getOne: (id) => api.get(`/films/${id}`),
  create: (data) => api.post("/films", data),
  update: (id, data) => api.patch(`/films/${id}`, data),
  remove: (id) => api.delete(`/films/${id}`),
};

// ── Genres ──────────────────────────────────────────
export const genreApi = {
  getAll: () => api.get("/genres"),
  create: (data) => api.post("/genres", data),
  remove: (id) => api.delete(`/genres/${id}`),
};

// ── Cinemas ─────────────────────────────────────────
export const cinemaApi = {
  getAll: () => api.get("/cinemas"),
  getOne: (id) => api.get(`/cinemas/${id}`),
  create: (data) => api.post("/cinemas", data),
  update: (id, data) => api.patch(`/cinemas/${id}`, data),
  remove: (id) => api.delete(`/cinemas/${id}`),
  getRooms: (id) => api.get(`/cinemas/${id}/rooms`),
};

// ── Rooms ───────────────────────────────────────────
export const roomApi = {
  getAll: () => api.get("/rooms"),
  getOne: (id) => api.get(`/rooms/${id}`),
  create: (data) => api.post("/rooms", data),
  update: (id, data) => api.patch(`/rooms/${id}`, data),
  remove: (id) => api.delete(`/rooms/${id}`),
  getSessions: (id) => api.get(`/rooms/${id}/sessions`),
};

// ── Sessions ────────────────────────────────────────
export const sessionApi = {
  getAll: (filmId) =>
    api.get("/sessions", { params: filmId ? { filmId } : {} }),
  getOne: (id) => api.get(`/sessions/${id}`),
  create: (data) => api.post("/sessions", data),
  update: (id, data) => api.patch(`/sessions/${id}`, data),
  remove: (id) => api.delete(`/sessions/${id}`),
};

// ── Bookings ────────────────────────────────────────
export const bookingApi = {
  getAll: () => api.get("/bookings"),
  getOne: (id) => api.get(`/bookings/${id}`),
  create: (data) => api.post("/bookings", data),
  updateStatus: (id, status) =>
    api.patch(`/bookings/${id}/status`, { status }),
  remove: (id) => api.delete(`/bookings/${id}`),
};

export default api;
