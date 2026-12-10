import { Navigate, Outlet, useLocation } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import Loader from './Loader';

// RF-03: sin sesión no se puede entrar a las vistas privadas.
// Con adminOnly además exige rol de administrador.
export default function ProtectedRoute({ adminOnly = false }) {
  const { user, checking, isAdmin } = useAuth();
  const location = useLocation();

  if (checking) return <Loader text="Verificando sesión..." />;

  if (!user) {
    // Guardamos a dónde quería ir para regresarlo después del login
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (adminOnly && !isAdmin) return <Navigate to="/" replace />;

  return <Outlet />;
}
