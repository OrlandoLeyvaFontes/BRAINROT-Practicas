import { useState } from 'react';
import usarPeticion from '../hooks/usarPeticion';
import servicioApi from '../services/brainrot.servicio';
import { filtrarPorBusqueda, type Brainrot } from "../utils/brainrot";

type Vista = 'inicio' | 'brainrot' | 'estadisticas';

interface PaginaInicioProps {
  navegar: (vista: Vista, brainrot?: Brainrot | null) => void;
}

function BarraBusqueda({ valor, alCambiar }: { valor: string; alCambiar: (valor: string) => void }) {
  return (
    <div className="mb-8">
      <input
        type="text"
        placeholder="Buscar personajes..."
        value={valor}
        onChange={(e) => alCambiar(e.target.value)}
        className="w-full px-6 py-3 rounded-lg border-2 border-purple-300 focus:border-purple-600 focus:outline-none text-lg shadow-soft"
      />
    </div>
  );
}

function TarjetaPersonaje({ personaje, alClick }: { personaje: Brainrot; alClick: () => void }) {
  return (
    <div 
      onClick={alClick} 
      className="bg-white rounded-xl shadow-soft p-6 cursor-pointer card-hover fade-in"
    >
      <div className="mb-3 h-32 flex items-center justify-center">
        {personaje.imagen ? (
          <img 
            src={personaje.imagen} 
            alt={personaje.nombre} 
            className="h-full w-full object-cover rounded-lg shadow-neon"
          />
        ) : (
          <div className="text-4xl float-animation">🎭</div>
        )}
      </div>
      <h3 className="text-xl font-bold text-gradient mb-2">{personaje.nombre}</h3>
      <p className="text-gray-600 mb-4 line-clamp-2">{personaje.descripcion}</p>
      <div className="flex justify-between items-center">
        <span className="text-sm font-semibold text-purple-600">
          Popularidad: {personaje.popularidad || 0}%
        </span>
        <button className="btn-primary">
          Ver más →
        </button>
      </div>
    </div>
  );
}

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

function PaginaInicio({ navegar }: PaginaInicioProps) {
  const [terminoBusqueda, setTerminoBusqueda] = useState('');
  const { datos: personajes, cargando, error } = usarPeticion(
    () => servicioApi.obtenerPersonajes(),
    []
  );

  if (cargando) return <Cargando />;
  if (error) return (
    <div className="text-center text-red-600 py-12">
      <p className="text-xl">Error: {error}</p>
    </div>
  );

  const personajesFiltrados = filtrarPorBusqueda(
    personajes || [],
    terminoBusqueda,
    ['nombre', 'descripcion']
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gradient mb-2 text-shadow">Personajes de Brainrot</h2>
        <p className="text-lg text-gray-600">Explora el universo del brainrot</p>
      </div>

      <BarraBusqueda valor={terminoBusqueda} alCambiar={setTerminoBusqueda} />

      {personajesFiltrados.length === 0 ? (
        <p className="text-center text-gray-600 py-12 text-xl">
          No se encontraron brainrots
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {personajesFiltrados.map((personaje) => (
            <TarjetaPersonaje
              key={personaje.id}
              personaje={personaje}
              alClick={() => navegar('brainrot', personaje)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default PaginaInicio;