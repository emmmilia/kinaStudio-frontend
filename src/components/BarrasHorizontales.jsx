import './Panel.css';

/**
 * Tarjeta con una barra por elemento; la más larga es la de mayor valor.
 *
 * @param {{ titulo: string, elementos: Array<{ nombre: string, valor: number }>, formatoValor?: (n: number) => string }} props
 */
export default function BarrasHorizontales({ titulo, elementos, formatoValor = String }) {
  const maximo = Math.max(...elementos.map((e) => e.valor), 0);

  return (
    <div className="panel-tarjeta">
      <h3>{titulo}</h3>
      {elementos.length === 0 ? (
        <p className="dato-detalle">Todavía no hay datos.</p>
      ) : (
        <ul className="barras">
          {elementos.map((e) => (
            <li key={e.nombre}>
              <span>{e.nombre}</span>
              <span className="barra-pista" aria-hidden="true">
                <span className="barra-relleno" style={{ width: `${maximo > 0 ? (e.valor / maximo) * 100 : 0}%` }} />
              </span>
              <span className="barra-valor">{formatoValor(e.valor)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
