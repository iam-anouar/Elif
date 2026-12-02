import styled from "@emotion/styled";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useGet } from "../hooks/useGet";
import { Tabla, Tarjeta, Titulo, TextoSuave } from "../components/ui";
import type { Categoria, RespuestaProductos, RespuestaUsuarios } from "../types";

// Estilos: pocos, así que van en el mismo archivo
const Rejilla = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: ${({ theme }) => theme.espacios.lg};
  margin: ${({ theme }) => theme.espacios.lg} 0;
`;

const Numero = styled.p`
  margin: ${({ theme }) => theme.espacios.sm} 0;
  font-size: 2.5rem;
  font-weight: bold;
  color: ${({ theme }) => theme.colores.primario};
`;

// Saludo según la hora del día
function saludo() {
  const hora = new Date().getHours();
  if (hora < 12) return "Buenos días";
  if (hora < 20) return "Buenas tardes";
  return "Buenas noches";
}

function Inicio() {
  const { usuario, esAdmin } = useAuth();

  // Con limit=1 la API devuelve muy pocos datos, pero meta.total trae el total
  const productos = useGet<RespuestaProductos>("/productos?limit=1");
  const categorias = useGet<Categoria[]>("/categorias?limit=100");
  // Los usuarios solo los puede ver el administrador: a los demás no se les pide (null)
  const usuarios = useGet<RespuestaUsuarios>(esAdmin ? "/usuarios?limit=1" : null);
  // Productos con 5 unidades o menos (la API filtra con stockMax)
  const pocoStock = useGet<RespuestaProductos>("/productos?stockMax=5&limit=5");
  const listaPocoStock = pocoStock.datos?.data ?? [];

  return (
    <>
      <Titulo>
        {saludo()}, {usuario?.nombre}
      </Titulo>
      <TextoSuave>Este es el resumen de tu tienda.</TextoSuave>

      <Rejilla>
        <Tarjeta>
          <TextoSuave>Productos</TextoSuave>
          <Numero>
            {productos.cargando ? "…" : productos.error ? "—" : productos.datos?.meta.total}
          </Numero>
          <Link to="/productos">Ver productos</Link>
        </Tarjeta>

        <Tarjeta>
          <TextoSuave>Categorías</TextoSuave>
          <Numero>
            {categorias.cargando ? "…" : categorias.error ? "—" : categorias.datos?.length}
          </Numero>
          <Link to="/categorias">Ver categorías</Link>
        </Tarjeta>

        {esAdmin && (
          <Tarjeta>
            <TextoSuave>Usuarios</TextoSuave>
            <Numero>
              {usuarios.cargando ? "…" : usuarios.error ? "—" : usuarios.datos?.meta.total}
            </Numero>
            <Link to="/usuarios">Ver usuarios</Link>
          </Tarjeta>
        )}
      </Rejilla>

      <Tarjeta>
        <h2>Productos con poco stock</h2>
        <TextoSuave>
          {pocoStock.cargando
            ? "Cargando..."
            : `Con 5 unidades o menos: ${pocoStock.datos?.meta.total ?? 0}`}
        </TextoSuave>
        <br />

        {pocoStock.error && <TextoSuave>{pocoStock.error}</TextoSuave>}

        {listaPocoStock.length > 0 && (
          <Tabla>
            <thead>
              <tr>
                <th>Producto</th>
                <th>Stock</th>
              </tr>
            </thead>
            <tbody>
              {listaPocoStock.map((producto) => (
                <tr key={producto._id}>
                  <td>{producto.nombre}</td>
                  <td>{producto.stock}</td>
                </tr>
              ))}
            </tbody>
          </Tabla>
        )}
      </Tarjeta>
    </>
  );
}

export default Inicio;