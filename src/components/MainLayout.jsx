import PublicNavbar from "./PublicNavbar";

export default function MainLayout({
  isLoggedIn,
  user,
  onLogin,
  onLogout,
  children,
}) {
  if (isLoggedIn) {
    // Las vistas autenticadas se encargan de su propio layout (PageLayout)
    return <>{children}</>;
  }

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "var(--bg-base)" }}
    >
      <PublicNavbar />
      <main className="flex-1 pt-16">{children}</main>
    </div>
  );
}
