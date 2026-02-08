import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Layout from "./components/Layout";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import FilmsPage from "./pages/FilmsPage";
import CinemasPage from "./pages/CinemasPage";
import RoomsPage from "./pages/RoomsPage";
import SessionsPage from "./pages/SessionsPage";
import BookingsPage from "./pages/BookingsPage";
import AccountsPage from "./pages/AccountsPage";

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}

function AdminRoute({ children }) {
  const { isAuthenticated, isAdmin } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!isAdmin) return <Navigate to="/" replace />;
  return children;
}

function AppRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route
        path="/login"
        element={
          isAuthenticated ? <Navigate to="/" replace /> : <LoginPage />
        }
      />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="films" element={<FilmsPage />} />
        <Route path="cinemas" element={<AdminRoute><CinemasPage /></AdminRoute>} />
        <Route path="rooms" element={<AdminRoute><RoomsPage /></AdminRoute>} />
        <Route path="sessions" element={<SessionsPage />} />
        <Route path="bookings" element={<BookingsPage />} />
        <Route path="accounts" element={<AdminRoute><AccountsPage /></AdminRoute>} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
