import { getJson } from './cliente';

/**
 * Esteticistas que figuran como habilitadas en algún servicio, sin repetir y ordenadas por nombre.
 * Son las columnas de la agenda del administrador. (El back no tiene un endpoint solo de
 * esteticistas: /studio/vistaConectada trae a todos los usuarios, incluida la administradora.)
 *
 * @param {Array<{ esteticistasHabilitadas: Array<{ id: number, nombreCompleto: string }> }>} servicios
 * @returns {Array<{ id: number, nombreCompleto: string }>}
 */
export function esteticistasDeServicios(servicios) {
  const porId = new Map();
  servicios.forEach((s) =>
    s.esteticistasHabilitadas.forEach((e) => porId.set(e.id, { id: e.id, nombreCompleto: e.nombreCompleto })),
  );
  return [...porId.values()].sort((a, b) => a.nombreCompleto.localeCompare(b.nombreCompleto));
}

/**
 * Datos de la persona con sesión iniciada, para armar su propia columna cuando no es administradora
 * (el back solo le deja ver su agenda y /studio/** es solo del administrador).
 *
 * @returns {Promise<{ id: number, nombreCompleto: string } | null>}
 */
export async function obtenerMiEsteticista() {
  const perfil = await getJson('/acceso/perfil');
  return perfil ? { id: perfil.id, nombreCompleto: perfil.nombreCompleto } : null;
}