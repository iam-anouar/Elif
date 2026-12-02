# Elif

Panel de gestión de una tienda, hecho con React y TypeScript (A2.3, Desarrollo Web en Entorno Cliente, 2º DAW).

Autor: Anouar Outouli

Con esta aplicación se puede iniciar sesión y gestionar los productos, las categorías y los usuarios de la tienda. La aplicación es el frontend. Los datos se guardan en el backend, que va incluido en la carpeta `backend` de la entrega.

Está hecha con React, TypeScript, Vite, React Router y Emotion. El backend está hecho con Node.js, Express y MongoDB.

## Estructura de la entrega

```
Elif-Tienda/
  frontend/    la aplicación (React)
  backend/     el servidor y la base de datos (Node.js, Express, MongoDB)
```

Antes de empezar hace falta tener Node.js instalado y una base de datos en MongoDB Atlas.

## 1. Arrancar el backend

Entra en la carpeta `backend` y instala las dependencias:

```bash
cd backend
npm install
```

Crea el archivo `.env` copiando el de ejemplo:

```bash
cp .env.example .env
```

En Windows: `copy .env.example .env`

Abre `.env` y rellena estas variables:

- `PORT`: el puerto del servidor. Con `3000` funciona.
- `MONGO_URI`: la dirección de tu base de datos en MongoDB Atlas. Es privada, así que cada uno pone la suya.
- `NODE_ENV`: el modo de funcionamiento. Con `development` basta.
- `JWT_SECRET`: una clave secreta que tú eliges. Sirve para firmar la sesión.
- `CORS_ORIGINS`: las direcciones que pueden entrar al backend. Tiene que incluir `http://localhost:5173`, que es donde se abre la aplicación.
- `JWT_EXPIRES_IN`: cuánto dura la sesión. Con `1h` basta.

Después arranca el servidor:

```bash
npm run dev
```

El backend se queda funcionando en http://localhost:3000. No cierres esa ventana mientras uses la aplicación.

El backend tiene un límite de peticiones: 300 cada 15 minutos. Si se supera, la aplicación deja de responder durante un rato.

### Datos de prueba (opcional)

Hay un script que borra los productos y las categorías, y crea 10 de cada uno y 3 usuarios de prueba:

```bash
node scripts/seedTienda.js
```

Los usuarios creados tienen como email `nombre.apellido@tienda.com` y como contraseña `Usuario1234`. Son usuarios normales. Este script no crea ningún administrador. Para tener uno, sigue el apartado de usuarios de prueba de abajo.

## 2. Arrancar el frontend

En otra terminal, entra en la carpeta `frontend`, instala las dependencias y crea el archivo `.env`:

```bash
cd frontend
npm install
cp .env.example .env
```

En Windows: `copy .env.example .env`

Y arranca la aplicación:

```bash
npm run dev
```

La aplicación se abre en http://localhost:5173

## Archivo .env del frontend

Solo tiene una variable, con la dirección del backend:

```env
VITE_API_URL=http://localhost:3000/api
```

Si cambias el puerto del backend, hay que cambiarlo también aquí. El archivo `.env` no se sube a GitHub.

## Usuarios de prueba

Para probar los dos niveles de acceso hay que crear dos usuarios desde la aplicación o desde Postman.

Para crearlos con Postman, envía una petición `POST` a `http://localhost:3000/api/auth/register` con el cuerpo en formato JSON:

```json
{
  "nombre": "Administrador",
  "email": "admin@tienda.com",
  "password": "Admin1234"
}
```

Repite la petición con `carlos@tienda.com` y la contraseña `Carlos1234` para el usuario normal.

Para que `admin@tienda.com` sea administrador, cambia su campo `rol` a `"admin"` en la base de datos de MongoDB Atlas. Después, el administrador puede cambiar el rol de los demás desde la aplicación.

- Administrador: `admin@tienda.com` / `Admin1234`
- Usuario normal: `carlos@tienda.com` / `Carlos1234`

El administrador puede crear, editar y borrar. El usuario normal solo puede ver y buscar.

## Qué se puede hacer

- Iniciar sesión. Si el email o la contraseña están mal, o el servidor no responde, sale un mensaje.
- Al recargar la página no se pierde la sesión. También se puede cerrar sesión.
- Sin iniciar sesión no se puede entrar en el resto de páginas.
- Arriba hay una barra con el nombre de la aplicación, el usuario y el botón de cerrar sesión.
- A la izquierda hay un menú que marca la página en la que estás.
- En el inicio se ve un resumen: cuántos productos y categorías hay, y qué productos tienen poco stock.
- En el perfil se ven los datos del usuario, y cada uno puede cambiar su nombre, su email y su contraseña.
- Productos: ver la lista, buscar, crear, editar y borrar. La búsqueda se hace sola mientras escribes, cuando dejas de escribir un momento.
- Categorías: ver la lista, buscar, crear, editar y borrar.
- Usuarios (solo el administrador): ver la lista, buscar, filtrar por rol y por estado, crear, editar y borrar.
- En las listas se ve cuántos elementos se muestran del total, y sale un aviso si no hay datos o si la búsqueda no encuentra nada.
- Antes de borrar, la aplicación pregunta si estás seguro.
- Los formularios avisan si falta algún dato o está mal. Para crear y para editar se usa el mismo formulario.
- Si la dirección no existe, sale una página de error 404.

## Carpetas del frontend

```
src/
  pages/        las páginas
  components/   partes que se repiten (barra, menú, formularios...)
  context/      la sesión del usuario
  hooks/        funciones para pedir y guardar datos
  services/     la conexión con el backend
  styles/       los colores y estilos
  types/        los tipos de datos
```

## Licencia

Este proyecto tiene licencia MIT. Ver el archivo `LICENSE`.