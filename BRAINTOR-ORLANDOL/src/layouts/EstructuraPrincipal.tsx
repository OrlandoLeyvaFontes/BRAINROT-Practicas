import React from 'react';
import Encabezado from '../components/Encabezado';

interface Brainrot {
  id: number;
  name: string;
  description: string;
  popularity?: number;
  image?: string;
  emoji?: string;
  category?: string;
  origin?: string;
  facts?: string[];
}

type Vista = 'inicio' | 'brainrot' | 'estadisticas';

function PiePagina() {
  return (
    <footer className="bg-gray-900 text-white py-6 mt-12">
      <div className="container mx-auto px-4 text-center">
        <p>© 2025 BrainrotPedia - El universo del brainrot</p>
      </div>
    </footer>
  );
}

interface EstructuraPrincipalProps {
  hijos: React.ReactNode;
  navegar: (vista: Vista, brainrot?: Brainrot | null) => void;
  vistaActual: Vista;
}

function EstructuraPrincipal({ hijos, navegar, vistaActual }: EstructuraPrincipalProps) {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Encabezado navegar={navegar} vistaActual={vistaActual} />
      <main className="flex-grow">{hijos}</main>
      <PiePagina />
    </div>
  );
}

export default EstructuraPrincipal;