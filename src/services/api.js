// src/services/api.js
import { apiFetch } from "./httpClient";

/**
 * Buscar juegos por nombre
 * @param {string} nombre
 */
export function buscarJuegos(nombre) {
  return apiFetch(`/search?nombre=${encodeURIComponent(nombre)}`);
}

/**
 * Obtener detalles de un juego por ID
 * @param {string|number} id
 */
export function obtenerJuego(id) {
  return apiFetch(`/${id}`);
}

/**
 * Obtener explicación generada por la IA para un juego
 * @param {string|number} id
 */
export function obtenerExplicacion(id) {
  return apiFetch(`/${id}/explicacion`);
}
