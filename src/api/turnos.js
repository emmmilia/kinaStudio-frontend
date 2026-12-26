import { getJson, postFormulario, putFormulario } from './cliente';
import { aLista } from './listas';

const RUTA = '/agenda/turnos';

// Estados del back: SIN_CONFIRMAR, CONFIRMADO, REALIZADO, NO_ASISTIO y CANCELADO.
// Solo un turno cancelado deja libre a la esteticista (igual que la regla de solapamiento del back).
export const ESTADOS_QUE_LIBERAN = ['CANCELADO'];
// El back solo deja modificar o cancelar turnos en estos estados
export const ESTADOS_EDITABLES = ['SIN_CONFIRMAR', 'CONFIRMADO'];

// Por ahora un turno tiene que terminar a las 23:00 como máximo (igual que el back; horario a definir con Camila)
export const HORA_LIMITE = '23:00';

/** Pasa 'HH:mm' a minutos desde las 00:00. */
export function aMinutos(hora) {
  const [h, m] = hora.split(':').map(Number);
  return h * 60 + m;
}

export const HORA_LIMITE_MINUTOS = aMinutos(HORA_LIMITE);

/** El back manda la hora como 'HH:mm:ss'; en el front se usa 'HH:mm'. */
function recortarHora(hora) {
  return hora ? String(hora).slice(0, 5) : '';
}

/** Convierte un TurnoDto del back en el turno que usa el front. */
export function normalizarTurno(t) {
  const hora = recortarHora(t.hora);
  const horaFin = recortarHora(t.horaFin);
  const duracionMin = hora && horaFin ? Math.max(aMinutos(horaFin) - aMinutos(hora), 0) : 0;

  return {
    id: t.id,
    fecha: t.fecha,
    hora,
    horaFin,
    duracionMin,
    estado: t.estado,
    destinoSenia: t.destinoSenia ?? null,
    fechaVencimientoSenia: t.fechaVencimientoSenia ?? null,
    esteticistaId: t.idEsteticista,
    esteticistaNombre: t.nombreEsteticista ?? '',
    servicioId: t.idServicio,
    servicioNombre: t.nombreServicio ?? '',
    clienteId: t.idCliente ?? null,
    clienteNombre: t.nombreCliente ?? '',
    telefono: t.telefonoCliente ?? '',
    mail: t.mailCliente ?? '',
    precioFinal: t.precioFinal,
    montoPagado: Number(t.montoPagado ?? 0),
    metodoPago: t.metodoPago ?? null,
  };
}

/** Seña mínima de un turno: el 50% del precio final, redondeado hacia arriba al centavo. */
export function seniaMinima(precioFinal) {
  return Math.ceil(Number(precioFinal) * 50) / 100;
}

/** Cuánto falta pagar de un turno (nunca menos de 0). */
export function montoPendiente(turno) {
  return Math.max(Math.round((Number(turno.precioFinal) - turno.montoPagado) * 100) / 100, 0);
}

/** Inicio del turno como Date (hora local). */
export function inicioDelTurno(turno) {
  return new Date(`${turno.fecha}T${turno.hora}:00`);
}

/** Dos intervalos se pisan si uno empieza antes de que termine el otro. */
function sePisan(a, b) {
  const inicioA = aMinutos(a.hora);
  const inicioB = aMinutos(b.hora);
  return inicioA < inicioB + b.duracionMin && inicioB < inicioA + a.duracionMin;
}

/**
 * De las esteticistas habilitadas para el servicio, devuelve las que están libres en ese horario.
 * Una esteticista no está libre si tiene un turno que se pisa o un horario bloqueado (bloqueos, con la misma forma que un turno).
 * Es una ayuda para no ofrecer horarios ocupados: el que decide es el back.
 * Si la lista viene vacía no se puede agendar ese turno.
 *
 * @param {{ servicio: { esteticistasHabilitadas: Array<{ id: number }> }, turnos: Array, bloqueos?: Array, fecha: string, hora: string, duracionMin: number }} datos
 */
export function esteticistasLibres({ servicio, turnos, bloqueos = [], fecha, hora, duracionMin }) {
  return servicio.esteticistasHabilitadas.filter(
    (esteticista) =>
      !turnos.some(
        (t) =>
          t.esteticistaId === esteticista.id &&
          t.fecha === fecha &&
          !ESTADOS_QUE_LIBERAN.includes(t.estado) &&
          sePisan(t, { hora, duracionMin }),
      ) &&
      !bloqueos.some(
        (b) => b.esteticistaId === esteticista.id && b.fecha === fecha && sePisan(b, { hora, duracionMin }),
      ),
  );
}

/**
 * Devuelve los turnos entre dos fechas ('YYYY-MM-DD', ambas incluidas), ordenados por fecha y hora.
 * Una esteticista solo recibe los suyos.
 *
 * @returns {Promise<Array<ReturnType<typeof normalizarTurno>>>}
 */
export async function listarTurnos(desde, hasta) {
  const parametros = new URLSearchParams({ desde, hasta });
  const respuesta = await getJson(`${RUTA}?${parametros}`);
  return aLista(respuesta, 'listarTurnos').map(normalizarTurno);
}

/**
 * Crea un turno. La clienta se busca por teléfono; si no existe el back la crea con el nombre y el mail.
 * duracionMin es opcional: sin ella el back usa la del servicio.
 *
 * @param {{ idServicio: number, idEsteticista: number, fecha: string, hora: string, duracionMin: number, nombreCliente: string, telefonoCliente: string, mailCliente: string, metodoPago: string }} datos
 */
export function crearTurno(datos) {
  return postFormulario(`${RUTA}/crear`, datos);
}

/**
 * Modifica un turno (fecha, hora, esteticista, servicio y, si se indica, la duración).
 *
 * @param {number} id
 * @param {{ idServicio: number, idEsteticista: number, fecha: string, hora: string, duracionMin?: number, metodoPago?: string }} datos
 */
export function modificarTurno(id, datos) {
  return putFormulario(`${RUTA}/${id}`, datos);
}

/**
 * Cancela un turno. El back decide qué pasa con la seña según la anticipación:
 * devolverSenia solo se puede marcar si hay seña y se cancela con más de 24 horas.
 *
 * @param {number} id
 * @param {boolean} devolverSenia
 */
export function cancelarTurno(id, devolverSenia = false) {
  return putFormulario(`${RUTA}/${id}/cancelar`, { devolverSenia: String(devolverSenia) });
}
/**
 * La administradora marca que la clienta no vino (solo con el turno confirmado y ya empezado).
 * destinoSenia: 'RETENIDA' (por defecto en el back), 'DEVUELTA' o 'SALDO_A_FAVOR'.
 *
 * @param {number} id
 * @param {'RETENIDA' | 'DEVUELTA' | 'SALDO_A_FAVOR'} destinoSenia
 */
export function marcarNoAsistio(id, destinoSenia = 'RETENIDA') {
  return putFormulario(`${RUTA}/${id}/noasistio`, { destinoSenia });
}