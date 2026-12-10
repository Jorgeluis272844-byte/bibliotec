import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import LoanTable from '../components/LoanTable';
import Pagination from '../components/Pagination';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import ConfirmDialog from '../components/ConfirmDialog';
import Alert from '../components/Alert';
import useAsync from '../hooks/useAsync';
import useAuth from '../hooks/useAuth';
import { deleteLoan, getLoans, returnLoan } from '../services/loansService';

const PAGE_SIZE = 10;

export default function LoansPage() {
  const { user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();

  const status = searchParams.get('estado') || '';
  const userFilter = searchParams.get('usuario') || '';
  const page = Number(searchParams.get('pagina')) || 1;

  const loans = useAsync(
    () => getLoans({ status, user: userFilter, page, limit: PAGE_SIZE }),
    [status, userFilter, page]
  );

  const [message, setMessage] = useState({ type: '', text: '' });
  const [returningId, setReturningId] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const setParam = (key, value) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value) next.set(key, value);
      else next.delete(key);
      if (key !== 'pagina') next.delete('pagina');
      return next;
    });
  };

  // RF-08: registrar la devolución (la API suma el ejemplar de vuelta al libro)
  const handleReturn = async (loan) => {
    setReturningId(loan.id);
    setMessage({ type: '', text: '' });
    try {
      const updated = await returnLoan(loan.id);
      loans.setData((prev) => ({
        ...prev,
        items: prev.items.map((l) => (l.id === updated.id ? updated : l)),
      }));
      setMessage({ type: 'success', text: `Se registró la devolución de "${loan.book?.title}"` });
    } catch (error) {
      // RN-11: 409 si ya estaba devuelto
      setMessage({ type: 'error', text: error.message });
    } finally {
      setReturningId(null);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteLoan(toDelete.id);
      setMessage({ type: 'success', text: 'Préstamo eliminado' });
      loans.reload();
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    } finally {
      setDeleting(false);
      setToDelete(null);
    }
  };

  return (
    <section>
      <PageHeader title="Préstamos" subtitle={loans.data ? `${loans.data.total} préstamo(s)` : undefined}>
        <Link to="/prestamos/nuevo" className="btn btn--primary">+ Nuevo préstamo</Link>
      </PageHeader>

      <div className="filters">
        <select value={status} onChange={(e) => setParam('estado', e.target.value)} aria-label="Filtrar por estado">
          <option value="">Todos los estados</option>
          <option value="activo">Activos</option>
          <option value="vencido">Vencidos</option>
          <option value="devuelto">Devueltos</option>
        </select>
        <label className="checkbox">
          <input
            type="checkbox"
            checked={userFilter === user.id}
            onChange={(e) => setParam('usuario', e.target.checked ? user.id : '')}
          />
          Solo mis préstamos
        </label>
        {userFilter && userFilter !== user.id && (
          <button type="button" className="btn btn--link" onClick={() => setParam('usuario', '')}>
            Quitar filtro de usuario
          </button>
        )}
      </div>

      <Alert type={message.type} onClose={() => setMessage({ type: '', text: '' })}>{message.text}</Alert>

      {loans.loading && <Loader text="Cargando préstamos..." />}
      {loans.error && <ErrorMessage error={loans.error} onRetry={loans.reload} />}
      {!loans.loading && !loans.error && loans.data?.items.length === 0 && (
        <EmptyState message="No hay préstamos con esos filtros." />
      )}

      {!loans.loading && !loans.error && loans.data?.items.length > 0 && (
        <>
          <LoanTable
            loans={loans.data.items}
            renderActions={(loan) => (
              <>
                {loan.isActive && (
                  <>
                    <button
                      type="button"
                      className="btn btn--primary btn--sm"
                      disabled={returningId === loan.id}
                      onClick={() => handleReturn(loan)}
                    >
                      {returningId === loan.id ? 'Registrando...' : 'Devolver'}
                    </button>
                    <Link to={`/prestamos/${loan.id}/editar`} className="btn btn--secondary btn--sm">Extender</Link>
                  </>
                )}
                <button type="button" className="btn btn--danger btn--sm" onClick={() => setToDelete(loan)}>
                  Eliminar
                </button>
              </>
            )}
          />
          <Pagination page={loans.data.page} totalPages={loans.data.totalPages} onChange={(p) => setParam('pagina', String(p))} />
        </>
      )}

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Eliminar préstamo"
        message={
          toDelete?.isActive
            ? 'Este préstamo sigue activo: al eliminarlo el ejemplar vuelve a quedar disponible.'
            : '¿Eliminar este préstamo del historial?'
        }
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setToDelete(null)}
      />
    </section>
  );
}
