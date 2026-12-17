// src/components/Productos/types.ts
export interface ProductoDTO {
  idProducto: number;
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  // imagenUrl?: string; // descomenta si luego querés usar imágenes
}