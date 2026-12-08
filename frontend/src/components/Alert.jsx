// Mensaje dentro de formularios o páginas (por ejemplo el 409 que regresa la API)
export default function Alert({ type = 'error', children, onClose }) {
  if (!children) return null;

  return (
    <div className={`alert alert--${type}`} role={type === 'error' ? 'alert' : 'status'}>
      <span>{children}</span>
      {onClose && (
        <button type="button" className="alert__close" onClick={onClose} aria-label="Cerrar">
          ×
        </button>
      )}
    </div>
  );
}
