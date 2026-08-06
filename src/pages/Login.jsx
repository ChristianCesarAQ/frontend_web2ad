import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, ArrowRight, RefreshCw } from "lucide-react";
const GoogleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24">
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
    />
  </svg>
);

export default function Login({ onLogin }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState("login");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const inputStyle = {
    width: "100%",
    background: "var(--bg-elevated)",
    border: "1px solid var(--border)",
    borderRadius: "8px",
    padding: "10px 14px 10px 38px",
    fontSize: "14px",
    color: "var(--text-primary)",
    outline: "none",
    transition: "border-color 0.15s, box-shadow 0.15s",
  };
  const handleFocus = (e) => {
    e.target.style.borderColor = "rgba(13,148,136,0.5)";
    e.target.style.boxShadow = "0 0 0 3px rgba(13,148,136,0.1)";
  };
  const handleBlur = (e) => {
    e.target.style.borderColor = "var(--border)";
    e.target.style.boxShadow = "none";
  };

  const handleGoogleAuth = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/auth/google");
      const data = await res.json();
      if (data.authorization_url) window.location.href = data.authorization_url;
      else setError("No se pudo iniciar el flujo de Google.");
    } catch {
      setError("Error al iniciar autenticación con Google.");
    } finally {
      setLoading(false);
    }
  };

  const handleBasicLogin = async () => {
    if (!email || !password) {
      setError("Ingresa correo y contraseña");
      return;
    }
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("email", email);
      formData.append("password", password);

      const res = await fetch("/auth/basic-login", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.detail || data.message || "Error de autenticación");
      } else {
        // Guardar JWT token
        localStorage.setItem("access_token", data.access_token);
        localStorage.setItem("token_type", data.type);

        onLogin({ email, accessToken: data.access_token, type: data.type });
        navigate("/dashboard");
      }
    } catch {
      setError("Error de conexión, intenta de nuevo");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      setError("Ingresa tu correo para recuperar la contraseña");
      return;
    }
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("email", email);

      const res = await fetch("/auth/forgot-password", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok)
        setError(
          data.detail || data.message || "Error al solicitar recuperación",
        );
      else
        setMessage(
          "Revisa tu correo. Si existe la cuenta, recibirás un enlace.",
        );
    } catch {
      setError("Error de conexión, intenta de nuevo");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-12"
      style={{ background: "var(--bg-base)" }}
    >
      {/* Background glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(13,148,136,0.06) 0%, transparent 70%)",
        }}
      />
      <div className="w-full max-w-sm relative">
        {/* Logo */}
        <div className="text-center mb-8">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-base mx-auto mb-4"
            style={{ background: "var(--accent)" }}
          >
            W
          </div>
          <h1
            className="text-xl font-bold"
            style={{ color: "var(--text-primary)" }}
          >
            {mode === "forgot"
              ? "Recuperar contraseña"
              : "Bienvenido de vuelta"}
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
            {mode === "forgot"
              ? "Ingresa tu correo y te enviamos un enlace"
              : "Ingresa con tu cuenta para continuar"}
          </p>
        </div>

        {/* Card */}
        <div
          className="rounded-2xl p-6 space-y-4"
          style={{
            background: "var(--bg-surface)",
            border: "1px solid var(--border)",
          }}
        >
          {/* Alerts */}
          {error && (
            <div
              className="px-3 py-2.5 rounded-lg text-xs"
              style={{
                background: "rgba(239,68,68,0.08)",
                border: "1px solid rgba(239,68,68,0.2)",
                color: "#fca5a5",
              }}
            >
              {error}
            </div>
          )}
          {message && (
            <div
              className="px-3 py-2.5 rounded-lg text-xs"
              style={{
                background: "rgba(52,211,153,0.08)",
                border: "1px solid rgba(52,211,153,0.2)",
                color: "#6ee7b7",
              }}
            >
              {message}
            </div>
          )}

          {/* Email */}
          <div>
            <label
              className="block text-xs font-medium mb-1.5"
              style={{ color: "var(--text-secondary)" }}
            >
              Correo electrónico
            </label>
            <div className="relative">
              <Mail
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2"
                style={{ color: "var(--text-muted)" }}
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@correo.com"
                style={inputStyle}
                onFocus={handleFocus}
                onBlur={handleBlur}
              />
            </div>
          </div>

          {/* Password */}
          {mode === "login" && (
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  className="text-xs font-medium"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Contraseña
                </label>
                <button
                  onClick={() => setMode("forgot")}
                  className="text-xs transition"
                  style={{ color: "var(--text-muted)" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "var(--accent-light)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "var(--text-muted)")
                  }
                >
                  ¿Olvidaste tu contraseña?
                </button>
              </div>
              <div className="relative">
                <Lock
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2"
                  style={{ color: "var(--text-muted)" }}
                />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleBasicLogin()}
                  placeholder="••••••••"
                  style={inputStyle}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                />
              </div>
            </div>
          )}

          {mode === "forgot" && (
            <button
              onClick={() => setMode("login")}
              className="text-xs transition flex items-center gap-1"
              style={{ color: "var(--text-muted)" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--text-secondary)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--text-muted)")
              }
            >
              ← Volver al inicio de sesión
            </button>
          )}

          {/* Primary action */}
          <button
            onClick={mode === "login" ? handleBasicLogin : handleForgotPassword}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition"
            style={{
              background: "var(--accent)",
              color: "#fff",
              opacity: loading ? 0.7 : 1,
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? (
              <>
                <RefreshCw size={14} className="animate-spin" /> Procesando...
              </>
            ) : mode === "login" ? (
              <>
                Iniciar sesión <ArrowRight size={14} />
              </>
            ) : (
              <>
                Enviar enlace <ArrowRight size={14} />
              </>
            )}
          </button>

          {mode === "login" && (
            <>
              {/* Divider */}
              <div className="flex items-center gap-3">
                <div
                  className="flex-1 h-px"
                  style={{ background: "var(--border)" }}
                />
                <span
                  className="text-[11px]"
                  style={{ color: "var(--text-muted)" }}
                >
                  o continuar con
                </span>
                <div
                  className="flex-1 h-px"
                  style={{ background: "var(--border)" }}
                />
              </div>

              {/* Google */}
              <button
                onClick={handleGoogleAuth}
                disabled={loading}
                className="w-full flex items-center justify-center gap-2.5 py-2.5 rounded-lg text-sm font-medium transition"
                style={{
                  background: "var(--bg-elevated)",
                  border: "1px solid var(--border)",
                  color: "var(--text-secondary)",
                  cursor: loading ? "not-allowed" : "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "var(--bg-overlay)";
                  e.currentTarget.style.color = "var(--text-primary)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "var(--bg-elevated)";
                  e.currentTarget.style.color = "var(--text-secondary)";
                }}
              >
                <GoogleIcon />
                Continuar con Google
              </button>
            </>
          )}
        </div>

        {/* Footer */}
        <p
          className="text-center text-xs mt-5"
          style={{ color: "var(--text-muted)" }}
        >
          ¿No tienes cuenta?{" "}
          <Link
            to="/register"
            className="font-medium transition"
            style={{ color: "var(--accent-light)" }}
          >
            Crear cuenta gratis
          </Link>
        </p>
      </div>
    </div>
  );
}
