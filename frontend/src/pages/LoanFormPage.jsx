import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import FormField from '../components/FormField';
import Alert from '../components/Alert';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import useAsync from '../hooks/useAsync';
import useAuth from '../hooks/useAuth';
import { createLoan, getLoan, updateLoanDueDate } from '../services/loansService';
import { getBooks } from '../services/booksService';
import { getUsers } from '../services/usersService';
import { addDays, toInputDate } from '../utils/format';

// Carga las opciones de los selects desde la API (RF-07)
async function loadOptions() {
  const [books, users] = await Promise.all([getBooks({ limit: 50 }), getUsers()]);
  return { books: books.items, users };
}

export default function LoanFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    bookId: searchParams.get('libro') || '',
    userId: user.id,
    dueDate: addDays(14),
  });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [saving, setSaving] = useState(false);

  const options = useAsync(() => (isEdit ? Promise.resolve(null) : loadOptions()), [isEdit]);
  const loan = useAsync(() => (isEdit ? getLoan(id) : Promise.resolve(null)), [id]);

  useEffect(() => {
    if (loan.data) setForm((prev) => ({ ...prev, dueDate: toInputDate(loan.data.dueDate) }));
  }, [loan.data]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');

    const validation = {};
    if (!isEdit && !form.bookId) validation.bookId = 'Selecciona un libro';
    if (!isEdit && !form.userId) validation.userId = 'Selecciona un usuario';
    if (!form.dueDate || form.dueDate <= toInputDate()) validation.dueDate = 'La fecha límite debe ser posterior a hoy';
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSaving(true);
    try {
      if (isEdit) await updateLoanDueDate(id, form.dueDate);
      else await createLoan(form);
      navigate('/prestamos');
    } catch (error) {
      // 409 sin ejemplares (RN-03), 404 libro/usuario inexistente (RN-04)
      setApiError(error.message);
    } finally {
      setSaving(false);
    }
  };

  if (options.loading || loan.loading) return <Loader />;
  if (options.error) return <ErrorMessage error={options.error} onRetry={options.reload} />;
  if (loan.error) return <ErrorMessage error={loan.error} onRetry={loan.reload} />;

  const selectedBook = options.data?.books.find((b) => b.id === form.bookId);

  return (
    <section className="narrow">
      <PageHeader
        title={isEdit ? 'Extender préstamo' : 'Nuevo préstamo'}
        subtitle={isEdit ? `${loan.data.book?.title} · ${loan.data.user?.name}` : 'Al guardar se descuenta un ejemplar del libro'}
      />

      <form className="card form" onSubmit={handleSubmit} noValidate>
        <Alert onClose={() => setApiError('')}>{apiError}</Alert>

        {!isEdit && (
          <>
            <FormField
              label="Libro *"
              htmlFor="bookId"
              error={errors.bookId}
              hint={selectedBook && `${selectedBook.availableCopies} ejemplar(es) disponibles`}
            >
              <select id="bookId" name="bookId" value={form.bookId} onChange={handleChange}>
                <option value="">Selecciona un libro...</option>
                {options.data.books.map((b) => (
                  <option key={b.id} value={b.id} disabled={!b.isAvailable}>
                    {b.title} — {b.author} {b.isAvailable ? `(${b.availableCopies} disp.)` : '(agotado)'}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label="Usuario *" htmlFor="userId" error={errors.userId}>
              <select id="userId" name="userId" value={form.userId} onChange={handleChange}>
                <option value="">Selecciona un usuario...</option>
                {options.data.users.map((u) => (
                  <option key={u.id} value={u.id}>{u.name} — {u.email}</option>
                ))}
              </select>
            </FormField>
          </>
        )}

        <FormField label="Fecha límite de devolución *" htmlFor="dueDate" error={errors.dueDate}>
          <input id="dueDate" name="dueDate" type="date" min={addDays(1)} value={form.dueDate} onChange={handleChange} />
        </FormField>

        <div className="form__actions">
          <Link to="/prestamos" className="btn btn--secondary">Cancelar</Link>
          <button type="submit" className="btn btn--primary" disabled={saving}>
            {saving ? 'Guardando...' : isEdit ? 'Guardar fecha' : 'Registrar préstamo'}
          </button>
        </div>
      </form>
    </section>
  );
}
