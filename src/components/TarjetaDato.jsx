import './Panel.css';

/** Tarjeta con un título chico, un valor grande y, si hay, una línea de detalle abajo. */
export default function TarjetaDato({ titulo, valor, detalle }) {
  return (
    <div className="panel-tarjeta">
      <span className="dato-titulo">{titulo}</span>
      <strong className="dato-valor">{valor}</strong>
      {detalle && <span className="dato-detalle">{detalle}</span>}
    </div>
  );
}
