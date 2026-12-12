import './Panel.css';

/**
 * Tarjeta con una barra dividida en tramos y una leyenda con el valor de cada uno.
 * La leyenda lleva los números, así que el color no es lo único que distingue cada tramo.
 *
 * @param {{ titulo: string, tramos: Array<{ nombre: string, valor: number, color: string }>, formatoValor?: (n: number) => string }} props
 */
export default function BarraSegmentada({ titulo, tramos, formatoValor = String }) {
  const total = tramos.reduce((suma, t) => suma + t.valor, 0);

  return (
    <div className="panel-tarjeta">
      <h3>{titulo}</h3>
      {total === 0 ? (
        <p className="dato-detalle">Todavía no hay datos.</p>
      ) : (
        <>
          <div className="segmentada" aria-hidden="true">
            {tramos.map((t) => (
              <span key={t.nombre} style={{ width: `${(t.valor / total) * 100}%`, background: t.color }} />
            ))}
          </div>
          <ul className="leyenda">
            {tramos.map((t) => (
              <li key={t.nombre}>
                <i style={{ background: t.color }} aria-hidden="true" />
                {t.nombre} {formatoValor(t.valor)}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
