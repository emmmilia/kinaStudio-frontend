import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { obtenerCliente } from '../api/clientes';

const formatoPlata = new Intl.NumberFormat('es-UY', { style: 'currency', currency: 'UYU' });

/**
 * Panel con toda la información de un cliente, incluido el saldo a favor (RF.13).
 * Se abre desde el botón "Ver" de la lista de clientes: /clientes/:id
 */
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
    <main className="clientes">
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
    </main>
  );
}
