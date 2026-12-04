import { useState } from 'react';
import { ESTADOS_EDITABLES, cancelarTurno } from '../api/turnos';
import { claseEstado, textoDestinoSenia, textoEstado } from './estados';
import { fechaLarga } from './fechas';

/** 'yyyy-MM-ddTHH:mm:ss.SSS' → 'dd/MM HH:mm' */
function fechaHoraCorta(texto) {
  const [fecha, hora] = String(texto).split('T');
  const [, mes, dia] = fecha.split('-');
  return `${dia}/${mes} ${hora.slice(0, 5)}`;
}

/**
 * Información de un turno y, si puedeCancelar, el botón para cancelarlo.
 * Los demás cambios de estado los hace el back; acá solo se pide la cancelación y se muestra su respuesta.
 */
export default function TurnoDetalle({ turno, puedeCancelar, alCambiar, alCerrar }) {
  const [devolverSenia, setDevolverSenia] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [mensajeError, setMensajeError] = useState('');

  async function cancelar() {
    setMensajeError('');
    setEnviando(true);
    try {
      await cancelarTurno(turno.id, devolverSenia);
      alCambiar();
    } catch (error) {
      setMensajeError(error instanceof Error ? error.message : 'Ocurrió un error inesperado.');
    } finally {
      setEnviando(false);
    }
  }

  const sePuedeCancelar = puedeCancelar && ESTADOS_EDITABLES.includes(turno.estado);

  return (
    <section className="turno-detalle">
      <h2>Turno</h2>
      <dl>
        <dt>Cliente</dt>
        <dd>{turno.clienteNombre}</dd>
        {turno.telefono && (
          <>
            <dt>Teléfono</dt>
            <dd>{turno.telefono}</dd>
          </>
        )}
        {turno.mail && (
          <>
            <dt>Mail</dt>
            <dd>{turno.mail}</dd>
          </>
        )}
        <dt>Servicio</dt>
        <dd>{turno.servicioNombre}</dd>
        <dt>Esteticista</dt>
        <dd>{turno.esteticistaNombre}</dd>
        <dt>Fecha</dt>
        <dd>{fechaLarga(turno.fecha)}</dd>
        <dt>Horario</dt>
        <dd>{turno.hora} a {turno.horaFin} ({turno.duracionMin} min)</dd>
        <dt>Estado</dt>
        <dd>
          <span className={`etiqueta-estado ${claseEstado(turno.estado)}`}>
            {textoEstado(turno.estado)}
          </span>
        </dd>
        {turno.estado === 'SIN_CONFIRMAR' && turno.fechaVencimientoSenia && (
          <>
            <dt>La seña vence</dt>
            <dd>{fechaHoraCorta(turno.fechaVencimientoSenia)}</dd>
          </>
        )}
        {turno.destinoSenia && (
          <>
            <dt>Seña</dt>
            <dd>{textoDestinoSenia(turno.destinoSenia)}</dd>
          </>
        )}
        {turno.precioFinal != null && (
          <>
            <dt>Precio</dt>
            <dd>$ {turno.precioFinal}</dd>
          </>
        )}
      </dl>

      {sePuedeCancelar && (
        <>
          <label className="agenda-casilla" htmlFor="devolverSenia">
            <input
              id="devolverSenia"
              type="checkbox"
              checked={devolverSenia}
              onChange={(evento) => setDevolverSenia(evento.target.checked)}
            />
            Se le devolvió la seña a la clienta
          </label>
          <p className="agenda-ayuda">
            Solo si el turno tiene seña y se cancela con más de 24 horas. Si no se marca, la seña queda como saldo
            a favor; con menos de 24 horas queda retenida.
          </p>
        </>
      )}

      {mensajeError && <p className="mensaje mensaje-error" role="alert">{mensajeError}</p>}

      <div className="agenda-acciones">
        {sePuedeCancelar && (
          <button type="button" className="boton-peligro" disabled={enviando} onClick={cancelar}>
            Cancelar turno
          </button>
        )}
        <button type="button" className="boton-secundario" onClick={alCerrar}>
          Cerrar
        </button>
      </div>
    </section>
  );
}
