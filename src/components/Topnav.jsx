import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Clock,
  Layout,
  LogOut,
  Zap,
  Mail,
  ChevronDown,
  Settings,
} from "lucide-react";

export default function Topnav({ isAuth, user, onLogout }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [showMenu, setShowMenu] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
    ...(isAuth ? [{ icon: Mail, label: "Email", path: "/gmail" }] : []),
    { icon: Zap, label: "Ad Generator", path: "/ads" },
    ...(isAuth
      ? [
          { icon: Clock, label: "History", path: "/history" },
          { icon: Layout, label: "Templates", path: "/templates" },
        ]
      : []),
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header
      className="sticky top-0 z-50 w-full"
      style={{
        background: "rgba(9,9,11,0.85)",
        borderBottom: "1px solid var(--border)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
    >
      <div
        className="flex items-center justify-between px-5 h-13"
        style={{ height: 52 }}
      >
        {/* Brand */}
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2.5 shrink-0 group"
        >
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold shrink-0 transition group-hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #0D9488 0%, #0F766E 100%)",
              boxShadow:
                "0 0 0 1px rgba(13,148,136,0.4), 0 2px 8px rgba(13,148,136,0.3)",
            }}
          >
            W
          </div>
          <span className="text-sm font-semibold text-white hidden sm:block">
            Web2AD
          </span>
        </button>

        {/* Nav links — center */}
        <nav className="hidden md:flex items-center gap-0.5 absolute left-1/2 -translate-x-1/2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition"
                style={{
                  background: active ? "rgba(13,148,136,0.12)" : "transparent",
                  color: active ? "#5EEAD4" : "var(--text-secondary)",
                  border: active
                    ? "1px solid rgba(13,148,136,0.2)"
                    : "1px solid transparent",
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
              >
                <Icon size={14} style={{ flexShrink: 0 }} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2 shrink-0">
          {isAuth ? (
            <div className="relative">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg transition"
                style={{
                  background: showMenu ? "var(--bg-elevated)" : "transparent",
                  border: "1px solid var(--border)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "var(--bg-elevated)")
                }
                onMouseLeave={(e) => {
                  if (!showMenu)
                    e.currentTarget.style.background = "transparent";
                }}
              >
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold overflow-hidden shrink-0"
                  style={{ background: "var(--accent)", color: "#fff" }}
                >
                  {user?.profilePicture ? (
                    <img
                      src={user.profilePicture}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    (user?.email?.[0] || "U").toUpperCase()
                  )}
                </div>
                <span
                  className="text-xs font-medium max-w-28 truncate hidden sm:block"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {user?.email}
                </span>
                <ChevronDown size={12} style={{ color: "var(--text-muted)" }} />
              </button>

              {showMenu && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowMenu(false)}
                  />
                  <div
                    className="absolute right-0 mt-2 rounded-xl overflow-hidden z-50"
                    style={{
                      background: "var(--bg-elevated)",
                      border: "1px solid var(--border)",
                      minWidth: 200,
                      boxShadow: "0 16px 40px rgba(0,0,0,0.6)",
                    }}
                  >
                    <div
                      className="px-4 py-3"
                      style={{ borderBottom: "1px solid var(--border)" }}
                    >
                      <p
                        className="text-xs font-semibold truncate"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {user?.email}
                      </p>
                      <p
                        className="text-[10px] mt-0.5"
                        style={{ color: "var(--text-muted)" }}
                      >
                        Free plan
                      </p>
                    </div>
                    <div className="py-1">
                      <button
                        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs transition"
                        style={{ color: "var(--text-secondary)" }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background =
                            "var(--bg-overlay)";
                          e.currentTarget.style.color = "var(--text-primary)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = "transparent";
                          e.currentTarget.style.color = "var(--text-secondary)";
                        }}
                      >
                        <Settings size={13} />
                        Settings
                      </button>
                      <button
                        onClick={() => {
                          onLogout();
                          setShowMenu(false);
                        }}
                        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs transition"
                        style={{ color: "var(--text-secondary)" }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background =
                            "var(--bg-overlay)";
                          e.currentTarget.style.color = "#fca5a5";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = "transparent";
                          e.currentTarget.style.color = "var(--text-secondary)";
                        }}
                      >
                        <LogOut size={13} />
                        Sign out
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate("/login")}
                className="px-3.5 py-1.5 rounded-lg text-xs font-medium transition"
                style={{
                  color: "var(--text-secondary)",
                  border: "1px solid var(--border)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--text-primary)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--text-secondary)")
                }
              >
                Sign in
              </button>
              <button
                onClick={() => navigate("/register")}
                className="px-3.5 py-1.5 rounded-lg text-xs font-semibold transition"
                style={{
                  background: "linear-gradient(135deg,#0D9488,#0F766E)",
                  color: "#fff",
                  boxShadow: "0 0 0 1px rgba(13,148,136,0.3)",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.9")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
              >
                Get started
              </button>
            </div>
          )}

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1 p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            <span className="w-4 h-0.5 bg-gray-400 block" />
            <span className="w-4 h-0.5 bg-gray-400 block" />
            <span className="w-3 h-0.5 bg-gray-400 block" />
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div
          className="md:hidden border-t px-3 pb-3 pt-2 flex flex-col gap-0.5"
          style={{ borderColor: "var(--border)" }}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <button
                key={item.path}
                onClick={() => {
                  navigate(item.path);
                  setMobileOpen(false);
                }}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition text-left"
                style={{
                  background: active ? "rgba(13,148,136,0.12)" : "transparent",
                  color: active ? "#5EEAD4" : "var(--text-secondary)",
                }}
              >
                <Icon size={15} />
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
