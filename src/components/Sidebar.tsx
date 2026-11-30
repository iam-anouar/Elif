import { useAuth } from "../hooks/useAuth";
import { Menu, Enlace } from "./Sidebar.styles";

function Sidebar() {
  const { esAdmin } = useAuth();

  return (
    <Menu>
      <Enlace to="/" end>Inicio</Enlace>
      <Enlace to="/productos">Productos</Enlace>
      <Enlace to="/categorias">Categorías</Enlace>
      {/* Solo el administrador gestiona usuarios */}
      {esAdmin && <Enlace to="/usuarios">Usuarios</Enlace>}
    </Menu>
  );
}

export default Sidebar;