import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import StatusBadge from '../components/StatusBadge';
import ConfirmDialog from '../components/ConfirmDialog';
import Alert from '../components/Alert';
import useAsync from '../hooks/useAsync';
import useAuth from '../hooks/useAuth';
import { deleteBook, getBook } from '../services/booksService';
import NotFoundPage from './NotFoundPage';

export default function BookDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const book = useAsync(() => getBook(id), [id]);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  const handleDelete = async () => {
    setDeleting(true);
    setDeleteError('');
    try {
      await deleteBook(id);
      navigate('/libros', { replace: true });
    } catch (error) {
      // RN-06: la API responde 409 si el libro tiene préstamos activos
      setDeleteError(error.message);
      setConfirmOpen(false);
    } finally {
      setDeleting(false);
    }
  };

  if (book.loading) return <Loader text="Cargando libro..." />;
  if (book.error?.status === 404 || book.error?.status === 400) return <NotFoundPage />;
  if (book.error) return <ErrorMessage error={book.error} onRetry={book.reload} />;

  const b = book.data;

  return (
    <section>
      <Link to="/libros" className="btn btn--link">← Volver al catálogo</Link>

      <article className="card detail">
        <div className="detail__header">
          <div>
            <span className="chip">{b.category?.name || 'Sin categoría'}</span>
            <h1>{b.title}</h1>
            <p className="muted">{b.author}{b.year ? ` · ${b.year}` : ''}</p>
          </div>
          <StatusBadge status={b.isAvailable ? 'disponible' : 'agotado'} />
        </div>

        <Alert onClose={() => setDeleteError('')}>{deleteError}</Alert>

        <dl className="detail__data">
          <div><dt>ISBN</dt><dd>{b.isbn}</dd></div>
          <div><dt>Categoría</dt><dd>{b.category?.name || '—'}</dd></div>
          <div><dt>Ejemplares</dt><dd>{b.totalCopies}</dd></div>
          <div><dt>Disponibles</dt><dd>{b.availableCopies}</dd></div>
        </dl>

        {b.description && <p className="detail__description">{b.description}</p>}

        {user && (
          <div className="detail__actions">
            <Link to={`/libros/${b.id}/editar`} className="btn btn--secondary">Editar</Link>
            <button type="button" className="btn btn--danger" onClick={() => setConfirmOpen(true)}>
              Eliminar
            </button>
          </div>
        )}
      </article>

      <ConfirmDialog
        open={confirmOpen}
        title="Eliminar libro"
        message={`Se eliminará "${b.title}". Esta acción no se puede deshacer.`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </section>
  );
}
