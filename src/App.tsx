import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Perfil from "./pages/Perfil";
import PerfilEditar from "./pages/PerfilEditar";
import Inicio from "./pages/Inicio";
import Productos from "./pages/Productos";
import ProductoEditar from "./pages/ProductoEditar";
import Categorias from "./pages/Categorias";
import CategoriaEditar from "./pages/CategoriaEditar";
import Usuarios from "./pages/Usuarios";
import UsuarioEditar from "./pages/UsuarioEditar";
import NotFound from "./pages/NotFound";
import RutaPrivada from "./components/RutaPrivada";
import Layout from "./components/Layout";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route element={<RutaPrivada />}>
        <Route element={<Layout />}>
          <Route path="/" element={<Inicio />} />
             <Route path="/perfil" element={<Perfil />} />
                       <Route path="/perfil/editar" element={<PerfilEditar />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/productos/nuevo" element={<ProductoEditar />} />
          <Route path="/productos/:id/editar" element={<ProductoEditar />} />
          <Route path="/categorias" element={<Categorias />} />
          <Route path="/categorias/nueva" element={<CategoriaEditar />} />
          <Route path="/categorias/:id/editar" element={<CategoriaEditar />} />
          <Route path="/usuarios" element={<Usuarios />} />
          <Route path="/usuarios/nuevo" element={<UsuarioEditar />} />
          <Route path="/usuarios/:id/editar" element={<UsuarioEditar />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;