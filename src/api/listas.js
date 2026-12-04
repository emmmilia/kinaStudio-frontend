/**
 * Saca la lista de la respuesta del back. Sirve si el endpoint devuelve la lista directa
 * o dentro de comandos ({ commands: [{ id, parametro: [...] }] }).
 * Si la respuesta trae varios comandos (por ejemplo /studio/vistaConectada) se indica cuál por su id.
 *
 * @param {unknown} respuesta lo que devolvió getJson (puede ser null si no hay sesión)
 * @param {string} [idComando] id del comando que tiene la lista; sin id se usa el primero
 * @returns {Array}
 */
export function aLista(respuesta, idComando) {
  if (Array.isArray(respuesta)) return respuesta;
  const comandos = respuesta?.commands ?? [];
  const comando = idComando ? comandos.find((c) => c.id === idComando) : comandos[0];
  return Array.isArray(comando?.parametro) ? comando.parametro : [];
}
