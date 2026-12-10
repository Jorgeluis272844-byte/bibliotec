import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

export default function BookCard({ book }) {
  return (
    <article className="card book-card">
      <div className="book-card__top">
        <span className="chip">{book.category?.name || 'Sin categoría'}</span>
        <StatusBadge status={book.isAvailable ? 'disponible' : 'agotado'} />
      </div>
      <h3 className="book-card__title">
        <Link to={`/libros/${book.id}`}>{book.title}</Link>
      </h3>
      <p className="muted">{book.author}{book.year ? ` · ${book.year}` : ''}</p>
      <p className="book-card__copies">
        {book.availableCopies} de {book.totalCopies} ejemplares disponibles
      </p>
      <Link to={`/libros/${book.id}`} className="btn btn--secondary btn--block">
        Ver detalle
      </Link>
    </article>
  );
}
