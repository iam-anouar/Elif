import { useNavigate, useParams } from "react-router-dom";
import { useGet } from "../hooks/useGet";
import { useMutation } from "../hooks/useMutation";
import UsuarioForm from "../components/UsuarioForm";
import { MensajeError, Titulo } from "../components/ui";
import type { DatosUsuario, UsuarioListado } from "../types";

const VACIO = { nombre: "", email: "", activo: true };

// Una sola página para /usuarios/nuevo y /usuarios/:id/editar
function UsuarioEditar() {
  const { id } = useParams(); // undefined en "nuevo"
  const esNuevo = id === undefined;
  const navigate = useNavigate();

  // Al editar, cargamos el usuario. Si cambia el id en la URL, se vuelve a cargar.
  const { datos, cargando, error } = useGet<UsuarioListado>(esNuevo ? null : `/usuarios/${id}`);
  const { enviar, enviando, error: errorGuardar } = useMutation();

  async function guardar(valores: DatosUsuario) {
    const ok = esNuevo
      ? await enviar("/usuarios", "POST", valores)
      : await enviar(`/usuarios/${id}`, "PUT", valores);

    // Solo se sale si el servidor respondió bien
    if (ok) navigate("/usuarios");
  }

  if (cargando) return <p>Cargando usuario...</p>;
  if (error) return <MensajeError>{error}</MensajeError>;

  const inicial = datos
    ? { nombre: datos.nombre, email: datos.email, activo: datos.activo }
    : VACIO;

  return (
    <>
      <Titulo>{esNuevo ? "Nuevo usuario" : "Editar usuario"}</Titulo>
      <UsuarioForm
        key={id ?? "nuevo"} // si cambia el id, el formulario empieza de nuevo
        esNuevo={esNuevo}
        inicial={inicial}
        enviando={enviando}
        errorServidor={errorGuardar}
        onGuardar={guardar}
      />
    </>
  );
}

export default UsuarioEditar;