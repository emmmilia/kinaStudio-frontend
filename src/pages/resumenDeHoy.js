import { aMinutos } from '../api/turnos';

/**
 * Resume los turnos de hoy: cuántos hay, cuántos se realizaron y cuál es el próximo.
 * Los cancelados no cuentan. El próximo es el primero que empieza desde la hora actual
 * y todavía no se marcó como realizado ni como inasistencia.
 *
 * @param {Array} turnosDeHoy turnos normalizados de un solo día
 * @param {number} ahoraEnMinutos minutos desde las 00:00
 */
export function resumirHoy(turnosDeHoy, ahoraEnMinutos) {
  const vigentes = turnosDeHoy
    .filter((t) => t.estado !== 'CANCELADO')
    .sort((a, b) => aMinutos(a.hora) - aMinutos(b.hora));

  const proximo =
    vigentes.find(
      (t) => aMinutos(t.hora) >= ahoraEnMinutos && t.estado !== 'REALIZADO' && t.estado !== 'NO_ASISTIO',
    ) ?? null;

  return {
    total: vigentes.length,
    realizados: vigentes.filter((t) => t.estado === 'REALIZADO').length,
    proximo,
  };
}

/** Cantidad de turnos que están sin confirmar (seña sin pagar). */
export function contarSinConfirmar(turnos) {
  return turnos.filter((t) => t.estado === 'SIN_CONFIRMAR').length;
}
