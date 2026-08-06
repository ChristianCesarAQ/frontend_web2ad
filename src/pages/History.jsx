import PageLayout from "../components/PageLayout";
import {
  Trash2,
  ExternalLink,
  Copy,
  Eye,
  X,
  Download,
  RefreshCw,
  Clock,
  Mail,
  TrendingUp,
  Link as LinkIcon,
} from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";

const TONE_STYLES = {
  professional: {
    label: "Professional",
    color: "#2DD4BF",
    bg: "rgba(13,148,136,0.1)",
    border: "rgba(13,148,136,0.2)",
  },
  casual: {
    label: "Casual",
    color: "#6ee7b7",
    bg: "rgba(52,211,153,0.1)",
    border: "rgba(52,211,153,0.2)",
  },
  luxury: {
    label: "Luxury",
    color: "#fcd34d",
    bg: "rgba(251,191,36,0.08)",
    border: "rgba(251,191,36,0.2)",
  },
  friendly: {
    label: "Friendly",
    color: "#67e8f9",
    bg: "rgba(34,211,238,0.08)",
    border: "rgba(34,211,238,0.2)",
  },
  aggressive: {
    label: "Aggressive",
    color: "#fca5a5",
    bg: "rgba(239,68,68,0.08)",
    border: "rgba(239,68,68,0.2)",
  },
};

function ToneBadge({ tone }) {
  const s = TONE_STYLES[tone?.toLowerCase()] || TONE_STYLES.professional;
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold"
      style={{
        background: s.bg,
        border: `1px solid ${s.border}`,
        color: s.color,
      }}
    >
      {s.label}
    </span>
  );
}

function StatCard({ label, value, icon: Icon, accent }) {
  return (
    <div
      className="rounded-xl p-4 flex items-center gap-3"
      style={{
        background: "var(--bg-surface)",
        border: "1px solid var(--border)",
      }}
    >
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
        style={{ background: accent.bg, border: `1px solid ${accent.border}` }}
      >
        <Icon size={15} style={{ color: accent.color }} />
      </div>
      <div>
        <p
          className="text-xl font-bold leading-none"
          style={{ color: "var(--text-primary)" }}
        >
          {value}
        </p>
        <p
          className="text-[11px] mt-0.5"
          style={{ color: "var(--text-muted)" }}
        >
          {label}
        </p>
      </div>
    </div>
  );
}

