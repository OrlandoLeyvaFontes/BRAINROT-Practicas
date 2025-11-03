import React from 'react';
import type { Brainrot } from '../utils/brainrot';

type Vista = 'inicio' | 'brainrot' | 'estadisticas';

interface EncabezadoProps {
  navegar: (vista: Vista, brainrot?: Brainrot | null) => void;
  vistaActual: Vista;
}

function Encabezado({ navegar, vistaActual }: EncabezadoProps) {
  const cambiarVista = (vista: Vista) => {
    
    navegar(vista, undefined);
  };

  return (
    <header className="bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex justify-between items-center">
          <h1 
            onClick={() => cambiarVista('inicio')} 
            className="text-3xl font-bold cursor-pointer hover:scale-105 transition-transform"
          >
             BrainrotPedia
          </h1>
          <nav className="flex gap-4">
            <button 
              onClick={() => cambiarVista('inicio')}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                vistaActual === 'inicio' 
                  ? 'bg-white text-purple-600' 
                  : 'bg-purple-500 hover:bg-purple-400'
              }`}
            >
              Inicio
            </button>
            <button 
              onClick={() => cambiarVista('estadisticas')}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                vistaActual === 'estadisticas' 
                  ? 'bg-white text-purple-600' 
                  : 'bg-purple-500 hover:bg-purple-400'
              }`}
            >
              Estadísticas
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Encabezado;