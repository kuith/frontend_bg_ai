// src/services/httpClient.js

const API_URL = import.meta.env.VITE_API_URL;

/**
 * Hace una petición HTTP al backend con timeout
 * @param {string} endpoint - Ruta relativa de la API (ej: "/search?nombre=Catan")
 * @param {object} options - Opciones de fetch (método, headers, body...)
 * @param {number} timeout - Tiempo máximo en ms (default: 10000 = 10s)
 * @returns {Promise<any>} - JSON de la respuesta o { error: string }
 */
export async function apiFetch(endpoint, options = {}, timeout = 10000) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);

  try {
    const res = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      signal: controller.signal,
    });

    clearTimeout(id);

    if (!res.ok) {
      return { error: `Error HTTP ${res.status}` };
    }

    return await res.json();
  } catch (error) {
    console.error("❌ Error en apiFetch:", error.message);
    return { error: error.name === "AbortError" ? "Tiempo de espera agotado" : "Error de conexión con el servidor" };
  }
}
