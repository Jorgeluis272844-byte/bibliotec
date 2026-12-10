import { useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import BookFilters from '../components/BookFilters';
import BookCard from '../components/BookCard';
import Pagination from '../components/Pagination';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import useAsync from '../hooks/useAsync';
import useAuth from '../hooks/useAuth';
import { getBooks } from '../services/booksService';
import { getCategories } from '../services/categoriesService';

const PAGE_SIZE = 8;

export default function BooksPage() {
  const { user } = useAuth();
  // Los filtros viven en la URL: así se pueden compartir y sobreviven al recargar
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = {
    search: searchParams.get('q') || '',
    category: searchParams.get('categoria') || '',
    available: searchParams.get('disponible') || '',
    page: Number(searchParams.get('pagina')) || 1,
  };

  const books = useAsync(
    () => getBooks({ ...filters, limit: PAGE_SIZE }),
    [filters.search, filters.category, filters.available, filters.page]
  );
  const categories = useAsync(getCategories, []);

  const updateParams = useCallback(
    (changes) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        const keys = { search: 'q', category: 'categoria', available: 'disponible', page: 'pagina' };
        Object.entries(changes).forEach(([key, value]) => {
          if (value) next.set(keys[key], value);
          else next.delete(keys[key]);
        });
        // Cualquier filtro nuevo regresa a la página 1
        if (!('page' in changes)) next.delete('pagina');
        return next;
      });
    },
    [setSearchParams]
  );

  return (
    <section>
      <PageHeader
        title="Catálogo de libros"
        subtitle={books.data ? `${books.data.total} libro(s) encontrados` : 'Busca y filtra el catálogo'}
      >
        {user && <Link to="/libros/nuevo" className="btn btn--primary">+ Nuevo libro</Link>}
      </PageHeader>

      <BookFilters filters={filters} categories={categories.data || []} onChange={updateParams} />

      {books.loading && <Loader text="Cargando libros..." />}
      {books.error && <ErrorMessage error={books.error} onRetry={books.reload} />}
      {!books.loading && !books.error && books.data?.items.length === 0 && (
        <EmptyState message="No hay libros que coincidan con los filtros seleccionados." />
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
            onChange={(page) => updateParams({ page })}
          />
        </>
      )}
    </section>
  );
}
