import { useState } from 'react';
import Encabezado from './components/Encabezado';
import PaginaInicio from './pages/PaginaInicio';
import PaginaDetalle from './pages/PaginaDetalle';
import PaginaEstadisticas from './pages/PaginaEstadisticas';
import type { Brainrot } from './utils/brainrot';
import './App.css';

type Vista = 'inicio' | 'brainrot' | 'estadisticas';

function App() {
  const [vistaActual, setVistaActual] = useState<Vista>('inicio');
  const [personajeSeleccionado, setPersonajeSeleccionado] = useState<Brainrot | null>(null);

  const navegar = (vista: Vista, personaje?: Brainrot | null) => {
    setVistaActual(vista);
    if (personaje !== undefined) {
      setPersonajeSeleccionado(personaje);
    }
    window.scrollTo(0, 0);
  };

  const volverAlInicio = () => {
    setVistaActual('inicio');
    setPersonajeSeleccionado(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      <Encabezado navegar={navegar} vistaActual={vistaActual} />
      
      <main>
        {vistaActual === 'inicio' && (
          <PaginaInicio navegar={navegar} />
        )}
        
        {vistaActual === 'estadisticas' && (
          <PaginaEstadisticas />
        )}
        
        {vistaActual === 'brainrot' && personajeSeleccionado && (
          <PaginaDetalle 
            personaje={personajeSeleccionado} 
            alVolver={volverAlInicio}
          />
        )}
      </main>
    </div>
  );
}

export default App;