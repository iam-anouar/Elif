import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useGet } from "../hooks/useGet";
import { useMutation } from "../hooks/useMutation";
import UsuarioForm from "../components/UsuarioForm";
import { MensajeError, Titulo } from "../components/ui";
import type { DatosUsuario, UsuarioListado } from "../types";

// El usuario edita SUS datos: nombre, email y contraseña (PUT /api/usuarios/me)
function PerfilEditar() {
  const navigate = useNavigate();
  const { refrescarUsuario } = useAuth();
  const { datos, cargando, error } = useGet<UsuarioListado>("/usuarios/me");
  const { enviar, enviando, error: errorGuardar } = useMutation();

  async function guardar(valores: DatosUsuario) {
    const ok = await enviar("/usuarios/me", "PUT", valores);
    if (!ok) return;

    await refrescarUsuario(); // para que la barra muestre el nombre nuevo
    navigate("/perfil");
  }

  if (cargando) return <p>Cargando tus datos...</p>;
  if (error) return <MensajeError>{error}</MensajeError>;
  if (!datos) return null;

  return (
    <>
      <Titulo>Editar mis datos</Titulo>
      {/* Se reutiliza el formulario de usuarios, en modo "mi cuenta" */}
      <UsuarioForm
        esNuevo={false}
        esMiCuenta={true}
        volverA="/perfil"
        inicial={{ nombre: datos.nombre, email: datos.email, activo: datos.activo, rol: "usuario" }}
        enviando={enviando}
        errorServidor={errorGuardar}
        onGuardar={guardar}
      />
    </>
  );
}

export default PerfilEditar;