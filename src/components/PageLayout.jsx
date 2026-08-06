import { useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function PageLayout({
  children,
  isAuth,
  user,
  onLogin,
  onLogout,
}) {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("sidebarCollapsed") === "true";
  });

  const handleSidebarToggle = (nextValue) => {
    const nextState =
      typeof nextValue === "boolean" ? nextValue : !isSidebarCollapsed;
    setIsSidebarCollapsed(nextState);
    localStorage.setItem("sidebarCollapsed", nextState.toString());
  };

  return (
    <div className="flex min-h-screen" style={{ background: "var(--bg-base)" }}>
      <Sidebar
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={handleSidebarToggle}
        isAuth={isAuth}
        user={user}
        onLogout={onLogout}
      />

      <div
        className="flex-1 flex flex-col transition-all duration-300"
        style={{ marginLeft: isSidebarCollapsed ? "68px" : "240px" }}
      >
        <Topbar
          className="sticky top-0 z-30"
          isAuth={isAuth}
          user={user}
          onLogin={onLogin}
          onLogout={onLogout}
        />

        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-7xl mx-auto space-y-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
