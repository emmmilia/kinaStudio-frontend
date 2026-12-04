/** 'SIN_CONFIRMAR' → 'Sin confirmar' */
export function textoEstado(estado) {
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
  RETENIDA: 'La seña quedó retenida (cancelación con menos de 24 horas)',
  DEVUELTA: 'La seña se devolvió a la clienta',
};

/** Qué pasó con la seña de un turno cancelado. */
export function textoDestinoSenia(destino) {
  return DESTINOS_SENIA[destino] ?? textoEstado(destino);
}
