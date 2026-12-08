const LABELS = {
  activo: 'Activo',
  vencido: 'Vencido',
  devuelto: 'Devuelto',
  disponible: 'Disponible',
  agotado: 'Agotado',
};

export default function StatusBadge({ status }) {
  return <span className={`badge badge--${status}`}>{LABELS[status] || status}</span>;
}
