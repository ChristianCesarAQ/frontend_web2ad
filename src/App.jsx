import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { useAuth } from "./hooks/useAuth";
import MainLayout from "./components/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ResetPassword from "./pages/ResetPassword";
import Dashboard from "./pages/Dashboard";
import GmailPage from "./pages/GmailPage";
import History from "./pages/History";
import Templates from "./pages/Templates";
import AdGenerator from "./pages/AdGenerator";
import Pricing from "./pages/Pricing";
import Docs from "./pages/Docs";
import About from "./pages/About";

/**
 * AppRoutes - Componente interno con acceso a useNavigate
 * Maneja toda la lógica de rutas y redirecciones automáticas
 */
function AppRoutes({ isAuth, user, handleLogin, handleLogout, isLoading }) {
  const navigate = useNavigate();
  const location = useLocation();

  // Redirigir automáticamente a dashboard cuando se autentica (OAuth)
  // Solo redirige si viene de una ruta pública o si recibe autenticación después de estar sin autenticar
  useEffect(() => {
    if (isAuth && !isLoading && user?.accessToken) {
      // Solo redirige si está en rutas públicas o de autenticación
      const publicRoutes = [
        "/",
        "/login",
        "/register",
        "/pricing",
        "/docs",
        "/about",
      ];
      if (publicRoutes.includes(location.pathname)) {
        navigate("/dashboard", { replace: true });
      }
    }
  }, [isAuth, isLoading, user?.accessToken, location.pathname, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-teal-500 mx-auto mb-4"></div>
          <p className="text-teal-300">Inicializando...</p>
        </div>
      </div>
    );
  }

  return (
    <Routes>
      {/* ========== RUTAS PÚBLICAS ========== */}
      {/* Home - Página pública */}
      <Route
        path="/"
        element={
          <MainLayout
            isLoggedIn={isAuth}
            user={user}
            onLogin={handleLogin}
            onLogout={handleLogout}
          >
            <Home />
          </MainLayout>
        }
      />

      {/* Precios - Página pública */}
      <Route
        path="/pricing"
        element={
          <MainLayout
            isLoggedIn={isAuth}
            user={user}
            onLogin={handleLogin}
            onLogout={handleLogout}
          >
            <Pricing />
          </MainLayout>
        }
      />

      {/* Documentación - Página pública */}
      <Route
        path="/docs"
        element={
          <MainLayout
            isLoggedIn={isAuth}
            user={user}
            onLogin={handleLogin}
            onLogout={handleLogout}
          >
            <Docs />
          </MainLayout>
        }
      />

      {/* Acerca - Página pública */}
      <Route
        path="/about"
        element={
          <MainLayout
            isLoggedIn={isAuth}
            user={user}
            onLogin={handleLogin}
            onLogout={handleLogout}
          >
            <About />
          </MainLayout>
        }
      />

      {/* Autenticación - Sin MainLayout */}
      <Route path="/login" element={<Login onLogin={handleLogin} />} />
      <Route path="/register" element={<Register onRegister={handleLogin} />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      {/* ========== RUTAS PROTEGIDAS ========== */}
      {/* Dashboard */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute isAuth={isAuth}>
            <MainLayout
              isLoggedIn={isAuth}
              user={user}
              onLogin={handleLogin}
              onLogout={handleLogout}
            >
              <Dashboard
                isAuth={isAuth}
                user={user}
                onLogin={handleLogin}
                onLogout={handleLogout}
              />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      {/* Gmail Generator */}
      <Route
        path="/gmail"
        element={
          <ProtectedRoute isAuth={isAuth}>
            <MainLayout
              isLoggedIn={isAuth}
              user={user}
              onLogin={handleLogin}
              onLogout={handleLogout}
            >
              <GmailPage
                isAuth={isAuth}
                user={user}
                onLogin={handleLogin}
                onLogout={handleLogout}
              />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      {/* Ad Generator */}
      <Route
        path="/ads"
        element={
          <ProtectedRoute isAuth={isAuth}>
            <MainLayout
              isLoggedIn={isAuth}
              user={user}
              onLogin={handleLogin}
              onLogout={handleLogout}
            >
              <AdGenerator
                isAuth={isAuth}
                user={user}
                onLogin={handleLogin}
                onLogout={handleLogout}
              />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      {/* History */}
      <Route
        path="/history"
        element={
          <ProtectedRoute isAuth={isAuth}>
            <MainLayout
              isLoggedIn={isAuth}
              user={user}
              onLogin={handleLogin}
              onLogout={handleLogout}
            >
              <History
                isAuth={isAuth}
                user={user}
                onLogin={handleLogin}
                onLogout={handleLogout}
              />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      {/* Templates */}
      <Route
        path="/templates"
        element={
          <ProtectedRoute isAuth={isAuth}>
            <MainLayout
              isLoggedIn={isAuth}
              user={user}
              onLogin={handleLogin}
              onLogout={handleLogout}
            >
              <Templates
                isAuth={isAuth}
                user={user}
                onLogin={handleLogin}
                onLogout={handleLogout}
              />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      {/* ========== FALLBACK ========== */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

/**
 * App - Componente raíz que gestiona la autenticación y enrutamiento
 * Estructura: App > BrowserRouter > AppRoutes > Routes
 */
export default function App() {
  const { isAuth, user, handleLogin, handleLogout, isLoading } = useAuth();

  return (
    <BrowserRouter>
      <AppRoutes
        isAuth={isAuth}
        user={user}
        handleLogin={handleLogin}
        handleLogout={handleLogout}
        isLoading={isLoading}
      />
    </BrowserRouter>
  );
}
