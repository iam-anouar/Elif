import { useNavigate, useParams } from "react-router-dom";
import { useGet } from "../hooks/useGet";
import { useMutation } from "../hooks/useMutation";
import ProductoForm from "../components/ProductoForm";
import { MensajeError, Titulo } from "../components/ui";
import type { DatosProducto, Producto } from "../types";

const VACIO: DatosProducto = { nombre: "", precio: 0, stock: 0, descripcion: "", activo: true };

// Una sola página para /productos/nuevo y /productos/:id/editar
function ProductoEditar() {
  const { id } = useParams(); // undefined en "nuevo"
  const esNuevo = id === undefined;
  const navigate = useNavigate();

  // Al editar, cargamos el producto. Si cambia el id en la URL, se vuelve a cargar.
  const { datos, cargando, error } = useGet<Producto>(esNuevo ? null : `/productos/${id}`);
  const { enviar, enviando, error: errorGuardar } = useMutation();

  async function guardar(valores: DatosProducto) {
    const ok = esNuevo
      ? await enviar("/productos", "POST", valores)
      : await enviar(`/productos/${id}`, "PUT", valores);

    // Solo se sale si el servidor respondió bien
    if (ok) navigate("/productos");
  }

  if (cargando) return <p>Cargando producto...</p>;
  if (error) return <MensajeError>{error}</MensajeError>;

  const inicial = datos
    ? {
        nombre: datos.nombre,
        precio: datos.precio,
        stock: datos.stock,
        descripcion: datos.descripcion,
        activo: datos.activo,
      }
    : VACIO;

  return (
    <>
      <Titulo>{esNuevo ? "Nuevo producto" : "Editar producto"}</Titulo>
      <ProductoForm
        key={id ?? "nuevo"} // si cambia el id, el formulario empieza de nuevo
        inicial={inicial}
        textoBoton={esNuevo ? "Crear producto" : "Guardar cambios"}
        enviando={enviando}
        errorServidor={errorGuardar}
        onGuardar={guardar}
      />
    </>
  );
}

export default ProductoEditar;