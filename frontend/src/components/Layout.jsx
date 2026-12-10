import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

export default function Layout() {
  return (
    <div className="app">
      <Navbar />
      <main className="container main">
        <Outlet />
      </main>
      <footer className="footer">
        <p>BiblioTec · Biblioteca escolar · {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
