import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="not-found">
      <p className="not-found__code">404</p>
      <h1>Página no encontrada</h1>
      <p className="muted">La página que buscas no existe o fue eliminada.</p>
      <Link to="/" className="btn btn--primary">Volver al inicio</Link>
    </section>
  );
}
