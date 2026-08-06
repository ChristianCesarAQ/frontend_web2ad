import PageLayout from "../components/PageLayout";
import GeneratorForm from "../components/GeneratorForm";
import Results from "../components/Results";
import Analytics from "../components/Analytics";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Layout, Zap, ArrowRight } from "lucide-react";

function QuickAction({ icon: Icon, label, desc, onClick, accent }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-4 p-4 rounded-xl w-full text-left transition group"
      style={{
        background: "var(--bg-elevated)",
        border: "1px solid var(--border)",
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.borderColor = "rgba(13,148,136,0.3)")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.borderColor = "var(--border)")
      }
    >
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
        style={{ background: accent.bg, border: `1px solid ${accent.border}` }}
      >
        <Icon size={16} style={{ color: accent.color }} />
      </div>
      <div className="flex-1 min-w-0">
        <p
          className="text-sm font-semibold"
          style={{ color: "var(--text-primary)" }}
        >
          {label}
        </p>
        <p
          className="text-xs mt-0.5 truncate"
          style={{ color: "var(--text-muted)" }}
        >
          {desc}
        </p>
      </div>
      <ArrowRight
        size={14}
        style={{ color: "var(--text-muted)" }}
        className="shrink-0 transition group-hover:translate-x-0.5"
      />
    </button>
  );
}

export default function Dashboard({ isAuth, user, onLogin, onLogout }) {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  return (
    <PageLayout
      isAuth={isAuth}
      user={user}
      onLogin={onLogin}
      onLogout={onLogout}
    >
      {/* Welcome */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1
            className="text-2xl font-bold"
            style={{ color: "var(--text-primary)" }}
          >
            Dashboard
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
            {isAuth
              ? `Bienvenido de vuelta, ${user?.email?.split("@")[0] || "usuario"}`
              : "Genera campañas de email desde cualquier URL"}
          </p>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <QuickAction
          icon={Mail}
          label="Email Generator"
          desc="URL → campaña lista en segundos"
          onClick={() => navigate("/gmail")}
          accent={{
            bg: "var(--accent-dim)",
            border: "rgba(13,148,136,0.2)",
            color: "var(--accent-light)",
          }}
        />
        <QuickAction
          icon={Layout}
          label="Templates"
          desc="15 plantillas profesionales"
          onClick={() => navigate("/templates")}
          accent={{
            bg: "rgba(34,211,238,0.08)",
            border: "rgba(34,211,238,0.2)",
            color: "#67e8f9",
          }}
        />
        <QuickAction
          icon={Zap}
          label="Ad Generator"
          desc="Ads para Instagram y TikTok"
          onClick={() => navigate("/ads")}
          accent={{
            bg: "rgba(251,191,36,0.08)",
            border: "rgba(251,191,36,0.2)",
            color: "#fcd34d",
          }}
        />
      </div>

      <Analytics isAuth={isAuth} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GeneratorForm
          setResult={setResult}
          setLoading={setLoading}
          loading={loading}
          isAuth={isAuth}
        />
        <Results data={result} loading={loading} />
      </div>
    </PageLayout>
  );
}
