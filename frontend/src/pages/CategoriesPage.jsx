import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import FormField from '../components/FormField';
import Alert from '../components/Alert';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import ConfirmDialog from '../components/ConfirmDialog';
import useAsync from '../hooks/useAsync';
import { createCategory, deleteCategory, getCategories, updateCategory } from '../services/categoriesService';

const EMPTY_FORM = { name: '', description: '' };

export default function CategoriesPage() {
  const categories = useAsync(getCategories, []);

  // editingId = null significa que el formulario está en modo "crear"
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setFormError('');
  };

  const startEdit = (category) => {
    setEditingId(category.id);
    setForm({ name: category.name, description: category.description });
    setFormError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    if (form.name.trim().length < 3) {
      setFormError('El nombre debe tener al menos 3 caracteres');
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        await updateCategory(editingId, form);
        setMessage({ type: 'success', text: 'Categoría actualizada' });
      } else {
        await createCategory(form);
        setMessage({ type: 'success', text: 'Categoría creada' });
      }
      resetForm();
      categories.reload();
    } catch (error) {
      // 409 si el nombre ya existe
      setFormError(error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteCategory(toDelete.id);
      categories.setData((prev) => prev.filter((c) => c.id !== toDelete.id));
      setMessage({ type: 'success', text: `Se eliminó la categoría ${toDelete.name}` });
      if (editingId === toDelete.id) resetForm();
    } catch (error) {
      // RN-05: 409 si la categoría tiene libros
      setMessage({ type: 'error', text: error.message });
    } finally {
      setDeleting(false);
      setToDelete(null);
    }
  };

  return (
    <section>
      <PageHeader title="Categorías" subtitle="Organiza los libros del catálogo" />

      <form className="card form form--inline" onSubmit={handleSubmit} noValidate>
        <h2>{editingId ? 'Editar categoría' : 'Nueva categoría'}</h2>
        <Alert onClose={() => setFormError('')}>{formError}</Alert>
        <div className="form__row">
          <FormField label="Nombre *" htmlFor="name">
            <input
              id="name"
              value={form.name}
              maxLength={60}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            />
          </FormField>
          <FormField label="Descripción" htmlFor="description">
            <input
              id="description"
              value={form.description}
              maxLength={300}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            />
          </FormField>
        </div>
        <div className="form__actions">
          {editingId && (
            <button type="button" className="btn btn--secondary" onClick={resetForm}>Cancelar</button>
          )}
          <button type="submit" className="btn btn--primary" disabled={saving}>
            {saving ? 'Guardando...' : editingId ? 'Guardar cambios' : 'Agregar categoría'}
          </button>
        </div>
      </form>

      <Alert type={message.type} onClose={() => setMessage({ type: '', text: '' })}>{message.text}</Alert>

      {categories.loading && <Loader text="Cargando categorías..." />}
      {categories.error && <ErrorMessage error={categories.error} onRetry={categories.reload} />}
      {!categories.loading && !categories.error && categories.data.length === 0 && (
        <EmptyState message="Aún no hay categorías. Agrega la primera con el formulario." />
      )}

      {!categories.loading && !categories.error && categories.data.length > 0 && (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Descripción</th>
                <th>Libros</th>
                <th aria-label="Acciones" />
              </tr>
            </thead>
            <tbody>
              {categories.data.map((c) => (
                <tr key={c.id}>
                  <td data-label="Nombre"><strong>{c.name}</strong></td>
                  <td data-label="Descripción">{c.description || '—'}</td>
                  <td data-label="Libros">
                    <Link to={`/libros?categoria=${c.id}`}>{c.booksCount} libro(s)</Link>
                  </td>
                  <td className="table__actions">
                    <button type="button" className="btn btn--secondary btn--sm" onClick={() => startEdit(c)}>
                      Editar
                    </button>
                    <button type="button" className="btn btn--danger btn--sm" onClick={() => setToDelete(c)}>
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Eliminar categoría"
        message={toDelete && `¿Eliminar la categoría "${toDelete.name}"?`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setToDelete(null)}
      />
    </section>
  );
}
