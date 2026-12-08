import { Link, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="container navbar__inner">
          <Link to="/" className="navbar__brand">BiblioTec</Link>
        </div>
      </nav>
      <main className="container main">
        <Outlet />
      </main>
      <footer className="footer">
        <p>BiblioTec · Biblioteca escolar · {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
