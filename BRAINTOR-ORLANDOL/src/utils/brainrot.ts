export interface Brainrot {
  id: number;
  nombre: string;
  descripcion: string;
  origen: string;
  popularidad?: number;
  imagen?: string;
  categoria?: string;
}

export function formatearNumero(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}

export function filtrarPorBusqueda(items: any[], terminoBusqueda: string, claves: string[]): any[] {
  if (!terminoBusqueda) return items;
  const termino = terminoBusqueda.toLowerCase();
  return items.filter(item =>
    claves.some(clave => item[clave]?.toLowerCase().includes(termino))
  );
}