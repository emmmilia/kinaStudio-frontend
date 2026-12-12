/** Mensaje mientras una sección carga o si falló; no muestra nada cuando ya hay datos. */
export default function MensajeCarga({ datos, error }) {
  if (error) return <p className="mensaje mensaje-error" role="alert">{error}</p>;
  if (datos === null) return <p>Cargando…</p>;
  return null;
}
