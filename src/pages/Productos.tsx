import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useGet } from "../hooks/useGet";
import { useMutation } from "../hooks/useMutation";
import { useDebounce } from "../hooks/useDebounce";
import {
  Acciones, Boton, Cabecera, EnlaceBoton, Etiqueta, Input, MensajeError, Tabla, TextoSuave, Titulo,
} from "../components/ui";
import type { Producto, RespuestaProductos } from "../types";

function Productos() {
  const { esAdmin } = useAuth();

  // 1. Lo que el usuario escribe (cambia con cada tecla)
  const [texto, setTexto] = useState("");
  // 2. El término que se aplica: el texto, pero 400 ms después de la última tecla
  const termino = useDebounce(texto.trim(), 400);

  // 3. La búsqueda se hace EN EL SERVIDOR con ?q=. Si el término está vacío, se piden todos.
  const url = termino
    ? `/productos?limit=100&q=${encodeURIComponent(termino)}`
    : "/productos?limit=100";
  const { datos, cargando, error, recargar } = useGet<RespuestaProductos>(url);
  const { enviar, enviando, error: errorBorrar } = useMutation();

  const productos = datos?.data ?? [];
  const total = datos?.meta.total ?? 0;

  async function borrar(producto: Producto) {
    if (!window.confirm(`¿Seguro que quieres borrar «${producto.nombre}»?`)) return;

    const ok = await enviar(`/productos/${producto._id}`, "DELETE");
    if (ok) recargar(); // volvemos a pedir la lista al servidor
  }

  return (
    <>
      <Cabecera>
        <Titulo>Productos</Titulo>
        {esAdmin && <EnlaceBoton to="/productos/nuevo">+ Nuevo producto</EnlaceBoton>}
      </Cabecera>

      <Cabecera>
        <Input
          placeholder="Buscar por nombre"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
        <TextoSuave>
          {cargando ? "Buscando..." : `Mostrando ${productos.length} de ${total}`}
        </TextoSuave>
      </Cabecera>

      {errorBorrar && <MensajeError>{errorBorrar}</MensajeError>}
      {error && <MensajeError>{error}</MensajeError>}

      {!cargando && !error && total === 0 && !termino && (
        <TextoSuave>Todavía no hay productos. Crea el primero.</TextoSuave>
      )}

      {!cargando && !error && total === 0 && termino && (
        <TextoSuave>Ningún producto coincide con «{termino}».</TextoSuave>
      )}

      {productos.length > 0 && (
        <Tabla>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Estado</th>
              {esAdmin && <th>Acciones</th>}
            </tr>
          </thead>
          <tbody>
            {productos.map((producto) => (
              <tr key={producto._id}>
                <td>{producto.nombre}</td>
                <td>
                  {producto.precio.toLocaleString("es-ES", { style: "currency", currency: "EUR" })}
                </td>
                <td>{producto.stock}</td>
                <td>
                  <Etiqueta activa={producto.activo}>
                    {producto.activo ? "Activo" : "Inactivo"}
                  </Etiqueta>
                </td>
                {esAdmin && (
                  <td>
                    <Acciones>
                      <EnlaceBoton to={`/productos/${producto._id}/editar`}>Editar</EnlaceBoton>
                      <Boton variante="peligro" disabled={enviando} onClick={() => borrar(producto)}>
                        Borrar
                      </Boton>
                    </Acciones>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </Tabla>
      )}
    </>
  );
}

export default Productos;