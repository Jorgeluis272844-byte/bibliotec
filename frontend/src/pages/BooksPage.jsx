import { Link, useSearchParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import BookCard from '../components/BookCard';
import Pagination from '../components/Pagination';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import useAsync from '../hooks/useAsync';
import useAuth from '../hooks/useAuth';
import { getBooks } from '../services/booksService';

const PAGE_SIZE = 8;

export default function BooksPage() {
  const { user } = useAuth();
  // La página actual vive en la URL para que sobreviva al recargar
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get('pagina')) || 1;

  const books = useAsync(() => getBooks({ page, limit: PAGE_SIZE }), [page]);

  return (
    <section>
      <PageHeader
        title="Catálogo de libros"
        subtitle={books.data ? `${books.data.total} libro(s) en el catálogo` : undefined}
      >
        {user && <Link to="/libros/nuevo" className="btn btn--primary">+ Nuevo libro</Link>}
      </PageHeader>

      {books.loading && <Loader text="Cargando libros..." />}
      {books.error && <ErrorMessage error={books.error} onRetry={books.reload} />}
      {!books.loading && !books.error && books.data?.items.length === 0 && (
        <EmptyState message="Todavía no hay libros en el catálogo." />
      )}

      {!books.loading && !books.error && books.data?.items.length > 0 && (
        <>
          <div className="grid">
            {books.data.items.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
          <Pagination
            page={books.data.page}
            totalPages={books.data.totalPages}
            onChange={(p) => setSearchParams({ pagina: String(p) })}
          />
        </>
      )}
    </section>
  );
}
