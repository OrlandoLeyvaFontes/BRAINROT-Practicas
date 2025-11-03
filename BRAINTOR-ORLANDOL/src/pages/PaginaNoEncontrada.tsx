import React from 'react';

interface PaginaNoEncontradaProps {
  alVolver: () => void;
}

function PaginaNoEncontrada({ alVolver }: PaginaNoEncontradaProps) {
  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <div className="max-w-md mx-auto">
        <h1 className="text-9xl font-bold text-purple-600 mb-4">404</h1>
        <p className="text-2xl text-gray-700 mb-8">Página no encontrada</p>
        <p className="text-gray-600 mb-8">
          Lo sentimos, la página que buscas no existe o ha sido movida.
        </p>
        <button 
          onClick={alVolver} 
          className="bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 transition-colors font-semibold"
        >
          Volver al inicio
        </button>
      </div>
    </div>
  );
}

export default PaginaNoEncontrada;