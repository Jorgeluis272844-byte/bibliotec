import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import FormField from '../components/FormField';
import Alert from '../components/Alert';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import useAsync from '../hooks/useAsync';
import { createBook, getBook, updateBook } from '../services/booksService';
import { getCategories } from '../services/categoriesService';

const EMPTY_FORM = {
  title: '',
  author: '',
  isbn: '',
  year: '',
  description: '',
  categoryId: '',
  totalCopies: '1',
};

// Mismas reglas que el esquema de Joi del backend, para avisar antes de enviar
function validate(form) {
  const errors = {};
  const year = Number(form.year);

  if (form.title.trim().length < 2) errors.title = 'El título debe tener al menos 2 caracteres';
  if (form.author.trim().length < 3) errors.author = 'El autor debe tener al menos 3 caracteres';
  if (!/^[0-9-]{10,17}$/.test(form.isbn.trim())) errors.isbn = 'Solo números y guiones (10 a 17 caracteres)';
  if (form.year !== '' && (!Number.isInteger(year) || year < 1000 || year > new Date().getFullYear())) {
    errors.year = 'Año inválido';
  }
  if (!form.categoryId) errors.categoryId = 'Selecciona una categoría';
  if (!Number.isInteger(Number(form.totalCopies)) || Number(form.totalCopies) < 1) {
    errors.totalCopies = 'Debe haber al menos 1 ejemplar';
  }
  return errors;
}

export default function BookFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [saving, setSaving] = useState(false);

  // Las categorías del select se cargan desde la API
  const categories = useAsync(getCategories, []);
  const book = useAsync(() => (isEdit ? getBook(id) : Promise.resolve(null)), [id]);

  useEffect(() => {
    if (book.data) {
      setForm({
        title: book.data.title,
        author: book.data.author,
        isbn: book.data.isbn,
        year: String(book.data.year),
        description: book.data.description,
        categoryId: book.data.category?.id || '',
        totalCopies: String(book.data.totalCopies),
      });
    }
  }, [book.data]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');

    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSaving(true);
    try {
      const saved = isEdit ? await updateBook(id, form) : await createBook(form);
      navigate(`/libros/${saved.id}`);
    } catch (error) {
      // 400 (datos inválidos), 404 (categoría inexistente) o 409 (ISBN repetido)
      setApiError(error.message);
    } finally {
      setSaving(false);
    }
  };

  if (book.loading || categories.loading) return <Loader />;
  if (book.error) return <ErrorMessage error={book.error} onRetry={book.reload} />;
  if (categories.error) return <ErrorMessage error={categories.error} onRetry={categories.reload} />;

  if (categories.data.length === 0) {
    return (
      <EmptyState title="Primero crea una categoría" message="Todo libro debe pertenecer a una categoría.">
        <Link to="/categorias" className="btn btn--primary">Ir a categorías</Link>
      </EmptyState>
    );
  }

  return (
    <section className="narrow">
      <PageHeader title={isEdit ? 'Editar libro' : 'Nuevo libro'} />

      <form className="card form" onSubmit={handleSubmit} noValidate>
        <Alert onClose={() => setApiError('')}>{apiError}</Alert>

        <FormField label="Título *" htmlFor="title" error={errors.title}>
          <input id="title" name="title" value={form.title} onChange={handleChange} maxLength={150} />
        </FormField>

        <FormField label="Autor *" htmlFor="author" error={errors.author}>
          <input id="author" name="author" value={form.author} onChange={handleChange} maxLength={100} />
        </FormField>

        <div className="form__row">
          <FormField label="ISBN *" htmlFor="isbn" error={errors.isbn}>
            <input id="isbn" name="isbn" value={form.isbn} onChange={handleChange} placeholder="978-607-..." />
          </FormField>
          <FormField label="Año de publicación" htmlFor="year" error={errors.year}>
            <input id="year" name="year" type="number" value={form.year} onChange={handleChange} />
          </FormField>
        </div>

        <div className="form__row">
          <FormField label="Categoría *" htmlFor="categoryId" error={errors.categoryId}>
            <select id="categoryId" name="categoryId" value={form.categoryId} onChange={handleChange}>
              <option value="">Selecciona...</option>
              {categories.data.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </FormField>
          <FormField
            label="Ejemplares totales *"
            htmlFor="totalCopies"
            error={errors.totalCopies}
            hint={isEdit ? 'Los disponibles se ajustan solos' : undefined}
          >
            <input id="totalCopies" name="totalCopies" type="number" min="1" value={form.totalCopies} onChange={handleChange} />
          </FormField>
        </div>

        <FormField label="Descripción" htmlFor="description">
          <textarea id="description" name="description" rows="4" value={form.description} onChange={handleChange} maxLength={1000} />
        </FormField>

        <div className="form__actions">
          <Link to={isEdit ? `/libros/${id}` : '/libros'} className="btn btn--secondary">Cancelar</Link>
          <button type="submit" className="btn btn--primary" disabled={saving}>
            {saving ? 'Guardando...' : 'Guardar libro'}
          </button>
        </div>
      </form>
    </section>
  );
}
