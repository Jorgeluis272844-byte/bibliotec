import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import BooksPage from './pages/BooksPage';
import BookDetailPage from './pages/BookDetailPage';
import BookFormPage from './pages/BookFormPage';
import CategoriesPage from './pages/CategoriesPage';
import LoansPage from './pages/LoansPage';
import UsersPage from './pages/UsersPage';
import UserFormPage from './pages/UserFormPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Rutas públicas */}
        <Route path="/" element={<HomePage />} />
        <Route path="/libros" element={<BooksPage />} />
        <Route path="/libros/:id" element={<BookDetailPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/registro" element={<RegisterPage />} />

        {/* Rutas que requieren sesión */}
        <Route element={<ProtectedRoute />}>
          <Route path="/libros/nuevo" element={<BookFormPage />} />
          <Route path="/libros/:id/editar" element={<BookFormPage />} />
          <Route path="/categorias" element={<CategoriesPage />} />
          <Route path="/prestamos" element={<LoansPage />} />
        </Route>

        {/* Solo administradores */}
        <Route element={<ProtectedRoute adminOnly />}>
          <Route path="/usuarios" element={<UsersPage />} />
          <Route path="/usuarios/nuevo" element={<UserFormPage />} />
          <Route path="/usuarios/:id/editar" element={<UserFormPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
