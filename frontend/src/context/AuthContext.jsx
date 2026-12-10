import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import * as authService from '../services/authService';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // Mientras revisamos el token guardado no sabemos si hay sesión o no
  const [checking, setChecking] = useState(authService.hasToken());

  const logout = useCallback(() => {
    authService.logout();
    setUser(null);
  }, []);

  // RF-02: al recargar la página se recupera la sesión con el token del localStorage
  useEffect(() => {
    if (!authService.hasToken()) return;

    authService
      .getCurrentUser()
      .then(setUser)
      .catch(logout)
      .finally(() => setChecking(false));
  }, [logout]);

  // Si la API responde 401 con un token guardado, la sesión expiró
  useEffect(() => {
    window.addEventListener('auth:expired', logout);
    return () => window.removeEventListener('auth:expired', logout);
  }, [logout]);

  const login = useCallback(async (email, password) => {
    const loggedUser = await authService.login(email, password);
    setUser(loggedUser);
    return loggedUser;
  }, []);

  const register = useCallback(async (form) => {
    const newUser = await authService.register(form);
    setUser(newUser);
    return newUser;
  }, []);

  const value = useMemo(
    () => ({ user, checking, isAdmin: user?.isAdmin ?? false, login, register, logout }),
    [user, checking, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
