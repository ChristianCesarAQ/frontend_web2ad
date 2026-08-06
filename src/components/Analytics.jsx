import { BarChart3, TrendingUp, Zap, Mail } from "lucide-react";

const STATS = [
  {
    label: "Emails generados",
    authValue: "1,247",
    guestValue: "—",
    icon: Mail,
    accent: {
      bg: "var(--accent-dim)",
      border: "rgba(13,148,136,0.2)",
      color: "var(--accent-light)",
    },
    trend: "+12%",
    trendUp: true,
  },
  {
    label: "Campañas enviadas",
    authValue: "856",
    guestValue: "—",
    icon: Zap,
    accent: {
      bg: "rgba(251,191,36,0.08)",
      border: "rgba(251,191,36,0.2)",
      color: "#fcd34d",
    },
    trend: "+8%",
    trendUp: true,
  },
  {
    label: "Tasa de apertura",
    authValue: "43.2%",
    guestValue: "—",
    icon: TrendingUp,
    accent: {
      bg: "rgba(52,211,153,0.08)",
      border: "rgba(52,211,153,0.2)",
      color: "#6ee7b7",
    },
    trend: "+3.1%",
    trendUp: true,
  },
  {
    label: "Tiempo promedio",
    authValue: "4.8s",
    guestValue: "—",
    icon: BarChart3,
    accent: {
      bg: "rgba(34,211,238,0.08)",
      border: "rgba(34,211,238,0.2)",
      color: "#67e8f9",
    },
    trend: "-0.4s",
    trendUp: true,
  },
];

export default function Analytics({ isAuth }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {STATS.map((stat, i) => {
        const Icon = stat.icon;
        const value = isAuth ? stat.authValue : stat.guestValue;
        const isEmpty = value === "—";

        return (
          <div
            key={i}
            className="rounded-xl p-4 flex flex-col gap-3"
            style={{
              background: "var(--bg-surface)",
              border: "1px solid var(--border)",
            }}
          >
            <div className="flex items-center justify-between">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                style={{
                  background: stat.accent.bg,
                  border: `1px solid ${stat.accent.border}`,
                }}
              >
                <Icon size={14} style={{ color: stat.accent.color }} />
              </div>
              {!isEmpty && (
                <span
                  className="text-[10px] font-semibold px-1.5 py-0.5 rounded"
                  style={{
                    background: "rgba(52,211,153,0.08)",
                    color: "#6ee7b7",
                    border: "1px solid rgba(52,211,153,0.15)",
                  }}
                >
                  {stat.trend}
                </span>
              )}
            </div>
            <div>
              <p
                className="text-2xl font-bold leading-none"
                style={{
                  color: isEmpty ? "var(--text-muted)" : "var(--text-primary)",
                }}
              >
                {value}
              </p>
              <p
                className="text-xs mt-1.5"
                style={{ color: "var(--text-muted)" }}
              >
                {stat.label}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
