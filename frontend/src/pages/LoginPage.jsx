import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import FormField from '../components/FormField';
import Alert from '../components/Alert';
import useAuth from '../hooks/useAuth';

export default function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  // Si venía de una ruta protegida lo regresamos ahí después de entrar
  const from = location.state?.from || '/';

  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to={from} replace />;

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');

    const validation = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) validation.email = 'Escribe un correo válido';
    if (!form.password) validation.password = 'Escribe tu contraseña';
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setLoading(true);
    try {
      await login(form.email.trim(), form.password);
      navigate(from, { replace: true });
    } catch (error) {
      // 401: credenciales incorrectas
      setApiError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth">
      <form className="card form" onSubmit={handleSubmit} noValidate>
        <h1>Iniciar sesión</h1>
        <p className="muted">Entra para gestionar libros y préstamos.</p>

        <Alert onClose={() => setApiError('')}>{apiError}</Alert>

        <FormField label="Correo" htmlFor="email" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} />
        </FormField>
        <FormField label="Contraseña" htmlFor="password" error={errors.password}>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={form.password}
            onChange={handleChange}
          />
        </FormField>

        <button type="submit" className="btn btn--primary btn--block" disabled={loading}>
          {loading ? 'Entrando...' : 'Entrar'}
        </button>
        <p className="auth__switch">
          ¿No tienes cuenta? <Link to="/registro">Regístrate</Link>
        </p>
      </form>
    </section>
  );
}
