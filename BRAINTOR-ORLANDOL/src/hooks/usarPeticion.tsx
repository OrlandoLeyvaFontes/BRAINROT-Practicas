import { useState, useEffect } from 'react';

function usarPeticion(funcionPeticion: () => Promise<any>, dependencias: any[] = []) {
  const [datos, setDatos] = useState<any>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let montado = true;
    
    async function cargarDatos() {
      try {
        setCargando(true);
        const resultado = await funcionPeticion();
        if (montado) {
          setDatos(resultado);
          setError(null);
        }
      } catch (err: any) {
        if (montado) {
          setError(err.message);
        }
      } finally {
        if (montado) {
          setCargando(false);
        }
      }
    }
    
    cargarDatos();
    
    return () => {
      montado = false;
    };
  }, dependencias);

  return { datos, cargando, error };
}

export default usarPeticion;