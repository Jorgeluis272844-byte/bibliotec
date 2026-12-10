import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

export default function Navbar() {
  const { user, isAdmin, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const close = () => setOpen(false);

  const handleLogout = () => {
    logout();
    close();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" onClick={close}>
          <img src="/book.svg" alt="" width="28" height="28" />
          BiblioTec
        </Link>

        <button
          type="button"
          className="navbar__toggle"
          aria-label="Abrir menú"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          ☰
        </button>

        <div className={`navbar__menu ${open ? 'is-open' : ''}`}>
          <NavLink to="/libros" onClick={close}>Catálogo</NavLink>
          {user && <NavLink to="/prestamos" onClick={close}>Préstamos</NavLink>}
          {user && <NavLink to="/categorias" onClick={close}>Categorías</NavLink>}
          {isAdmin && <NavLink to="/usuarios" onClick={close}>Usuarios</NavLink>}

          <div className="navbar__session">
            {user ? (
              <>
                <span className="navbar__user" title={user.email}>
                  {user.name}
                  <small>{user.isAdmin ? 'Administrador' : 'Lector'}</small>
                </span>
                <button type="button" className="btn btn--light" onClick={handleLogout}>
                  Cerrar sesión
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" onClick={close}>Iniciar sesión</NavLink>
                <Link to="/registro" className="btn btn--accent" onClick={close}>Registrarse</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
