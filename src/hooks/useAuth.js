import { useState, useEffect, useCallback } from "react";

/**
 * Hook personalizado: useAuth
 *
 * Centraliza toda la lógica de autenticación.
 *
 * Returns:
 * - isAuth: boolean si está autenticado
 * - user: objeto con datos del usuario
 * - handleLogin: callback para login
 * - handleLogout: callback para logout
 * - isLoading: boolean si está cargando estado inicial
 *
 * Uso:
 * const { isAuth, user, handleLogin, handleLogout } = useAuth();
 */
export function useAuth() {
  const [isAuth, setIsAuth] = useState(false);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Inicializar autenticación desde localStorage o parámetros de URL
  useEffect(() => {
    const initializeAuth = () => {
      try {
        // Verificar token en URL (OAuth callback)
        const urlParams = new URLSearchParams(window.location.search);
        const accessToken = urlParams.get("access_token");
        const email = urlParams.get("email");
        const profilePicture = urlParams.get("profile_picture");
        const type = urlParams.get("type") || "basic";

        if (accessToken && email) {
          const userData = { email, accessToken, type, profilePicture };
          setUser(userData);
          setIsAuth(true);
          localStorage.setItem("user", JSON.stringify(userData));

          // Limpiar URL para no exponer el token
          window.history.replaceState(
            {},
            document.title,
            window.location.pathname,
          );
        } else {
          // Verificar localStorage
          const storedUser = localStorage.getItem("user");
          if (storedUser) {
            const parsed = JSON.parse(storedUser);
            setUser(parsed);
            setIsAuth(true);
          }
        }
      } catch (error) {
        console.error("Error initializing auth", error);
        localStorage.removeItem("user");
        setIsAuth(false);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const handleLogin = useCallback((userData) => {
    const fullUserData = { ...userData, type: userData.type || "basic" };
    setUser(fullUserData);
    setIsAuth(true);
    localStorage.setItem("user", JSON.stringify(fullUserData));
  }, []);

  const handleLogout = useCallback(() => {
    setUser(null);
    setIsAuth(false);
    localStorage.removeItem("user");
  }, []);

  return {
    isAuth,
    user,
    handleLogin,
    handleLogout,
    isLoading,
  };
}

export default useAuth;
