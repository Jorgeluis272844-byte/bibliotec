export default function ErrorMessage({ error, onRetry }) {
  const message = typeof error === 'string' ? error : error?.message || 'Ocurrió un error inesperado';

  return (
    <div className="state state--error" role="alert">
      <p className="state__title">No pudimos cargar la información</p>
      <p>{message}</p>
      {onRetry && (
        <button type="button" className="btn btn--secondary" onClick={onRetry}>
          Reintentar
        </button>
      )}
    </div>
  );
}
