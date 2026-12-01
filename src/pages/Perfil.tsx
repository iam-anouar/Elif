import styled from "@emotion/styled";
import { useAuth } from "../hooks/useAuth";
import { useGet } from "../hooks/useGet";
import Avatar from "../components/Avatar";
import { Cabecera, EnlaceBoton, MensajeError, Tarjeta, Titulo, TextoSuave } from "../components/ui";
import type { Usuario } from "../types";

// Estilos: pocos, así que van en el mismo archivo
const DatosPrincipales = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.espacios.lg};
  margin-bottom: ${({ theme }) => theme.espacios.lg};
`;

const Dato = styled.p`
  margin: ${({ theme }) => theme.espacios.sm} 0;
`;

function Perfil() {
  const { usuario: usuarioSesion } = useAuth();
  // Los datos del perfil se piden al servidor
  const { datos, cargando, error } = useGet<{ usuario: Usuario }>("/auth/me");

  if (cargando) return <p>Cargando perfil...</p>;
  if (error) return <MensajeError>{error}</MensajeError>;
  if (!datos) return null;

  const { nombre, email, createdAt, updatedAt } = datos.usuario;

  // Convierte una fecha de la API en texto: "26 de noviembre de 2026"
  function formatearFecha(fecha?: string) {
    return fecha ? new Date(fecha).toLocaleDateString("es-ES", { dateStyle: "long" }) : "—";
  }

  return (
    <>
      <Cabecera>
        <Titulo>Mi perfil</Titulo>
        <EnlaceBoton to="/perfil/editar">Editar mis datos</EnlaceBoton>
      </Cabecera>

      <Tarjeta>
        <DatosPrincipales>
          <Avatar nombre={nombre} tamano={80} />
          <div>
            <h2>{nombre}</h2>
            <TextoSuave>{email}</TextoSuave>
          </div>
        </DatosPrincipales>

        <Dato>
          <strong>Rol:</strong>{" "}
          {usuarioSesion?.rol === "admin" ? "Administrador" : "Usuario"}
        </Dato>
        <Dato>
          <strong>Miembro desde:</strong> {formatearFecha(createdAt)}
        </Dato>
        <Dato>
          <strong>Última modificación:</strong> {formatearFecha(updatedAt)}
        </Dato>
      </Tarjeta>
    </>
  );
}

export default Perfil;