import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { obtenerCliente } from '../api/clientes';
import { textoMetodoPago } from '../api/pagos';
import { claseEstado, textoDestinoSenia, textoEstado } from './estados';

const formatoPlata = new Intl.NumberFormat('es-UY', { style: 'currency', currency: 'UYU' });

/**
 * Panel con toda la información de un cliente, incluido el saldo a favor (RF.13).
 * Se abre desde el botón "Ver" de la lista de clientes: /clientes/:id
 */

/** '2026-12-26' → '26/12/2026' */
function fechaCorta(texto) {
  const [anio, mes, dia] = texto.split('-');
  return `${dia}/${mes}/${anio}`;
}

/** '14:30:00' → '14:30' */
function horaCorta(texto) {
  return texto ? texto.slice(0, 5) : '';
}

/** Historial de turnos de la clienta en forma de árbol: cada turno se despliega con sus datos. */
function HistorialTurnos({ turnos }) {
  if (!turnos || turnos.length === 0) {
    return <p className="historial-vacio">Todavía no tiene turnos.</p>;
  }

  return (
    <ul className="historial-turnos">
      {turnos.map((turno) => (
        <li key={turno.id}>
          <details>
            <summary>
              <span className="historial-servicio">{turno.nombreServicio}</span>
              <span className="historial-fecha">{fechaCorta(turno.fecha)}</span>
              <span className={`etiqueta-estado ${claseEstado(turno.estado)}`}>{textoEstado(turno.estado)}</span>
            </summary>
            <dl>
              <dt>Horario</dt>
              <dd>{horaCorta(turno.hora)} a {horaCorta(turno.horaFin)}</dd>
              <dt>Esteticista</dt>
              <dd>{turno.nombreEsteticista}</dd>
              <dt>Precio</dt>
              <dd>{formatoPlata.format(Number(turno.precioFinal ?? 0))}</dd>
              <dt>Pagado</dt>
              <dd>{formatoPlata.format(Number(turno.montoPagado ?? 0))}</dd>
              {turno.metodoPago && (
                <>
                  <dt>Método de pago</dt>
                  <dd>{textoMetodoPago(turno.metodoPago)}</dd>
                </>
              )}
              {turno.destinoSenia && (
                <>
                  <dt>Seña</dt>
                  <dd>{textoDestinoSenia(turno.destinoSenia)}</dd>
                </>
              )}
            </dl>
          </details>
        </li>
      ))}
    </ul>
  );
}

export default function DetalleCliente() {
  const { id } = useParams();
  const navigate = useNavigate();
  // undefined = cargando, null = no existe
  const [cliente, setCliente] = useState(undefined);
  const [errorCarga, setErrorCarga] = useState('');

  useEffect(() => {
    let activo = true;
    obtenerCliente(id)
      .then((datos) => {
        if (activo) setCliente(datos);
      })
      .catch((error) => {
        if (activo) setErrorCarga(error instanceof Error ? error.message : 'Ocurrió un error inesperado.');
      });
    return () => {
      activo = false;
    };
  }, [id]);

  if (errorCarga) {
    return (
      <main className="clientes">
        <p className="mensaje mensaje-error" role="alert">{errorCarga}</p>
        <Link to="/clientes">← Volver a la lista</Link>
      </main>
    );
  }

  if (cliente === undefined) return <p className="cargando">Cargando…</p>;

  if (cliente === null) {
    return (
      <main className="clientes">
        <p>No se encontró el cliente.</p>
        <Link to="/clientes">← Volver a la lista</Link>
      </main>
    );
  }

  // saldoAFavor llega como número (BigDecimal en el back); si viene vacío se toma 0
  const saldo = Number(cliente.saldoAFavor ?? 0);

  return (
  <main className="clientes clientes-ancho">
    <div className="cliente-paneles">
      <section className="cliente-detalle">
        <h1>{cliente.nombreCompleto}</h1>

        <div className={saldo > 0 ? 'cliente-saldo cliente-saldo-positivo' : 'cliente-saldo'}>
          <span>Saldo a favor</span>
          <strong>{formatoPlata.format(saldo)}</strong>
        </div>

        <dl>
          <dt>Teléfono</dt>
          <dd>{cliente.telefono || '—'}</dd>
          <dt>Mail</dt>
          <dd>{cliente.email || '—'}</dd>
          <dt>Notas</dt>
          <dd>{cliente.notas || 'Sin notas'}</dd>
        </dl>

        <div className="acciones">
          <button type="button" className="boton-principal" onClick={() => navigate(`/clientes/${cliente.id}/editar`)}>
            Modificar
          </button>
          <button type="button" className="boton-secundario" onClick={() => navigate('/clientes')}>
            Volver a la lista
          </button>
        </div>
      </section>

      <section className="cliente-detalle cliente-historial">
        <h2>Historial de turnos</h2>
        <HistorialTurnos turnos={cliente.turnos} />
      </section>
    </div>
  </main>
);
}
