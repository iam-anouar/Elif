import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useGet } from "../hooks/useGet";
import { useMutation } from "../hooks/useMutation";
import UsuarioForm from "../components/UsuarioForm";
import { MensajeError, TextoSuave, Titulo } from "../components/ui";
import type { DatosUsuario, Rol, RespuestaUsuarios, UsuarioListado } from "../types";

const VACIO = { nombre: "", email: "", activo: true, rol: "usuario" as Rol };

// Una sola página para /usuarios/nuevo y /usuarios/:id/editar
function UsuarioEditar() {
  const { id } = useParams(); // undefined en "nuevo"
  const esNuevo = id === undefined;
  const navigate = useNavigate();
  const { usuario: yo } = useAuth();

  // Al editar, cargamos el usuario. Si cambia el id en la URL, se vuelve a cargar.
  const { datos, cargando, error } = useGet<UsuarioListado>(esNuevo ? null : `/usuarios/${id}`);
  // La API no devuelve el rol de cada usuario, pero sí la lista de administradores
  const admins = useGet<RespuestaUsuarios>(esNuevo ? null : "/usuarios?rol=admin&limit=100");
  const { enviar, enviando, error: errorGuardar } = useMutation();

  async function guardar(valores: DatosUsuario) {
    const ok = esNuevo
      ? await enviar("/usuarios", "POST", valores)
      : await enviar(`/usuarios/${id}`, "PUT", valores);

    // Solo se sale si el servidor respondió bien
    if (ok) navigate("/usuarios");
  }

  if (cargando || admins.cargando) return <p>Cargando usuario...</p>;
  if (error) return <MensajeError>{error}</MensajeError>;

  const esAdmin = admins.datos?.data.some((admin) => admin._id === id) ?? false;
  const inicial = datos
    ? { nombre: datos.nombre, email: datos.email, activo: datos.activo, rol: (esAdmin ? "admin" : "usuario") as Rol }
    : VACIO;

  return (
    <>
      <Titulo>{esNuevo ? "Nuevo usuario" : "Editar usuario"}</Titulo>
      {esNuevo && (
        <TextoSuave>Los usuarios nuevos se crean con rol «Usuario». El rol se puede cambiar después al editarlo.</TextoSuave>
      )}
      <br />
      <UsuarioForm
        key={id ?? "nuevo"} // si cambia el id, el formulario empieza de nuevo
        esNuevo={esNuevo}
        esMiCuenta={id === yo?.id}


        volverA="/usuarios"
        inicial={inicial}
        enviando={enviando}
        errorServidor={errorGuardar}
        onGuardar={guardar}
      />
    </>
  );
}

export default UsuarioEditar;