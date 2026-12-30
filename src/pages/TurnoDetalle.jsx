import { useState } from 'react';
import {
  ESTADOS_EDITABLES,
  cancelarTurno,
  inicioDelTurno,
  marcarNoAsistio,
  montoPendiente,
  seniaMinima,
} from '../api/turnos';
import { DESTINOS_NO_ASISTIO, claseEstado, textoDestinoSenia, textoEstado } from './estados';
import { fechaLarga } from './fechas';
import { METODOS_PAGO, registrarPago, textoMetodoPago } from '../api/pagos';
import TurnoModificar from './TurnoModificar';

const HORAS_PARA_DEVOLVER_SENIA = 24;

/** 'yyyy-MM-ddTHH:mm:ss.SSS' → 'dd/MM HH:mm' */
function fechaHoraCorta(texto) {
  const [fecha, hora] = String(texto).split('T');
  const [, mes, dia] = fecha.split('-');
  return `${dia}/${mes} ${hora.slice(0, 5)}`;
}

function plata(monto) {
  return `$ ${monto}`;
}

function mensajeDe(error) {
  return error instanceof Error ? error.message : 'Ocurrió un error inesperado.';
}

/**
 * Información de un turno. Si esAdmin, también permite registrar la seña o el saldo, marcar que la clienta no vino
 * y cancelar el turno. Los cambios de estado los decide el back: acá solo se piden las acciones y se muestra el resultado
 * (la seña del 50% confirma el turno; con todo pagado y el turno ya empezado pasa a realizado).
 */
