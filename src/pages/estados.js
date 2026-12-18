const TEXTOS_ESTADO = {
  NO_ASISTIO: 'No asistió',
};

/** 'SIN_CONFIRMAR' → 'Sin confirmar' */
export function textoEstado(estado) {
  if (TEXTOS_ESTADO[estado]) return TEXTOS_ESTADO[estado];
  const texto = String(estado).toLowerCase().replace(/_/g, ' ');
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

/** 'SIN_CONFIRMAR' → 'estado-sin-confirmar' (la clase de color en Agenda.css) */
export function claseEstado(estado) {
  return `estado-${String(estado).toLowerCase().replace(/_/g, '-')}`;
}

const DESTINOS_SENIA = {
  SIN_SENIA: 'El turno no tenía seña',
  SALDO_A_FAVOR: 'La seña quedó como saldo a favor de la clienta',
  RETENIDA: 'La seña quedó retenida',
  DEVUELTA: 'La seña se devolvió a la clienta',
};

/** Qué pasó con la seña de un turno cancelado o con inasistencia. */
export function textoDestinoSenia(destino) {
  return DESTINOS_SENIA[destino] ?? textoEstado(destino);
}

/** Lo que puede elegir la administradora al marcar una inasistencia (la primera es la de por defecto). */
export const DESTINOS_NO_ASISTIO = [
  { valor: 'RETENIDA', texto: 'Retener la seña' },
  { valor: 'DEVUELTA', texto: 'Devolver la seña a la clienta' },
  { valor: 'SALDO_A_FAVOR', texto: 'Pasar la seña a saldo a favor' },
];