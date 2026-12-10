import { useEffect, useState } from 'react';

// Filtros del catálogo: búsqueda por título/autor, categoría y disponibilidad
export default function BookFilters({ filters, categories, onChange }) {
  const [search, setSearch] = useState(filters.search);

  // Si cambian los filtros desde la URL actualizamos el input
  useEffect(() => setSearch(filters.search), [filters.search]);

  // Espera 400 ms después de escribir para no hacer una petición por cada letra
  useEffect(() => {
    if (search === filters.search) return undefined;
    const timer = setTimeout(() => onChange({ search }), 400);
    return () => clearTimeout(timer);
  }, [search, filters.search, onChange]);

  const hasFilters = filters.search || filters.category || filters.available;

  return (
    <form className="filters" onSubmit={(e) => e.preventDefault()} role="search">
      <input
        type="search"
        placeholder="Buscar por título o autor..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        aria-label="Buscar por título o autor"
      />
      <select
        value={filters.category}
        onChange={(e) => onChange({ category: e.target.value })}
        aria-label="Filtrar por categoría"
      >
        <option value="">Todas las categorías</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>
      <select
        value={filters.available}
        onChange={(e) => onChange({ available: e.target.value })}
        aria-label="Filtrar por disponibilidad"
      >
        <option value="">Cualquier disponibilidad</option>
        <option value="true">Con ejemplares disponibles</option>
        <option value="false">Agotados</option>
      </select>
      {hasFilters && (
        <button
          type="button"
          className="btn btn--link"
          onClick={() => {
            setSearch('');
            onChange({ search: '', category: '', available: '' });
          }}
        >
          Limpiar filtros
        </button>
      )}
    </form>
  );
}
