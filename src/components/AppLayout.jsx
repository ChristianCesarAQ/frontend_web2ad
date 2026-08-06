import Topnav from "./Topnav";

export default function AppLayout({
  children,
  isAuth,
  user,
  onLogin,
  onLogout,
}) {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "var(--bg-base)" }}
    >
      <Topnav
        isAuth={isAuth}
        user={user}
        onLogin={onLogin}
        onLogout={onLogout}
      />
      <main className="flex-1 p-6 max-w-screen-2xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
}
