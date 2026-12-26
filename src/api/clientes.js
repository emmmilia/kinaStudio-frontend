import { borrar, getJson, postFormulario, putFormulario } from './cliente';
import { aLista } from './listas';

/**
 * Devuelve la lista de clientes del estudio.
 * El back la manda dentro de comandos: { commands: [{ id: 'clientes', parametro: [...] }] }
 *
 * @returns {Promise<Array<{ id: number, nombreCompleto: string, email: string, telefono: string, notas: string, saldoAFavor: number }>>}
 */
export async function listarClientes() {
  const respuesta = await getJson('/clientes');
  return aLista(respuesta, 'clientes');
}

/**
 * Devuelve los datos de un cliente (incluido su saldo a favor).
 * El back lo manda dentro de comandos: { commands: [{ id: 'cliente', parametro: {...} }] }
 * Si no existe, el back responde 400 y getJson lanza el error con el mensaje.
 *
 * @param {number | string} id
 * @returns {Promise<{ id: number, nombreCompleto: string, email: string, telefono: string, notas: string, saldoAFavor: number } | null>}
 */
export async function obtenerCliente(id) {
  const respuesta = await getJson(`/clientes/${id}`);
  const comando = respuesta?.commands?.find((item) => item.id === 'cliente');
  return comando?.parametro ?? null;
}

/**
 * Registra un cliente nuevo.
 *
 * @param {{ nombreCompleto: string, email: string, telefono: string, notas: string }} datos
 */
export function registrarCliente(datos) {
  return postFormulario('/clientes/crear', datos);
}

/**
 * Modifica los datos de un cliente.
 *
 * @param {number} id
 * @param {{ nombreCompleto: string, email: string, telefono: string, notas: string }} datos
 */
export function modificarCliente(id, datos) {
  return putFormulario(`/clientes/${id}`, datos);
}

/**
 * Elimina un cliente.
 *
 * @param {number} id
 */
export function eliminarCliente(id) {
  return borrar(`/clientes/${id}`);
}
