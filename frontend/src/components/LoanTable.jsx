import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';
import { formatDate } from '../utils/format';

// Tabla reutilizable: en Préstamos muestra libro y usuario, en el detalle del libro solo el usuario
export default function LoanTable({ loans, showBook = true, showUser = true, renderActions }) {
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            {showBook && <th>Libro</th>}
            {showUser && <th>Usuario</th>}
            <th>Préstamo</th>
            <th>Fecha límite</th>
            <th>Devolución</th>
            <th>Estado</th>
            {renderActions && <th aria-label="Acciones" />}
          </tr>
        </thead>
        <tbody>
          {loans.map((loan) => (
            <tr key={loan.id}>
              {showBook && (
                <td data-label="Libro">
                  {loan.book ? <Link to={`/libros/${loan.book.id}`}>{loan.book.title}</Link> : 'Libro eliminado'}
                </td>
              )}
              {showUser && <td data-label="Usuario">{loan.user?.name || 'Usuario eliminado'}</td>}
              <td data-label="Préstamo">{formatDate(loan.loanDate)}</td>
              <td data-label="Fecha límite">{formatDate(loan.dueDate)}</td>
              <td data-label="Devolución">{formatDate(loan.returnDate)}</td>
              <td data-label="Estado"><StatusBadge status={loan.status} /></td>
              {renderActions && <td className="table__actions">{renderActions(loan)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
