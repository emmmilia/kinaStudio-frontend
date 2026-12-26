import { postFormulario } from './cliente';

// Métodos de pago que acepta el back (enum MetodoPago)
export const METODOS_PAGO = [
  { valor: 'EFECTIVO', texto: 'Efectivo' },
  { valor: 'TRANSFERENCIA', texto: 'Transferencia' },
  { valor: 'MERCADOPAGO', texto: 'Mercado Pago' },
];

/** Texto para mostrar un método de pago. Incluye el saldo a favor, que no se elige a mano. */
export function textoMetodoPago(valor) {
  if (valor === 'SALDO_A_FAVOR') return 'Saldo a favor';
  const metodo = METODOS_PAGO.find((m) => m.valor === valor);
  return metodo ? metodo.texto : valor;
}

function dosDigitos(numero) {
  return String(numero).padStart(2, '0');
}

/** Fecha y hora actuales en hora local, como las espera el back: 'YYYY-MM-DDTHH:mm:ss'. */
function ahoraLocal() {
  const d = new Date();
  const fecha = `${d.getFullYear()}-${dosDigitos(d.getMonth() + 1)}-${dosDigitos(d.getDate())}`;
  const hora = `${dosDigitos(d.getHours())}:${dosDigitos(d.getMinutes())}:${dosDigitos(d.getSeconds())}`;
  return `${fecha}T${hora}`;
}

/**
 * Registra un pago de un turno (solo la administradora). La seña va en un turno sin confirmar y confirma el turno
 * si llega al 50% del precio; el saldo va en un turno confirmado. Las reglas las controla el back.
 *
 * @param {{ idTurno: number, metodoPago: string, monto: number | string, tipo: 'SENA' | 'SALDO' }} datos
 */
export function registrarPago({ idTurno, metodoPago, monto, tipo }) {
  return postFormulario('/pagos/registrarPago', {
    metodoPago,
    monto: String(monto),
    fechaPago: ahoraLocal(),
    tipo,
    idTurno: String(idTurno),
  });
}
