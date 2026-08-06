import PageLayout from "../components/PageLayout";
import TemplateLibrary from "../components/TemplateLibrary";

export default function Templates({ isAuth, user, onLogin, onLogout }) {
  if (!isAuth) {
    return (
      <PageLayout
        isAuth={isAuth}
        user={user}
        onLogin={onLogin}
        onLogout={onLogout}
      >
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold text-white mb-4">
            Acceso requerido
          </h1>
          <p className="text-white/60 mb-6">
            Debes iniciar sesión para acceder a las plantillas.
          </p>
          <a
            href="/login"
            className="bg-black/10 text-white px-6 py-3 rounded hover:bg-black/20"
          >
            Iniciar Sesión
          </a>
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
      <TemplateLibrary />
    </PageLayout>
  );
}
