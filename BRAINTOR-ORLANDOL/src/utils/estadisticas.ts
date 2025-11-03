export const utilidadesEstadisticas = {
  ordenarPorPopularidad(items: any[]): any[] {
    return [...items].sort((a, b) => (b.popularidad || 0) - (a.popularidad || 0));
  },
  
  calcularPromedio(items: any[], campo: string): number {
    if (!items || items.length === 0) return 0;
    const suma = items.reduce((total, item) => total + (item[campo] || 0), 0);
    return Math.round(suma / items.length);
  }
};