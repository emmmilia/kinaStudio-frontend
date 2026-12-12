import { borrar, getJson, postFormulario } from './cliente';
import { aLista } from './listas';
import { aMinutos } from './turnos';

const RUTA = '/agenda/bloqueos';

/** El back manda la hora como 'HH:mm:ss'; en el front se usa 'HH:mm'. */
function recortarHora(hora) {
  return hora ? String(hora).slice(0, 5) : '';
}

/**
 * Convierte un BloqueoHorarioDto del back en el bloqueo que usa el front.
 * Tiene 'hora' y 'duracionMin' igual que un turno, así se puede comparar con ellos para ver si se pisan.
 */
export function normalizarBloqueo(b) {
  const hora = recortarHora(b.horaInicio);
  const horaFin = recortarHora(b.horaFin);
  return {
    id: b.id,
    fecha: b.fecha,
    hora,
    horaFin,
    duracionMin: hora && horaFin ? Math.max(aMinutos(horaFin) - aMinutos(hora), 0) : 0,
    esteticistaId: b.idEsteticista,
    esteticistaNombre: b.nombreEsteticista ?? '',
    motivo: b.motivo ?? '',
  };
}

/**
 * Devuelve los horarios bloqueados entre dos fechas ('YYYY-MM-DD', ambas incluidas).
 * Una esteticista solo recibe los suyos (así lo define el back).
 *
 * @returns {Promise<Array<ReturnType<typeof normalizarBloqueo>>>}
 */
export async function listarBloqueos(desde, hasta) {
  const parametros = new URLSearchParams({ desde, hasta });
  const respuesta = await getJson(`${RUTA}?${parametros}`);
  return aLista(respuesta, 'listarBloqueos').map(normalizarBloqueo);
}

/**
 * Bloquea una franja horaria de un día. Una esteticista solo puede bloquear su propia agenda
 * (no hace falta mandar idEsteticista); la administradora tiene que indicar de quién es.
 * Si ya hay turnos en ese horario, el back lo rechaza.
 *
 * @param {{ fecha: string, horaInicio: string, horaFin: string, idEsteticista?: number, motivo?: string }} datos
 */
export function crearBloqueo({ fecha, horaInicio, horaFin, idEsteticista, motivo }) {
  const datos = { fecha, horaInicio, horaFin };
  if (idEsteticista != null) datos.idEsteticista = String(idEsteticista);
  if (motivo) datos.motivo = motivo;
  return postFormulario(`${RUTA}/crear`, datos);
}

/** Quita un bloqueo: ese horario vuelve a poder agendarse. */
export function eliminarBloqueo(id) {
  return borrar(`${RUTA}/${id}`);
}