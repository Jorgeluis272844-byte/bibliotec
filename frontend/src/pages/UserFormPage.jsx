import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import FormField from '../components/FormField';
import Alert from '../components/Alert';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import useAsync from '../hooks/useAsync';
import { createUser, getUser, updateUser } from '../services/usersService';

const EMPTY_FORM = { name: '', email: '', password: '', role: 'lector' };

function validate(form, isEdit) {
  const errors = {};
  if (form.name.trim().length < 3) errors.name = 'El nombre debe tener al menos 3 caracteres';
  if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) errors.email = 'Escribe un correo válido';
  // Al editar la contraseña es opcional: si se deja vacía no se cambia
  if ((!isEdit || form.password) && form.password.length < 6) {
    errors.password = 'La contraseña debe tener al menos 6 caracteres';
  }
  return errors;
}

export default function UserFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [saving, setSaving] = useState(false);

  const user = useAsync(() => (isEdit ? getUser(id) : Promise.resolve(null)), [id]);

  useEffect(() => {
    if (user.data) {
      setForm({ name: user.data.name, email: user.data.email, password: '', role: user.data.role });
    }
  }, [user.data]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');

    const validation = validate(form, isEdit);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSaving(true);
    try {
      if (isEdit) await updateUser(id, form);
      else await createUser(form);
      navigate('/usuarios');
    } catch (error) {
      // 409: correo duplicado
      setApiError(error.message);
    } finally {
      setSaving(false);
    }
  };

  if (user.loading) return <Loader />;
  if (user.error) return <ErrorMessage error={user.error} onRetry={user.reload} />;

  return (
    <section className="narrow">
      <PageHeader title={isEdit ? 'Editar usuario' : 'Nuevo usuario'} />

      <form className="card form" onSubmit={handleSubmit} noValidate>
        <Alert onClose={() => setApiError('')}>{apiError}</Alert>

        <FormField label="Nombre *" htmlFor="name" error={errors.name}>
          <input id="name" name="name" value={form.name} onChange={handleChange} />
        </FormField>
        <FormField label="Correo *" htmlFor="email" error={errors.email}>
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange} />
        </FormField>
        <div className="form__row">
          <FormField
            label={isEdit ? 'Nueva contraseña' : 'Contraseña *'}
            htmlFor="password"
            error={errors.password}
            hint={isEdit ? 'Déjala vacía para no cambiarla' : 'Mínimo 6 caracteres'}
          >
            <input id="password" name="password" type="password" autoComplete="new-password" value={form.password} onChange={handleChange} />
          </FormField>
          <FormField label="Rol" htmlFor="role">
            <select id="role" name="role" value={form.role} onChange={handleChange}>
              <option value="lector">Lector</option>
              <option value="admin">Administrador</option>
            </select>
          </FormField>
        </div>

        <div className="form__actions">
          <Link to="/usuarios" className="btn btn--secondary">Cancelar</Link>
          <button type="submit" className="btn btn--primary" disabled={saving}>
            {saving ? 'Guardando...' : 'Guardar usuario'}
          </button>
        </div>
      </form>
    </section>
  );
}
