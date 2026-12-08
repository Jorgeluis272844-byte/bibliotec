export default function EmptyState({ title = 'Sin resultados', message, children }) {
  return (
    <div className="state state--empty">
      <p className="state__title">{title}</p>
      {message && <p>{message}</p>}
      {children}
    </div>
  );
}
