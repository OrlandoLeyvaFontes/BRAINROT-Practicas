export interface Brainrot {
  id: number;
  nombre: string;
  descripcion: string;
  origen: string;
  popularidad?: number;
  imagen?: string;
  categoria?: string;
}

export interface Stats {
  totalPersonajes: number;
  personajesActivos: number;
  promedioPopularidad: number;
  categorias?: number;
}