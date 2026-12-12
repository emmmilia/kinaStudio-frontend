/**
 * Datos del resumen del panel del administrador que todavía no tienen endpoint en el back
 * (caja, pagos, sueldos y reportes). Por ahora devuelve datos de ejemplo.
 *
 * TODO: cuando existan los endpoints, se reemplaza el cuerpo por llamadas con `getJson` y el panel
 * no necesita cambios, siempre que se mantenga esta forma.
 *
 * Los datos que sí existen en el back (turnos y materiales) no pasan por acá.
 *
 * @returns {Promise<{
 *   mes: {
 *     ingresos: number,
 *     egresos: number,
 *     saldoAcumulado: number,
 *     serviciosRealizados: number,
 *     serviciosRealizadosMesAnterior: number
 *   },
 *   pendientes: { pagosAtrasados: number, sueldosPendientes: number },
 *   ingresosPorEsteticista: Array<{ nombre: string, valor: number }>,
 *   serviciosMasPedidos: Array<{ nombre: string, valor: number }>,
 *   ingresosPorMetodo: Array<{ nombre: string, valor: number }>
 * }>}
 */
export async function obtenerResumenDelMes() {
  return {
    mes: {
      ingresos: 22550,
      egresos: 14600,
      saldoAcumulado: 102238,
      serviciosRealizados: 20,
      serviciosRealizadosMesAnterior: 16,
    },
    pendientes: { pagosAtrasados: 2400, sueldosPendientes: 11030 },
    ingresosPorEsteticista: [
      { nombre: 'Camila', valor: 12300 },
      { nombre: 'Ana Rodríguez', valor: 6250 },
      { nombre: 'Lucía Fernández', valor: 4000 },
    ],
    serviciosMasPedidos: [
      { nombre: 'Limpieza facial', valor: 8 },
      { nombre: 'Perfilado de cejas', valor: 6 },
      { nombre: 'Depilación láser', valor: 4 },
    ],
    ingresosPorMetodo: [
      { nombre: 'Efectivo', valor: 9800 },
      { nombre: 'Transferencia', valor: 8450 },
      { nombre: 'Mercado Pago', valor: 3000 },
      { nombre: 'Tarjeta', valor: 1300 },
    ],
  };
}

/**
 * Cobros de la esteticista con sesión iniciada, del mes en curso.
 * Todavía no existe el endpoint (comisiones, propinas y pagos): por ahora devuelve datos de ejemplo.
 *
 * Las propinas están incluidas en `totalDelMes` y se informan aparte en `propinasDelMes`.
 * `pendienteDeCobrar` es la parte del total que todavía no le pagaron.
 *
 * TODO: reemplazar el cuerpo por una llamada con `getJson` cuando exista el endpoint.
 *
 * @returns {Promise<{ totalDelMes: number, propinasDelMes: number, pendienteDeCobrar: number }>}
 */
export async function obtenerMisCobros() {
  return { totalDelMes: 14200, propinasDelMes: 1350, pendienteDeCobrar: 4800 };
}
