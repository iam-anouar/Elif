import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useGet } from "../hooks/useGet";
import { useMutation } from "../hooks/useMutation";
import { useDebounce } from "../hooks/useDebounce";
import {
  Acciones, Boton, Cabecera, EnlaceBoton, Etiqueta, Input, MensajeError, Tabla, TextoSuave, Titulo,
} from "../components/ui";
import type { RespuestaUsuarios, UsuarioListado } from "../types";

// Gestión de usuarios: solo para el administrador (la API responde 403 a los demás)
function Usuarios() {
  const { usuario: yo } = useAuth();

  // Búsqueda en el servidor con debounce, igual que en productos
  const [texto, setTexto] = useState("");
  const termino = useDebounce(texto.trim(), 400);
  const url = termino
    ? `/usuarios?limit=100&q=${encodeURIComponent(termino)}`
    : "/usuarios?limit=100";

  const { datos, cargando, error, recargar } = useGet<RespuestaUsuarios>(url);
  // La API no devuelve el rol de cada usuario, pero sí la lista de administradores
  const admins = useGet<RespuestaUsuarios>("/usuarios?rol=admin&limit=100");
  const { enviar, enviando, error: errorBorrar } = useMutation();

  const usuarios = datos?.data ?? [];
  const total = datos?.meta.total ?? 0;

  function esAdministrador(usuario: UsuarioListado) {
    return admins.datos?.data.some((admin) => admin._id === usuario._id) ?? false;
  }

  async function borrar(usuario: UsuarioListado) {
    if (!window.confirm(`¿Seguro que quieres borrar a «${usuario.nombre}»?`)) return;

    const ok = await enviar(`/usuarios/${usuario._id}`, "DELETE");
    if (ok) recargar(); // volvemos a pedir la lista al servidor
  }

  return (
    <>
      <Cabecera>
        <Titulo>Usuarios</Titulo>
        <EnlaceBoton to="/usuarios/nuevo">+ Nuevo usuario</EnlaceBoton>
      </Cabecera>

      <Cabecera>
        <Input
          placeholder="Buscar por nombre"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
        <TextoSuave>
          {cargando ? "Buscando..." : `Mostrando ${usuarios.length} de ${total}`}
        </TextoSuave>
      </Cabecera>

      {errorBorrar && <MensajeError>{errorBorrar}</MensajeError>}
      {error && <MensajeError>{error}</MensajeError>}

      {!cargando && !error && total === 0 && !termino && (
        <TextoSuave>Todavía no hay usuarios.</TextoSuave>
      )}

      {!cargando && !error && total === 0 && termino && (
        <TextoSuave>Ningún usuario coincide con «{termino}».</TextoSuave>
      )}

      {usuarios.length > 0 && (
        <Tabla>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Email</th>
              <th>Rol</th>
              <th>Estado</th>
              <th>Alta</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((usuario) => (
              <tr key={usuario._id}>
                <td>{usuario.nombre}</td>
                <td>{usuario.email}</td>
                <td>{esAdministrador(usuario) ? "Administrador" : "Usuario"}</td>
                <td>
                  <Etiqueta activa={usuario.activo}>
                    {usuario.activo ? "Activo" : "Inactivo"}
                  </Etiqueta>
                </td>
                <td>{new Date(usuario.createdAt).toLocaleDateString("es-ES")}</td>
                <td>
                  <Acciones>
                    <EnlaceBoton to={`/usuarios/${usuario._id}/editar`}>Editar</EnlaceBoton>
                    {/* No dejamos que el administrador borre su propia cuenta */}
                    {usuario._id !== yo?.id && (
                      <Boton variante="peligro" disabled={enviando} onClick={() => borrar(usuario)}>
                        Borrar
                      </Boton>
                    )}
                  </Acciones>
                </td>
              </tr>
            ))}
          </tbody>
        </Tabla>
      )}
    </>
  );
}

export default Usuarios;