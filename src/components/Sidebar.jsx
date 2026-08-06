import {
  LayoutDashboard,
  Clock,
  Layout,
  LogOut,
  Zap,
  Mail,
  ChevronLeft,
  ChevronRight,
  Settings,
} from "lucide-react";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Sidebar({
  isCollapsed: externalIsCollapsed,
  setIsCollapsed: externalSetIsCollapsed,
  isAuth,
  user,
  onLogout,
}) {
  const [internalIsCollapsed, setInternalIsCollapsed] = useState(false);
  const isCollapsed =
    externalIsCollapsed !== undefined
      ? externalIsCollapsed
      : internalIsCollapsed;
  const setIsCollapsed = externalSetIsCollapsed || setInternalIsCollapsed;
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
    ...(isAuth
      ? [{ icon: Mail, label: "Email Generator", path: "/gmail" }]
      : []),
    { icon: Zap, label: "Ad Generator", path: "/ads" },
    ,
    ...(isAuth
      ? [
          { icon: Clock, label: "History", path: "/history" },
          { icon: Layout, label: "Templates", path: "/templates" },
        ]
      : []),
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div
      className={`fixed left-0 top-0 h-screen flex flex-col justify-between transition-all duration-300 z-40 ${
        isCollapsed ? "w-17" : "w-60"
      }`}
      style={{
        background: "var(--bg-surface)",
        borderRight: "1px solid var(--border)",
      }}
    >
      {/* Top */}

      <div className="overflow-hidden">
        {/* Logo area */}
        <div
          className="flex items-center justify-between px-4 py-5"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          {!isCollapsed && (
            <div className="flex items-center gap-2.5">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold shrink-0"
                style={{ background: "var(--accent)" }}
              ></div>
              <div>
                <div className="text-sm font-semibold text-white leading-none">
                  Web2AD
                </div>
                <div
                  className="text-[10px] mt-0.5"
                  style={{ color: "var(--text-muted)" }}
                >
                  Email Platform
                </div>
              </div>
            </div>
          )}
          {isCollapsed && (
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold mx-auto"
              style={{ background: "var(--accent)" }}
            >
              W
            </div>
          )}
          {!isCollapsed && (
            <button
              onClick={() => setIsCollapsed(true)}
              className="p-1.5 rounded-md transition"
              style={{ color: "var(--text-muted)" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--text-primary)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--text-muted)")
              }
            >
              <ChevronLeft size={15} />
            </button>
          )}
        </div>

        {/* Nav */}
        <nav className="px-2 py-3 space-y-0.5">
          {isCollapsed && (
            <button
              onClick={() => setIsCollapsed(false)}
              className="w-full flex items-center justify-center p-2.5 rounded-lg mb-2 transition"
              style={{ color: "var(--text-muted)" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--text-primary)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--text-muted)")
              }
            >
              <ChevronRight size={15} />
            </button>
          )}
          {menuItems.map((item, i) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <button
                key={i}
                onClick={() => navigate(item.path)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition text-sm font-medium"
                style={{
                  color: active ? "#fff" : "var(--text-secondary)",
                  background: active ? "var(--accent-dim)" : "transparent",
                  border: active
                    ? "1px solid rgba(13,148,136,0.2)"
                    : "1px solid transparent",
                  justifyContent: isCollapsed ? "center" : "flex-start",
                }}
                onMouseEnter={(e) => {
                  if (!active) {
                    e.currentTarget.style.background = "var(--bg-elevated)";
                    e.currentTarget.style.color = "var(--text-primary)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!active) {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = "var(--text-secondary)";
                  }
                }}
                title={isCollapsed ? item.label : ""}
              >
                <Icon
                  size={16}
                  style={{
                    color: active ? "var(--accent-light)" : "inherit",
                    flexShrink: 0,
                  }}
                />
                {!isCollapsed && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom */}
      <div
        className="px-2 py-3"
        style={{ borderTop: "1px solid var(--border)" }}
      >
        {isAuth ? (
          <div>
            {!isCollapsed && (
              <div className="px-3 py-2 mb-1">
                <div
                  className="text-xs font-medium truncate"
                  style={{ color: "var(--text-primary)" }}
                >
                  {user?.email}
                </div>
                <div
                  className="text-[11px] mt-0.5"
                  style={{ color: "var(--text-muted)" }}
                >
                  Free plan
                </div>
              </div>
            )}

            <button
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition text-sm font-medium"
              style={{
                color: "var(--text-muted)",
                justifyContent: isCollapsed ? "center" : "flex-start",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--bg-elevated)";
                e.currentTarget.style.color = "var(--text-secondary)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "var(--text-muted)";
              }}
            >
              <LogOut size={15} style={{ flexShrink: 0 }} />
              {!isCollapsed && <span>Sign out</span>}
            </button>
          </div>
        ) : (
          <div className="space-y-1">
            <button
              onClick={() => navigate("/login")}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition text-sm font-medium"
              style={{
                background: "var(--accent)",
                color: "#fff",
                justifyContent: isCollapsed ? "center" : "flex-start",
              }}
            >
              <LogOut size={15} style={{ flexShrink: 0 }} />
              {!isCollapsed && <span>Sign in</span>}
            </button>
            <button
              onClick={() => navigate("/register")}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition text-sm font-medium"
              style={{
                background: "var(--bg-elevated)",
                color: "var(--text-secondary)",
                border: "1px solid var(--border)",
                justifyContent: isCollapsed ? "center" : "flex-start",
              }}
            >
              <Settings size={15} style={{ flexShrink: 0 }} />
              {!isCollapsed && <span>Register</span>}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
