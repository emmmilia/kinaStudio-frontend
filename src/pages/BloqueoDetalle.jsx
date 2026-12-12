import { useState } from 'react';
import { eliminarBloqueo } from '../api/bloqueos';
import { fechaLarga } from './fechas';

/**
 * Información de un horario bloqueado y el botón para quitar el bloqueo.
 * Una esteticista solo ve (y quita) los suyos; el back lo controla.
 */
export default function BloqueoDetalle({ bloqueo, alCambiar, alCerrar }) {
  const [enviando, setEnviando] = useState(false);
  const [mensajeError, setMensajeError] = useState('');

  async function quitar() {
    setMensajeError('');
    setEnviando(true);
    try {
      await eliminarBloqueo(bloqueo.id);
      alCambiar();
    } catch (error) {
      setMensajeError(error instanceof Error ? error.message : 'Ocurrió un error inesperado.');
    } finally {
      setEnviando(false);
    }
  }

  return (
    <section className="turno-detalle">
      <h2>Horario bloqueado</h2>
      <dl>
        <dt>Esteticista</dt>
        <dd>{bloqueo.esteticistaNombre}</dd>
        <dt>Fecha</dt>
        <dd>{fechaLarga(bloqueo.fecha)}</dd>
        <dt>Horario</dt>
        <dd>{bloqueo.hora} a {bloqueo.horaFin}</dd>
        {bloqueo.motivo && (
          <>
            <dt>Motivo</dt>
            <dd>{bloqueo.motivo}</dd>
          </>
        )}
      </dl>

      {mensajeError && <p className="mensaje mensaje-error" role="alert">{mensajeError}</p>}

      <div className="agenda-acciones">
        <button type="button" className="boton-principal" onClick={quitar} disabled={enviando}>
          {enviando ? 'Quitando…' : 'Quitar bloqueo'}
        </button>
        <button type="button" className="boton-secundario" onClick={alCerrar}>
          Cerrar
        </button>
      </div>
    </section>
  );
}