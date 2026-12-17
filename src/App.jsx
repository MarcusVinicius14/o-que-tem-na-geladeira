import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Favoritas from './pages/Favoritas/Favoritas';
import Ingredientes from './pages/Ingredientes/Ingredientes';
import Inicio from './pages/Inicio/Inicio';
import NaoEncontrado from './pages/NaoEncontrado/NaoEncontrado';
import Receita from './pages/Receita/Receita';
import Resultados from './pages/Resultados/Resultados';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path="ingredientes" element={<Ingredientes />} />
        <Route path="resultados" element={<Resultados />} />
        <Route path="receita/:id" element={<Receita />} />
        <Route path="favoritas" element={<Favoritas />} />
        <Route path="*" element={<NaoEncontrado />} />
      </Route>
    </Routes>
  );
}
