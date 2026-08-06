import { Settings, User, LogOut, ChevronDown } from "lucide-react";
import { useState } from "react";

export default function Topbar({
  className = "",
  isAuth,
  user,
  onLogin,
  onLogout,
}) {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div
      className={`flex items-center justify-between px-6 py-3 ${className}`}
      style={{
        background: "var(--bg-surface)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div />

      <div className="flex items-center gap-2">
        {isAuth ? (
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg transition"
              style={{
                background: showMenu ? "var(--bg-elevated)" : "transparent",
                border: "1px solid var(--border)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "var(--bg-elevated)")
              }
              onMouseLeave={(e) => {
                if (!showMenu) e.currentTarget.style.background = "transparent";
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
              <div
                className="absolute right-0 mt-1 rounded-xl overflow-hidden z-50"
                style={{
                  background: "var(--bg-elevated)",
                  border: "1px solid var(--border)",
                  minWidth: "200px",
                  boxShadow: "0 16px 40px rgba(0,0,0,0.5)",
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
                      e.currentTarget.style.background = "var(--bg-overlay)";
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
                      e.currentTarget.style.background = "var(--bg-overlay)";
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
            )}
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <a
              href="/login"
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
            </a>
            <a
              href="/register"
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold"
              style={{ background: "var(--accent)", color: "#fff" }}
            >
              Get started
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
