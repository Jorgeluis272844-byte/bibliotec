import { Link } from 'react-router-dom';
import useAsync from '../hooks/useAsync';
import useAuth from '../hooks/useAuth';
import { getBooks } from '../services/booksService';
import { getCategories } from '../services/categoriesService';
import { getLoans } from '../services/loansService';

// Resumen con datos reales de la API: totales de libros, categorías y préstamos
async function loadStats(withLoans) {
  const [books, available, categories] = await Promise.all([
    getBooks({ limit: 1 }),
    getBooks({ limit: 1, available: 'true' }),
    getCategories(),
  ]);
  const stats = { books: books.total, available: available.total, categories: categories.length };

  if (withLoans) {
    const [active, overdue] = await Promise.all([
      getLoans({ status: 'activo', limit: 1 }),
      getLoans({ status: 'vencido', limit: 1 }),
    ]);
    stats.active = active.total;
    stats.overdue = overdue.total;
  }
  return stats;
}

function StatCard({ label, value, to, tone }) {
  return (
    <Link to={to} className={`card stat ${tone ? `stat--${tone}` : ''}`}>
      <span className="stat__value">{value ?? '—'}</span>
      <span className="stat__label">{label}</span>
    </Link>
  );
}

export default function HomePage() {
  const { user } = useAuth();
  const stats = useAsync(() => loadStats(Boolean(user)), [user]);

  return (
    <section>
      <div className="hero">
        <h1>Bienvenido a BiblioTec</h1>
        <p>
          Consulta el catálogo de la biblioteca escolar, revisa cuántos ejemplares quedan
          y lleva el control de préstamos y devoluciones en un solo lugar.
        </p>
        <div className="hero__actions">
          <Link to="/libros" className="btn btn--accent">Explorar catálogo</Link>
          {user ? (
            <Link to="/prestamos/nuevo" className="btn btn--light">Registrar préstamo</Link>
          ) : (
            <Link to="/login" className="btn btn--light">Iniciar sesión</Link>
          )}
        </div>
      </div>

      {stats.error && <p className="muted">No se pudieron cargar las estadísticas: {stats.error.message}</p>}

      <div className="stats">
        <StatCard label="Libros en catálogo" value={stats.loading ? '…' : stats.data?.books} to="/libros" />
        <StatCard
          label="Con ejemplares disponibles"
          value={stats.loading ? '…' : stats.data?.available}
          to="/libros?disponible=true"
        />
        <StatCard label="Categorías" value={stats.loading ? '…' : stats.data?.categories} to={user ? '/categorias' : '/libros'} />
        {user && (
          <>
            <StatCard label="Préstamos activos" value={stats.loading ? '…' : stats.data?.active} to="/prestamos?estado=activo" />
            <StatCard
              label="Préstamos vencidos"
              value={stats.loading ? '…' : stats.data?.overdue}
              to="/prestamos?estado=vencido"
              tone="danger"
            />
          </>
        )}
      </div>
    </section>
  );
}
