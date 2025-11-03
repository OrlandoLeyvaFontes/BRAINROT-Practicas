import React from 'react';
import usarPeticion from '../hooks/usarPeticion';
import servicioApi from '../services/brainrot.servicio';
import { utilidadesEstadisticas } from '../utils/estadisticas';

function Cargando() {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Cargando...</p>
      </div>
    </div>
  );
}

function PaginaEstadisticas() {
  const { datos: personajes, cargando } = usarPeticion(() => servicioApi.obtenerPersonajes(), []);

  if (cargando) return <Cargando />;

  const ordenadosPorPopularidad = utilidadesEstadisticas.ordenarPorPopularidad(personajes || []);
  const topPersonajes = ordenadosPorPopularidad.slice(0, 5);
  const totalPersonajes = personajes?.length || 0;
  const popularidadPromedio = personajes?.length
    ? Math.round(personajes.reduce((suma: number, p: any) => suma + (p.popularidad || 0), 0) / personajes.length)
    : 0;

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-4xl font-bold text-center text-gray-800 mb-8">
         Estadísticas de Brainrot
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl p-6 text-center shadow-lg">
          <div className="text-5xl font-bold mb-2">{totalPersonajes}</div>
          <div className="text-lg">Total de Personajes</div>
        </div>

        <div className="bg-gradient-to-br from-pink-500 to-pink-600 text-white rounded-xl p-6 text-center shadow-lg">
          <div className="text-5xl font-bold mb-2">{popularidadPromedio}%</div>
          <div className="text-lg">Popularidad Promedio</div>
        </div>

        <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 text-white rounded-xl p-6 text-center shadow-lg">
          <div className="text-5xl font-bold mb-2">#1</div>
          <div className="text-lg">Ranking Global</div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">
           Top 5 Personajes Más Populares
        </h3>
        <div className="space-y-4">
          {topPersonajes.map((personaje: any, indice: number) => (
            <div 
              key={personaje.id} 
              className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="text-3xl font-bold text-purple-600 w-12">
                #{indice + 1}
              </div>
              <div className="h-16 w-16 flex items-center justify-center flex-shrink-0">
                {personaje.imagen ? (
                  <img 
                    src={personaje.imagen} 
                    alt={personaje.nombre} 
                    className="h-full w-full object-cover rounded-lg"
                  />
                ) : (
                  <div className="text-4xl"></div>
                )}
              </div>
              <div className="flex-1">
                <h4 className="text-lg font-bold text-gray-800">{personaje.nombre}</h4>
                <p className="text-sm text-gray-600">{personaje.categoria || 'Viral'}</p>
              </div>
              <div className="text-2xl font-bold text-purple-600">
                {personaje.popularidad || 0}%
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PaginaEstadisticas;