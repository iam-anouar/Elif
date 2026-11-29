import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Acciones, Boton, Campo, Input, MensajeError, Tarjeta } from "./ui";
import type { DatosProducto } from "../types";

interface ProductoFormProps {
  inicial: DatosProducto; // vacío al crear, con los datos actuales al editar
  textoBoton: string;
  enviando: boolean;
  errorServidor: string;
  onGuardar: (datos: DatosProducto) => void;
}

// El MISMO formulario sirve para crear y para editar
function ProductoForm({ inicial, textoBoton, enviando, errorServidor, onGuardar }: ProductoFormProps) {
  const navigate = useNavigate();
  const [nombre, setNombre] = useState(inicial.nombre);
  // Los números se guardan como texto mientras se escriben
  const [precio, setPrecio] = useState(String(inicial.precio));
  const [stock, setStock] = useState(String(inicial.stock));
  const [descripcion, setDescripcion] = useState(inicial.descripcion);
  const [activo, setActivo] = useState(inicial.activo);
  const [errorValidacion, setErrorValidacion] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Las mismas reglas que tiene la API
    if (nombre.trim().length < 2 || nombre.trim().length > 120) {
      setErrorValidacion("El nombre debe tener entre 2 y 120 caracteres");
      return;
    }
    if (precio === "" || Number(precio) < 0) {
      setErrorValidacion("El precio es obligatorio y no puede ser negativo");
      return;
    }
    if (stock === "" || Number(stock) < 0 || !Number.isInteger(Number(stock))) {
      setErrorValidacion("El stock debe ser un número entero de 0 o más");
      return;
    }
    if (descripcion.length > 1000) {
      setErrorValidacion("La descripción no puede superar 1000 caracteres");
      return;
    }

    setErrorValidacion("");
    onGuardar({
      nombre: nombre.trim(),
      precio: Number(precio),
      stock: Number(stock),
      descripcion: descripcion.trim(),
      activo,
    });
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
          Precio (€)
          <Input type="number" step="0.01" value={precio} onChange={(e) => setPrecio(e.target.value)} />
        </Campo>

        <Campo>
          Stock
          <Input type="number" step="1" value={stock} onChange={(e) => setStock(e.target.value)} />
        </Campo>

        <Campo>
          Descripción
          <Input value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />
        </Campo>

        <Campo as="div">
          <label>
            <input type="checkbox" checked={activo} onChange={(e) => setActivo(e.target.checked)} />{" "}
            Activo
          </label>
        </Campo>

        {error && <MensajeError>{error}</MensajeError>}

        <Acciones>
          <Boton type="submit" disabled={enviando}>
            {enviando ? "Guardando..." : textoBoton}
          </Boton>
          <Boton type="button" variante="secundario" onClick={() => navigate("/productos")}>
            Cancelar
          </Boton>
        </Acciones>
      </form>
    </Tarjeta>
  );
}

export default ProductoForm;