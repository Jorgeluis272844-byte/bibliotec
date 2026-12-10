import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import ConfirmDialog from '../components/ConfirmDialog';
import Alert from '../components/Alert';
import useAsync from '../hooks/useAsync';
import useAuth from '../hooks/useAuth';
import { deleteUser, getUsers } from '../services/usersService';

export default function UsersPage() {
  const { user: currentUser } = useAuth();
  const users = useAsync(getUsers, []);

  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteUser(toDelete.id);
      // Lo quitamos de la lista sin volver a pedir todo
      users.setData((prev) => prev.filter((u) => u.id !== toDelete.id));
      setMessage({ type: 'success', text: `Se eliminó a ${toDelete.name}` });
    } catch (error) {
      // RN-07: 409 si tiene préstamos activos
      setMessage({ type: 'error', text: error.message });
    } finally {
      setDeleting(false);
      setToDelete(null);
    }
  };

  return (
    <section>
      <PageHeader title="Usuarios" subtitle="Solo los administradores pueden gestionar usuarios">
        <Link to="/usuarios/nuevo" className="btn btn--primary">+ Nuevo usuario</Link>
      </PageHeader>

      <Alert type={message.type} onClose={() => setMessage({ type: '', text: '' })}>{message.text}</Alert>

      {users.loading && <Loader text="Cargando usuarios..." />}
      {users.error && <ErrorMessage error={users.error} onRetry={users.reload} />}
      {!users.loading && !users.error && users.data.length === 0 && <EmptyState message="No hay usuarios registrados." />}

      {!users.loading && !users.error && users.data.length > 0 && (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Rol</th>
                <th aria-label="Acciones" />
              </tr>
            </thead>
            <tbody>
              {users.data.map((u) => (
                <tr key={u.id}>
                  <td data-label="Nombre">{u.name}{u.id === currentUser.id && ' (tú)'}</td>
                  <td data-label="Correo">{u.email}</td>
                  <td data-label="Rol">
                    <span className={`badge ${u.isAdmin ? 'badge--admin' : ''}`}>{u.isAdmin ? 'Administrador' : 'Lector'}</span>
                  </td>
                  <td className="table__actions">
                    <Link to={`/prestamos?usuario=${u.id}`} className="btn btn--link">Préstamos</Link>
                    <Link to={`/usuarios/${u.id}/editar`} className="btn btn--secondary btn--sm">Editar</Link>
                    {u.id !== currentUser.id && (
                      <button type="button" className="btn btn--danger btn--sm" onClick={() => setToDelete(u)}>
                        Eliminar
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Eliminar usuario"
        message={toDelete && `¿Eliminar a ${toDelete.name} (${toDelete.email})? Esta acción no se puede deshacer.`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setToDelete(null)}
      />
    </section>
  );
}