function PreviewModal({ item, onClose }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(item.html_content || item.body || "");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([item.html_content || `<p>${item.body}</p>`], {
      type: "text/html",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `email-${item.id}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl overflow-hidden"
        style={{
          background: "var(--bg-surface)",
          border: "1px solid var(--border)",
          boxShadow: "0 24px 64px rgba(0,0,0,0.6)",
        }}
      >
        {/* Modal header */}
        <div
          className="flex items-center justify-between px-5 py-4 shrink-0"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          <div>
            <p
              className="text-sm font-semibold"
              style={{ color: "var(--text-primary)" }}
            >
              {item.subject || "Sin asunto"}
            </p>
            <p
              className="text-xs mt-0.5"
              style={{ color: "var(--text-muted)" }}
            >
              {item.brand_name || item.input_url}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition"
              style={{
                background: copied
                  ? "rgba(52,211,153,0.1)"
                  : "var(--bg-elevated)",
                border: `1px solid ${copied ? "rgba(52,211,153,0.3)" : "var(--border)"}`,
                color: copied ? "#6ee7b7" : "var(--text-secondary)",
              }}
            >
              <Copy size={11} />
              {copied ? "Copiado" : "HTML"}
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition"
              style={{
                background: "var(--bg-elevated)",
                border: "1px solid var(--border)",
                color: "var(--text-secondary)",
              }}
            >
              <Download size={11} />
              .html
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg transition"
              style={{ color: "var(--text-muted)" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--text-primary)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--text-muted)")
              }
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Email render */}
        <div className="flex-1 overflow-y-auto p-4">
          {item.html_content ? (
            <div
              className="rounded-xl overflow-hidden"
              style={{ border: "1px solid #e4e4e7" }}
            >
              <div dangerouslySetInnerHTML={{ __html: item.html_content }} />
            </div>
          ) : (
            <div className="bg-white rounded-xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {item.subject}
              </h2>
              <p className="text-gray-700 whitespace-pre-line leading-relaxed">
                {item.body}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function formatDate(dateStr) {
  if (!dateStr) return "—";
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now - date;
  const diffMin = Math.floor(diffMs / 60000);
  const diffH = Math.floor(diffMs / 3600000);
  const diffD = Math.floor(diffMs / 86400000);
  if (diffMin < 1) return "ahora mismo";
  if (diffMin < 60) return `hace ${diffMin}m`;
  if (diffH < 24) return `hace ${diffH}h`;
  if (diffD < 7) return `hace ${diffD}d`;
  return date.toLocaleDateString("es-ES", { day: "numeric", month: "short" });
}

function safeHostname(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return url || "—";
  }
}

export default function History({ isAuth, user, onLogin, onLogout }) {
  const [items, setItems] = useState([]);
  const [stats, setStats] = useState({ total: 0, this_week: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [copied, setCopied] = useState(null);

  const fetchHistory = useCallback(async () => {
    if (!user?.email) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `/history/?user_email=${encodeURIComponent(user.email)}`,
      );
      if (!res.ok) throw new Error("Error al cargar el historial");
      const data = await res.json();
      setItems(data.items || []);
      setStats(data.stats || { total: 0, this_week: 0 });
    } catch (err) {
      setError(
        "No se pudo cargar el historial. Verifica que el backend esté activo.",
      );
    } finally {
      setLoading(false);
    }
  }, [user?.email]);

  useEffect(() => {
    if (isAuth) fetchHistory();
  }, [isAuth, fetchHistory]);

  const handleDelete = async (id) => {
    if (!user?.email) return;
    setDeleting(id);
    try {
      const res = await fetch(
        `/history/${id}?user_email=${encodeURIComponent(user.email)}`,
        { method: "DELETE" },
      );
      if (!res.ok) throw new Error("No se pudo eliminar");
      setItems((prev) => prev.filter((i) => i.id !== id));
      setStats((prev) => ({
        ...prev,
        total: Math.max(0, prev.total - 1),
      }));
    } catch (err) {
      setError("Error al eliminar. Intenta de nuevo.");
    } finally {
      setDeleting(null);
    }
  };

  const handleCopySubject = (subject, id) => {
    navigator.clipboard.writeText(subject || "");
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  if (!isAuth) {
    return (
      <PageLayout
        isAuth={isAuth}
        user={user}
        onLogin={onLogin}
        onLogout={onLogout}
      >
        <div className="flex flex-col items-center justify-center py-24 gap-4">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center"
            style={{
              background: "var(--accent-dim)",
              border: "1px solid rgba(13,148,136,0.2)",
            }}
          >
            <Clock size={22} style={{ color: "var(--accent-light)" }} />
          </div>
          <div className="text-center">
            <h2
              className="text-lg font-bold"
              style={{ color: "var(--text-primary)" }}
            >
              Inicia sesión para ver tu historial
            </h2>
            <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
              Guarda y consulta todos tus emails generados
            </p>
          </div>
          <Link
            to="/login"
            className="mt-2 px-5 py-2.5 rounded-xl text-sm font-semibold"
            style={{ background: "var(--accent)", color: "#fff" }}
          >
            Iniciar sesión
          </Link>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout
      isAuth={isAuth}
      user={user}
      onLogin={onLogin}
      onLogout={onLogout}
    >
      {preview && (
        <PreviewModal item={preview} onClose={() => setPreview(null)} />
      )}

      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1
            className="text-2xl font-bold"
            style={{ color: "var(--text-primary)" }}
          >
            Historial
          </h1>
          <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
            Emails generados y guardados automáticamente
          </p>
        </div>
        <button
          onClick={fetchHistory}
          disabled={loading}
          className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition"
          style={{
            background: "var(--bg-elevated)",
            border: "1px solid var(--border)",
            color: "var(--text-secondary)",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.color = "var(--text-primary)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.color = "var(--text-secondary)")
          }
        >
          <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
          Actualizar
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <StatCard
          label="Total generados"
          value={loading ? "—" : stats.total}
          icon={Mail}
          accent={{
            bg: "var(--accent-dim)",
            border: "rgba(13,148,136,0.2)",
            color: "var(--accent-light)",
          }}
        />
        <StatCard
          label="Esta semana"
          value={loading ? "—" : stats.this_week}
          icon={TrendingUp}
          accent={{
            bg: "rgba(52,211,153,0.08)",
            border: "rgba(52,211,153,0.2)",
            color: "#6ee7b7",
          }}
        />
        <StatCard
          label="Tasa de éxito"
          value={stats.total > 0 ? "100%" : "—"}
          icon={Clock}
          accent={{
            bg: "rgba(251,191,36,0.08)",
            border: "rgba(251,191,36,0.2)",
            color: "#fcd34d",
          }}
        />
      </div>

      {/* Error */}
      {error && (
        <div
          className="px-4 py-3 rounded-xl text-xs"
          style={{
            background: "rgba(239,68,68,0.08)",
            border: "1px solid rgba(239,68,68,0.2)",
            color: "#fca5a5",
          }}
        >
          {error}
        </div>
      )}

      {/* Table / content */}
      <div
        className="rounded-xl overflow-hidden"
        style={{
          background: "var(--bg-surface)",
          border: "1px solid var(--border)",
        }}
      >
        {/* Table header */}
        <div
          className="px-5 py-3 grid grid-cols-12 gap-3 text-[11px] font-semibold uppercase tracking-wider"
          style={{
            borderBottom: "1px solid var(--border)",
            background: "var(--bg-elevated)",
            color: "var(--text-muted)",
          }}
        >
          <div className="col-span-3">Website</div>
          <div className="col-span-4">Asunto</div>
          <div className="col-span-1">Tono</div>
          <div className="col-span-1">Estilo</div>
          <div className="col-span-2">Fecha</div>
          <div className="col-span-1 text-right">Acciones</div>
        </div>

        {/* Loading skeleton */}
        {loading && (
          <div className="divide-y" style={{ borderColor: "var(--border)" }}>
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="px-5 py-4 grid grid-cols-12 gap-3 animate-pulse"
              >
                <div
                  className="col-span-3 h-3 rounded"
                  style={{ background: "var(--bg-elevated)" }}
                />
                <div
                  className="col-span-4 h-3 rounded"
                  style={{ background: "var(--bg-elevated)" }}
                />
                <div
                  className="col-span-1 h-3 rounded"
                  style={{ background: "var(--bg-elevated)" }}
                />
                <div
                  className="col-span-1 h-3 rounded"
                  style={{ background: "var(--bg-elevated)" }}
                />
                <div
                  className="col-span-2 h-3 rounded"
                  style={{ background: "var(--bg-elevated)" }}
                />
                <div
                  className="col-span-1 h-3 rounded"
                  style={{ background: "var(--bg-elevated)" }}
                />
              </div>
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && items.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{
                background: "var(--bg-elevated)",
                border: "1px solid var(--border)",
              }}
            >
              <Mail size={18} style={{ color: "var(--text-muted)" }} />
            </div>
            <div className="text-center">
              <p
                className="text-sm font-medium"
                style={{ color: "var(--text-secondary)" }}
              >
                Sin historial todavía
              </p>
              <p
                className="text-xs mt-1"
                style={{ color: "var(--text-muted)" }}
              >
                Los emails se guardan automáticamente cuando generas una campaña
              </p>
            </div>
            <Link
              to="/gmail"
              className="mt-1 flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold"
              style={{ background: "var(--accent)", color: "#fff" }}
            >
              <Mail size={13} />
              Generar mi primer email
            </Link>
          </div>
        )}

        {/* Rows */}
        {!loading && items.length > 0 && (
          <div className="divide-y" style={{ borderColor: "var(--border)" }}>
            {items.map((item) => (
              <div
                key={item.id}
                className="px-5 py-3.5 grid grid-cols-12 gap-3 items-center group transition"
                style={{ background: "transparent" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "rgba(255,255,255,0.02)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "transparent")
                }
              >
                {/* Website */}
                <div className="col-span-3 flex items-center gap-2 min-w-0">
                  <div
                    className="w-5 h-5 rounded flex items-center justify-center shrink-0"
                    style={{ background: "var(--bg-elevated)" }}
                  >
                    <LinkIcon
                      size={10}
                      style={{ color: "var(--text-muted)" }}
                    />
                  </div>
                  <div className="min-w-0">
                    <a
                      href={item.input_url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-medium truncate block transition"
                      style={{ color: "var(--text-secondary)" }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.color = "var(--accent-light)")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.color = "var(--text-secondary)")
                      }
                    >
                      {safeHostname(item.input_url)}
                    </a>
                    {item.brand_name && (
                      <p
                        className="text-[10px] truncate"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {item.brand_name}
                      </p>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div className="col-span-4 min-w-0">
                  <p
                    className="text-xs font-medium truncate"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {item.subject || "Sin asunto"}
                  </p>
                  {item.body && (
                    <p
                      className="text-[10px] truncate mt-0.5"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {item.body.slice(0, 80)}…
                    </p>
                  )}
                </div>

                {/* Tone */}
                <div className="col-span-1">
                  <ToneBadge tone={item.tone} />
                </div>

                {/* Style */}
                <div className="col-span-1">
                  <span
                    className="text-[10px] capitalize"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {item.style || "—"}
                  </span>
                </div>

                {/* Date */}
                <div className="col-span-2">
                  <span
                    className="text-[11px]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {formatDate(item.created_at)}
                  </span>
                </div>

                {/* Actions */}
                <div className="col-span-1 flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => setPreview(item)}
                    className="p-1.5 rounded-lg transition"
                    title="Ver email"
                    style={{ color: "var(--text-muted)" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = "var(--accent-light)";
                      e.currentTarget.style.background = "var(--accent-dim)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = "var(--text-muted)";
                      e.currentTarget.style.background = "transparent";
                    }}
                  >
                    <Eye size={13} />
                  </button>
                  <button
                    onClick={() => handleCopySubject(item.subject, item.id)}
                    className="p-1.5 rounded-lg transition"
                    title="Copiar asunto"
                    style={{
                      color:
                        copied === item.id ? "#6ee7b7" : "var(--text-muted)",
                    }}
                    onMouseEnter={(e) => {
                      if (copied !== item.id) {
                        e.currentTarget.style.color = "var(--text-secondary)";
                        e.currentTarget.style.background = "var(--bg-elevated)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color =
                        copied === item.id ? "#6ee7b7" : "var(--text-muted)";
                      e.currentTarget.style.background = "transparent";
                    }}
                  >
                    <Copy size={13} />
                  </button>
                  <a
                    href={item.input_url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded-lg transition"
                    title="Visitar URL"
                    style={{ color: "var(--text-muted)" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = "var(--text-secondary)";
                      e.currentTarget.style.background = "var(--bg-elevated)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = "var(--text-muted)";
                      e.currentTarget.style.background = "transparent";
                    }}
                  >
                    <ExternalLink size={13} />
                  </a>
                  <button
                    onClick={() => handleDelete(item.id)}
                    disabled={deleting === item.id}
                    className="p-1.5 rounded-lg transition"
                    title="Eliminar"
                    style={{ color: "var(--text-muted)" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = "#f87171";
                      e.currentTarget.style.background = "rgba(239,68,68,0.08)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = "var(--text-muted)";
                      e.currentTarget.style.background = "transparent";
                    }}
                  >
                    {deleting === item.id ? (
                      <RefreshCw size={13} className="animate-spin" />
                    ) : (
                      <Trash2 size={13} />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </PageLayout>
  );
}
