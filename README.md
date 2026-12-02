# Elif

Proyecto de frontend de una tienda, hecho con React y TypeScript (A2.3, Desarrollo Web en Entorno Cliente, 2º DAW).

Autor: Anouar Outouli

Con esta aplicación se puede iniciar sesión y gestionar los productos, las categorías y los usuarios de la tienda. Los datos se guardan en el backend que hicimos en clase. El backend no está en este repositorio: aquí solo está el frontend.

Está hecha con React, TypeScript, Vite, React Router y Emotion.

## Cómo instalarlo y arrancarlo

Antes hace falta tener Node.js instalado y el backend en marcha.

```bash
git clone https://github.com/iam-anouar/Elif.git
cd Elif
npm install
```

Después se crea el archivo `.env` copiando el de ejemplo:

```bash
cp .env.example .env
```

En Windows: `copy .env.example .env`

Y se arranca con:

```bash
npm run dev
```

La aplicación se abre en http://localhost:5173

## Archivo .env

Solo tiene una línea, con la dirección del backend:

```env
VITE_API_URL=http://localhost:3000/api
```


## Cómo conectarlo con el backend

El backend tiene que estar arrancado en http://localhost:3000. En su carpeta se hace `npm install` y después `npm run dev`.

En el backend hay que revisar dos cosas para que funcione con esta aplicación:

- En su archivo `.env`, en `CORS_ORIGINS`, tiene que estar `http://localhost:5173`. Si no está, el backend no deja entrar a la aplicación.
- El backend tiene un límite de peticiones. Si es muy bajo, la aplicación deja de funcionar enseguida. Yo lo tengo en 300 peticiones cada 15 minutos.

## Usuarios para probar

- Administrador: `admin@tienda.com` / `Admin1234`
- Usuario normal: `carlos@tienda.com` / `Carlos1234`

El administrador puede crear, editar y borrar. El usuario normal solo puede ver y buscar.

Si no existen, se pueden crear con Postman en `POST http://localhost:3000/api/auth/register`, enviando el nombre, el email y la contraseña. Para que uno sea administrador, hay que cambiar su `rol` a `"admin"` en la base de datos. Después, el administrador ya puede cambiar el rol de los demás desde la aplicación.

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

## Carpetas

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