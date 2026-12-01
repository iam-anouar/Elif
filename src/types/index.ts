export type Rol = "admin" | "usuario";

export interface Usuario {
  id: string;
  nombre: string;
  email: string;
  createdAt?: string;
    updatedAt?: string;
  rol?: Rol;
}

export interface Categoria {
  _id: string;
  nombre: string;
  descripcion: string;
  activa: boolean;
}

// Los datos que se envían al crear o editar (todo menos el _id)
export type DatosCategoria = Omit<Categoria, "_id">;

export interface Producto {
  _id: string;
  nombre: string;
  precio: number;
  stock: number;
  descripcion: string;
  activo: boolean;
}

// Los datos que se envían al crear o editar (todo menos el _id)
export type DatosProducto = Omit<Producto, "_id">;

export interface RespuestaProductos {
  meta: { total: number; page: number; limit: number };
  data: Producto[];
}


// Un usuario tal como lo devuelve GET /api/usuarios (la API no incluye el rol)
export interface UsuarioListado {
  _id: string;
  nombre: string;
  email: string;
  activo: boolean;
  createdAt: string;
}

// Lo que se envía al crear o editar un usuario.
// password y activo son opcionales: al editar, la contraseña solo se envía si se cambia.
// Lo que se envía al crear o editar un usuario.
// Al editar, la contraseña solo se envía si se cambia.
export interface DatosUsuario {
  nombre: string;
  email: string;
  password?: string;
  activo?: boolean;
  rol?: Rol;
}

export interface RespuestaUsuarios {
  meta: { total: number; page: number; limit: number };
  data: UsuarioListado[];
}









export interface RespuestaLogin {
  token: string;
  usuario: Usuario;
}