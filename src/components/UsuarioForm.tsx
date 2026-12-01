import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Acciones, Boton, Campo, Input, MensajeError, Tarjeta } from "./ui";
import type { DatosUsuario, Rol } from "../types";

interface UsuarioFormProps {
  esNuevo: boolean;
  esMiCuenta: boolean; // en tu propia cuenta no se cambian ni el rol ni el estado
  volverA: string; // a dónde lleva el botón Cancelar
  inicial: { nombre: string; email: string; activo: boolean; rol: Rol };
  enviando: boolean;
  errorServidor: string;
  onGuardar: (datos: DatosUsuario) => void;
}

// El MISMO formulario sirve para crear y para editar
function UsuarioForm({ esNuevo, esMiCuenta, volverA, inicial, enviando, errorServidor, onGuardar }: UsuarioFormProps) {
  const navigate = useNavigate();
  const [nombre, setNombre] = useState(inicial.nombre);
  const [email, setEmail] = useState(inicial.email);
  const [password, setPassword] = useState("");
  const [rol, setRol] = useState<Rol>(inicial.rol);
  const [activo, setActivo] = useState(inicial.activo);
  const [errorValidacion, setErrorValidacion] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Las mismas reglas que tiene la API
    if (nombre.trim().length < 2 || nombre.trim().length > 80) {
      setErrorValidacion("El nombre debe tener entre 2 y 80 caracteres");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorValidacion("El email no tiene un formato válido");
      return;
    }
    // Al crear, la contraseña es obligatoria. Al editar, solo si se escribe una nueva.
    if ((esNuevo || password) && password.length < 8) {
      setErrorValidacion("La contraseña debe tener al menos 8 caracteres");
      return;
    }

    setErrorValidacion("");

    const datos: DatosUsuario = { nombre: nombre.trim(), email: email.trim() };
    if (password) datos.password = password;
    // Al crear, la API solo acepta nombre, email y contraseña.
    // En tu propia cuenta tampoco se envían el rol ni el estado.
    if (!esNuevo && !esMiCuenta) {
      datos.activo = activo;
      datos.rol = rol;
    }

    onGuardar(datos);
  }

  const error = errorValidacion || errorServidor;

  return (
    <Tarjeta>
      <form onSubmit={handleSubmit}>
        <Campo>
          Nombre
          <Input value={nombre} onChange={(e) => setNombre(e.target.value)} />
        </Campo>

        <Campo>
          Email
          <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </Campo>

        <Campo>
          {esNuevo ? "Contraseña" : "Nueva contraseña (opcional)"}
          <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </Campo>

        {!esNuevo && !esMiCuenta && (
          <Campo>
            Rol
            <Input as="select" value={rol} onChange={(e) => setRol(e.target.value as Rol)}>
              <option value="usuario">Usuario</option>
              <option value="admin">Administrador</option>
            </Input>
          </Campo>
        )}

        {!esNuevo && !esMiCuenta && (
          <Campo as="div">
            <label>
              <input type="checkbox" checked={activo} onChange={(e) => setActivo(e.target.checked)} />{" "}
              Activo
            </label>
          </Campo>
        )}

        {error && <MensajeError>{error}</MensajeError>}

        <Acciones>
          <Boton type="submit" disabled={enviando}>
            {enviando ? "Guardando..." : esNuevo ? "Crear usuario" : "Guardar cambios"}
          </Boton>
          <Boton type="button" variante="secundario" onClick={() => navigate(volverA)}>
            Cancelar
          </Boton>
        </Acciones>
      </form>
    </Tarjeta>
  );
}

export default UsuarioForm;