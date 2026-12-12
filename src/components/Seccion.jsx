import './Panel.css';

/** Bloque de un panel con un título de sección arriba. */
export default function Seccion({ titulo, children }) {
  return (
    <section className="panel-seccion">
      <h2>{titulo}</h2>
      {children}
    </section>
  );
}
