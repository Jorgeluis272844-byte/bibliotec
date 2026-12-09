import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import FormField from '../components/FormField';
import Alert from '../components/Alert';
import useAuth from '../hooks/useAuth';

function validate(form) {
  const errors = {};
  if (form.name.trim().length < 3) errors.name = 'El nombre debe tener al menos 3 caracteres';
  if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) errors.email = 'Escribe un correo válido';
  if (form.password.length < 6) errors.password = 'La contraseña debe tener al menos 6 caracteres';
  if (form.confirm !== form.password) errors.confirm = 'Las contraseñas no coinciden';
  return errors;
}

export default function RegisterPage() {
  const { user, register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to="/" replace />;

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');

    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setLoading(true);
    try {
      await register(form);
      navigate('/', { replace: true });
    } catch (error) {
      // RN-01: 409 si el correo ya está registrado
      setApiError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth">
      <form className="card form" onSubmit={handleSubmit} noValidate>
        <h1>Crear cuenta</h1>
        <p className="muted">Regístrate como lector de la biblioteca.</p>

        <Alert onClose={() => setApiError('')}>{apiError}</Alert>

        <FormField label="Nombre completo" htmlFor="name" error={errors.name}>
          <input id="name" name="name" autoComplete="name" value={form.name} onChange={handleChange} />
        </FormField>
        <FormField label="Correo" htmlFor="email" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} />
        </FormField>
        <FormField label="Contraseña" htmlFor="password" error={errors.password} hint="Mínimo 6 caracteres">
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            value={form.password}
            onChange={handleChange}
          />
        </FormField>
        <FormField label="Confirmar contraseña" htmlFor="confirm" error={errors.confirm}>
          <input
            id="confirm"
            name="confirm"
            type="password"
            autoComplete="new-password"
            value={form.confirm}
            onChange={handleChange}
          />
        </FormField>

        <button type="submit" className="btn btn--primary btn--block" disabled={loading}>
          {loading ? 'Creando cuenta...' : 'Registrarme'}
        </button>
        <p className="auth__switch">
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </p>
      </form>
    </section>
  );
}