export default function TurnoDetalle({ turno, esAdmin, servicios, alCambiar, alModificar, alCerrar }) {
  const [modificando, setModificando] = useState(false);
  const [devolverSenia, setDevolverSenia] = useState(false);
  const [metodoPago, setMetodoPago] = useState(METODOS_PAGO[0].valor);
  // '' = todavía no se tocó el monto: se muestra el sugerido
  const [montoEditado, setMontoEditado] = useState('');
  const [destinoNoAsistio, setDestinoNoAsistio] = useState(DESTINOS_NO_ASISTIO[0].valor);
  const [enviando, setEnviando] = useState(false);
  const [mensajeOk, setMensajeOk] = useState('');
  const [mensajeError, setMensajeError] = useState('');

  const ahora = new Date();
  const inicio = inicioDelTurno(turno);
  const yaEmpezo = inicio <= ahora;
  const precio = Number(turno.precioFinal);
  const pendiente = montoPendiente(turno);
  const tienePrecio = turno.precioFinal != null;

  // La seña se paga con el turno sin confirmar y el saldo con el turno confirmado
  const tipoPago = turno.estado === 'SIN_CONFIRMAR' ? 'SENA' : turno.estado === 'CONFIRMADO' ? 'SALDO' : null;
  const seniaVencida =
    tipoPago === 'SENA' && turno.fechaVencimientoSenia != null && new Date(turno.fechaVencimientoSenia) < ahora;
  const sePuedePagar = esAdmin && tienePrecio && tipoPago !== null && pendiente > 0 && !seniaVencida;
  const montoSugerido = tipoPago === 'SENA' ? Math.max(seniaMinima(precio) - turno.montoPagado, 0) : pendiente;
  const monto = montoEditado !== '' ? montoEditado : String(montoSugerido);

  const sePuedeMarcarNoAsistio = esAdmin && turno.estado === 'CONFIRMADO' && yaEmpezo && pendiente > 0;
  const sePuedeCancelar = esAdmin && ESTADOS_EDITABLES.includes(turno.estado);
  const sePuedeModificar = esAdmin && ESTADOS_EDITABLES.includes(turno.estado);
  const tieneSenia = turno.montoPagado > 0;
  const conAnticipacion = inicio - ahora > HORAS_PARA_DEVOLVER_SENIA * 60 * 60 * 1000;
  const sePuedeDevolverSenia = tieneSenia && conAnticipacion;

  async function ejecutar(accion, mensajeExito) {
    setMensajeOk('');
    setMensajeError('');
    setEnviando(true);
    try {
      await accion();
      setMensajeOk(mensajeExito);
      alCambiar();
    } catch (error) {
      setMensajeError(mensajeDe(error));
    } finally {
      setEnviando(false);
    }
  }

  function mensajeDelPago(montoPagado) {
    if (tipoPago === 'SENA') return 'Seña registrada: el turno quedó confirmado.';
    if (montoPagado < pendiente) return 'Saldo registrado.';
    return yaEmpezo
      ? 'Saldo registrado: el turno quedó realizado.'
      : 'Saldo registrado: el turno está pagado por completo y pasa a realizado cuando llegue su hora.';
  }

  async function pagar(evento) {
    evento.preventDefault();
    const montoPagado = Number(monto);
    if (!(montoPagado > 0)) {
      setMensajeOk('');
      setMensajeError('El monto tiene que ser mayor a cero.');
      return;
    }
    await ejecutar(async () => {
      await registrarPago({ idTurno: turno.id, metodoPago, monto: montoPagado, tipo: tipoPago });
      setMontoEditado('');
    }, mensajeDelPago(montoPagado));
  }

  function noAsistio() {
    const confirmado = window.confirm(
      `¿Marcar que ${turno.clienteNombre} no asistió? ${textoDestinoSenia(destinoNoAsistio)}. Esta acción no se puede deshacer.`,
    );
    if (!confirmado) return;
    ejecutar(() => marcarNoAsistio(turno.id, destinoNoAsistio), 'Turno marcado como no asistió.');
  }

  function cancelar() {
    ejecutar(() => cancelarTurno(turno.id, sePuedeDevolverSenia && devolverSenia), 'Turno cancelado.');
  }

  if (modificando) {
    return (
      <TurnoModificar
        turno={turno}
        servicios={servicios}
        alGuardar={(fechaDelTurno) => {
          setModificando(false);
          // El monto y los mensajes anteriores ya no corresponden al turno modificado
          setMontoEditado('');
          setMensajeOk('');
          setMensajeError('');
          alModificar(fechaDelTurno);
        }}
        alCancelar={() => setModificando(false)}
      />
    );
  }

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
        {tienePrecio && (
          <>
            <dt>Precio</dt>
            <dd>{plata(turno.precioFinal)}</dd>
          </>
        )}
        {esAdmin && tienePrecio && (
          <>
            <dt>Pagado</dt>
            <dd>{plata(turno.montoPagado)}</dd>
            {turno.metodoPago && (
              <>
                <dt>Método de pago</dt>
                <dd>{textoMetodoPago(turno.metodoPago)}</dd>
              </>
            )}
          </>
        )}
      </dl>

      {mensajeOk && <p className="mensaje mensaje-ok" role="status">{mensajeOk}</p>}
      {mensajeError && <p className="mensaje mensaje-error" role="alert">{mensajeError}</p>}

      {sePuedeModificar && (
        <div className="agenda-acciones">
          <button type="button" className="boton-principal" disabled={enviando} onClick={() => setModificando(true)}>
            Modificar turno
          </button>
        </div>
      )}

      {esAdmin && seniaVencida && (
        <p className="agenda-ayuda">
          El plazo para pagar la seña venció: ya no se puede registrar y el turno se borra solo.
        </p>
      )}

      {sePuedePagar && (
        <form className="turno-formulario agenda-seccion" onSubmit={pagar}>
          <h3>{tipoPago === 'SENA' ? 'Registrar seña' : 'Registrar saldo'}</h3>

          <label htmlFor="metodoPago">Método de pago</label>
          <select id="metodoPago" value={metodoPago} onChange={(evento) => setMetodoPago(evento.target.value)}>
            {METODOS_PAGO.map((metodo) => (
              <option key={metodo.valor} value={metodo.valor}>{metodo.texto}</option>
            ))}
          </select>

          <label htmlFor="montoPago">Monto</label>
          <input
            id="montoPago"
            type="number"
            min="0.01"
            max={pendiente}
            step="0.01"
            value={monto}
            onChange={(evento) => setMontoEditado(evento.target.value)}
            required
          />
          <p className="agenda-ayuda">
            {tipoPago === 'SENA'
              ? `La seña mínima es el 50% del precio (${plata(seniaMinima(precio))}); con eso el turno queda confirmado.`
              : `Con el saldo completo (${plata(pendiente)}) el turno está pagado por completo.`}
          </p>

          <div className="agenda-acciones">
            <button type="submit" className="boton-principal" disabled={enviando}>
              {enviando ? 'Registrando…' : tipoPago === 'SENA' ? 'Registrar seña' : 'Registrar saldo'}
            </button>
          </div>
        </form>
      )}

      {esAdmin && turno.estado === 'CONFIRMADO' && yaEmpezo && pendiente === 0 && (
        <p className="agenda-ayuda">
          El turno está pagado por completo: pasa a realizado en la próxima revisión automática (cada hora).
        </p>
      )}

      {sePuedeMarcarNoAsistio && (
        <div className="turno-formulario agenda-seccion">
          <h3>La clienta no asistió</h3>
          <label htmlFor="destinoNoAsistio">Qué pasa con la seña</label>
          <select
            id="destinoNoAsistio"
            value={destinoNoAsistio}
            onChange={(evento) => setDestinoNoAsistio(evento.target.value)}
          >
            {DESTINOS_NO_ASISTIO.map((destino) => (
              <option key={destino.valor} value={destino.valor}>{destino.texto}</option>
            ))}
          </select>
          <div className="agenda-acciones">
            <button type="button" className="boton-peligro" disabled={enviando} onClick={noAsistio}>
              Marcar como no asistió
            </button>
          </div>
        </div>
      )}

      {sePuedeCancelar && (
        <div className="agenda-seccion">
          {sePuedeDevolverSenia && (
            <label className="agenda-casilla" htmlFor="devolverSenia">
              <input
                id="devolverSenia"
                type="checkbox"
                checked={devolverSenia}
                onChange={(evento) => setDevolverSenia(evento.target.checked)}
              />
              Se le devolvió la seña a la clienta
            </label>
          )}
          {tieneSenia && (
            <p className="agenda-ayuda">
              {sePuedeDevolverSenia
                ? 'Se cancela con más de 24 horas: si no se marca, la seña pasa a saldo a favor de la clienta.'
                : 'Se cancela con menos de 24 horas: la seña queda retenida.'}
            </p>
          )}
          <div className="agenda-acciones">
            <button type="button" className="boton-peligro" disabled={enviando} onClick={cancelar}>
              Cancelar turno
            </button>
          </div>
        </div>
      )}

      <div className="agenda-acciones">
        <button type="button" className="boton-secundario" onClick={alCerrar}>
          Cerrar
        </button>
      </div>
    </section>
  );
}