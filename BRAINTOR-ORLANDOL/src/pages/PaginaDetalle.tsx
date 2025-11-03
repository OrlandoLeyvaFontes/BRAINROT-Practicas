import React from 'react';
import usarPeticion from '../hooks/usarPeticion';
import servicioApi from '../services/brainrot.servicio';
import type { Brainrot } from '../utils/brainrot';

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

interface PaginaDetalleProps {
  personaje: Brainrot;
  alVolver: () => void;
}

function PaginaDetalle({ personaje, alVolver }: PaginaDetalleProps) {
  const { datos: personajeCompleto, cargando } = usarPeticion(
    () => servicioApi.obtenerPersonajePorId(personaje.id),
    [personaje.id]
  );

  if (cargando) return <Cargando />;

  const per = personajeCompleto || personaje;

  return (
    <div className="container mx-auto px-4 py-8">
      <button 
        onClick={alVolver} 
        className="mb-6 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-semibold"
      >
        ← Volver
      </button>

      <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/3 bg-gradient-to-br from-purple-500 to-pink-500 p-12 flex items-center justify-center">
            {per.imagen ? (
              <img src={per.imagen} alt={per.nombre} className="rounded-lg max-w-full" />
            ) : (
              <div className="text-9xl"></div>
            )}
          </div>

          <div className="md:w-2/3 p-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">{per.nombre}</h1>
            
            <div className="flex gap-3 mb-6">
              <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full font-semibold">
                 Popularidad: {per.popularidad || 0}%
              </span>
              {per.categoria && (
                <span className="px-4 py-2 bg-pink-100 text-pink-800 rounded-full font-semibold">
                  {per.categoria}
                </span>
              )}
            </div>

            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-3">Descripción</h2>
              <p className="text-gray-700 leading-relaxed">{per.descripcion}</p>
            </div>

            {per.origen && (
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-3">Origen</h2>
                <p className="text-gray-700 leading-relaxed">{per.origen}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PaginaDetalle;