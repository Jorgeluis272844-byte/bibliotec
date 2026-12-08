// Envuelve un input con su etiqueta y el mensaje de error de validación
export default function FormField({ label, htmlFor, error, hint, children }) {
  return (
    <div className={`field ${error ? 'field--error' : ''}`}>
      <label htmlFor={htmlFor}>{label}</label>
      {children}
      {error ? <small className="field__error">{error}</small> : hint && <small className="muted">{hint}</small>}
    </div>
  );
}
