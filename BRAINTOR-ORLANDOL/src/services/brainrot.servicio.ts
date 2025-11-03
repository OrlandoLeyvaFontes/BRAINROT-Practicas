import type { Brainrot, Stats } from "../utils/tipos";

const API_BASE = "https://tralalero-api.vercel.app";

const servicioApi = {
  urlBase: API_BASE,

  async obtenerPersonajes(): Promise<Brainrot[]> {
    try {
      const res = await fetch(`${this.urlBase}/api/personajes`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      
      const body = await res.json();
      console.log("Respuesta completa de personajes:", body);
      
      // Maneja diferentes estructuras de respuesta
      let data = [];
      if (Array.isArray(body)) {
        data = body;
      } else if (body.data && Array.isArray(body.data)) {
        data = body.data;
      } else if (body.personajes && Array.isArray(body.personajes)) {
        data = body.personajes;
      }

      return data.map((p: any) => ({
        id: p.id,
        nombre: p.nombre,
        descripcion: p.descripcion || p.description || "Sin descripción",
        origen: p.origen || p.origin || "",
        popularidad: p.popularidad || p.popularity || 0,
        imagen: p.imagen || p.image || p.img || p.foto || "",
        categoria: p.categoria || p.category || "General",
      }));
    } catch (err) {
      console.error("Error obtenerPersonajes:", err);
      return [];
    }
  },

  async obtenerPersonajePorId(id: number | string): Promise<Brainrot | null> {
    try {
      const res = await fetch(`${this.urlBase}/api/personajes/${id}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      
      const body = await res.json();
      console.log("Respuesta completa del personaje:", body);
      
      // Maneja diferentes estructuras
      const p = body.data || body.personaje || body;

      return {
        id: p.id,
        nombre: p.nombre,
        descripcion: p.descripcion || p.description || "Sin descripción",
        origen: p.origen || p.origin || "",
        popularidad: p.popularidad || p.popularity || 0,
        imagen: p.imagen || p.image || p.img || p.foto || "",
        categoria: p.categoria || p.category || "General",
      };
    } catch (err) {
      console.error("Error obtenerPersonajePorId:", err);
      return null;
    }
  },

  async buscarPersonajes(nombre: string): Promise<Brainrot[]> {
    try {
      const res = await fetch(
        `${this.urlBase}/api/personajes/search/${encodeURIComponent(nombre)}`
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const body = await res.json();
      console.log("Respuesta de búsqueda:", body);
      
      let data = [];
      if (Array.isArray(body)) {
        data = body;
      } else if (body.data && Array.isArray(body.data)) {
        data = body.data;
      } else if (body.personajes && Array.isArray(body.personajes)) {
        data = body.personajes;
      }

      return data.map((p: any) => ({
        id: p.id,
        nombre: p.nombre,
        descripcion: p.descripcion || p.description || "Sin descripción",
        origen: p.origen || p.origin || "",
        popularidad: p.popularidad || p.popularity || 0,
        imagen: p.imagen || p.image || p.img || p.foto || "",
        categoria: p.categoria || p.category || "General",
      }));
    } catch (err) {
      console.error("Error buscarPersonajes:", err);
      return [];
    }
  },

  async obtenerStats(): Promise<Stats | null> {
    try {
      const res = await fetch(`${this.urlBase}/api/stats`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      
      const body = await res.json();
      return body.data || body || null;
    } catch (err) {
      console.error("Error obtenerStats:", err);
      return null;
    }
  },
};

export default servicioApi;