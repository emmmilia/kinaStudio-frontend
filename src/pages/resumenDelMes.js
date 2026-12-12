import { aFecha, aTexto, sumarDias } from './fechas';

/** Días hacia adelante que cuentan como "esta semana" para avisar de turnos sin confirmar. */
export const DIAS_SEMANA = 7;

/**
 * Rango de fechas a pedir al back para armar el panel: desde el primer día del mes anterior
 * (para comparar) hasta fin de mes o el final de la semana, lo que llegue más lejos.
 */
export function rangoDeConsulta(hoyTexto) {
  const h = aFecha(hoyTexto);
  const inicioMesAnterior = aTexto(new Date(h.getFullYear(), h.getMonth() - 1, 1));
  const finDeMes = aTexto(new Date(h.getFullYear(), h.getMonth() + 1, 0));
  const finDeSemana = sumarDias(hoyTexto, DIAS_SEMANA);
  return { desde: inicioMesAnterior, hasta: finDeMes > finDeSemana ? finDeMes : finDeSemana };
}

/**
 * Cuenta turnos del mes en curso y del mes anterior a partir de los turnos del rango de consulta.
 * Las fechas son texto 'YYYY-MM-DD', así que se comparan como texto.
 *
 * @param {Array} turnos turnos normalizados
 * @param {string} hoyTexto fecha de hoy 'YYYY-MM-DD'
 */
export function resumirMes(turnos, hoyTexto) {
  const h = aFecha(hoyTexto);
  const mes = hoyTexto.slice(0, 7);
  const mesAnterior = aTexto(new Date(h.getFullYear(), h.getMonth() - 1, 1)).slice(0, 7);
  const finDeSemana = sumarDias(hoyTexto, DIAS_SEMANA);

  const contar = (filtro) => turnos.filter(filtro).length;
  return {
    realizados: contar((t) => t.fecha.startsWith(mes) && t.estado === 'REALIZADO'),
    realizadosMesAnterior: contar((t) => t.fecha.startsWith(mesAnterior) && t.estado === 'REALIZADO'),
    canceladosOAusencias: contar(
      (t) => t.fecha.startsWith(mes) && (t.estado === 'CANCELADO' || t.estado === 'NO_ASISTIO'),
    ),
    sinConfirmarEstaSemana: contar(
      (t) => t.estado === 'SIN_CONFIRMAR' && t.fecha >= hoyTexto && t.fecha <= finDeSemana,
    ),
  };
}
