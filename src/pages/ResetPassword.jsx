import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  useEffect(() => {
    if (!token) {
      setError("Token inválido");
    }
  }, [token]);

  const handleReset = async () => {
    if (!password || !confirmPassword) {
      setError("Completa todos los campos");
      return;
    }

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("token", token);
      formData.append("password", password);

      const response = await fetch("/auth/reset-password", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.detail || data.message || "Error al resetear contraseña");
      } else {
        setMessage("Contraseña actualizada. Puedes iniciar sesión ahora.");
        setPassword("");
        setConfirmPassword("");
      }
    } catch (err) {
      setError("Error de conexión, intenta de nuevo");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white px-4 py-8">
      <div className="w-full max-w-md bg-black border border-white/10 backdrop-blur-sm rounded-2xl shadow-2xl">
        <div className="bg-linear-to-b from-black to-black/50 px-8 py-8 text-center border-b border-white/10">
          <h2 className="text-2xl font-bold">Resetear Contraseña</h2>
          <p className="mt-2 text-sm text-white/60">
            Ingresa tu nueva contraseña
          </p>
        </div>

        <div className="p-6 space-y-4">
          {error && (
            <div className="rounded-lg bg-red-950/30 border border-red-900/50 p-3 text-sm text-red-300 backdrop-blur-sm">
              {error}
            </div>
          )}
          {message && (
            <div className="rounded-lg bg-green-950/30 border border-green-900/50 p-3 text-sm text-green-300 backdrop-blur-sm">
              {message}
            </div>
          )}

          <div className="space-y-2">
            <label className="block text-sm font-medium text-white/80">
              Nueva Contraseña
            </label>
            <input
              type="password"
              className="w-full border border-white/10 bg-black/5 backdrop-blur-sm p-3 rounded-lg text-white outline-none focus:border-white/30 focus:bg-black/10 transition placeholder-white/40"
              placeholder="Mínimo 6 caracteres"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-white/80">
              Confirmar Contraseña
            </label>
            <input
              type="password"
              className="w-full border border-white/10 bg-black/5 backdrop-blur-sm p-3 rounded-lg text-white outline-none focus:border-white/30 focus:bg-black/10 transition placeholder-white/40"
              placeholder="Repite tu contraseña"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <button
            onClick={handleReset}
            disabled={loading || !token}
            className="w-full bg-black/10 backdrop-blur-sm border border-white/20 text-white p-3 rounded-lg hover:bg-black/20 hover:border-white/40 transition font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Reseteando..." : "Resetear Contraseña"}
          </button>

          <a
            href="/login"
            className="text-white/40 hover:text-white/60 transition text-center block text-sm"
          >
            ← Volver al login
          </a>
        </div>
      </div>
    </div>
  );
}
