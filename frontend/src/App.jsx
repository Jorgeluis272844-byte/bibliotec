import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Rutas públicas */}
        {/* Temporal hasta tener la página de inicio */}
        <Route path="/" element={<h1>Bienvenido a BiblioTec</h1>} />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
