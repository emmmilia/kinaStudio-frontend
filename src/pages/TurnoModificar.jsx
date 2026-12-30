import { useEffect, useState } from 'react';
import { listarBloqueos } from '../api/bloqueos';
import {
  HORA_LIMITE,
  HORA_LIMITE_MINUTOS,
  aMinutos,
  esteticistasLibres,
  listarTurnos,
  modificarTurno,
} from '../api/turnos';

/**
 * Formulario para modificar un turno (servicio, fecha, hora, duración, precio y esteticista).
 * La clienta, el estado y los pagos no se cambian acá. La duración y el precio solo se completan solos
 * si se cambia el servicio. alGuardar recibe la fecha en la que quedó el turno.
 */
export default function TurnoModificar({ turno, servicios, alGuardar, alCancelar }) {
  const [campos, setCampos] = useState({
    servicioId: String(turno.servicioId),
    fecha: turno.fecha,
    hora: turno.hora,
    duracionMin: String(turno.duracionMin),
    precioFinal: String(turno.precioFinal),
  });
  const [esteticistaElegida, setEsteticistaElegida] = useState(turno.esteticistaId);
  //Turnos y bloqueos de la fecha elegida, para ofrecer solo esteticistas libres
  const [ocupado, setOcupado] = useState({ fecha: '', turnos: [], bloqueos: [] });
  const [enviando, setEnviando] = useState(false);
  const [mensajeError, setMensajeError] = useState('');

  useEffect(() => {
    if (!campos.fecha) return undefined;
    let activo = true;
    Promise.all([listarTurnos(campos.fecha, campos.fecha), listarBloqueos(campos.fecha, campos.fecha)])
      .then(([turnos, bloqueos]) => {
        if (activo) setOcupado({ fecha: campos.fecha, turnos, bloqueos });
      })
      .catch((error) => {
        if (activo) setMensajeError(error.message);
      });
    return () => {
      activo = false;
    };
  }, [campos.fecha]);

  const servicio = servicios.find((s) => String(s.id) === campos.servicioId);
  const duracionMin = Number(campos.duracionMin);
  const cargando = ocupado.fecha !== campos.fecha;
  const libres =
    !cargando && servicio && campos.hora && duracionMin > 0
      ? esteticistasLibres({
          servicio,
          //El turno que se está modificando no ocupa lugar: si no, su esteticista aparecería ocupada
          turnos: ocupado.turnos.filter((t) => t.id !== turno.id),
          bloqueos: ocupado.bloqueos,
          fecha: campos.fecha,
          hora: campos.hora,
          duracionMin,
        })
      : [];
  const esteticista = libres.find((e) => e.id === esteticistaElegida) ?? libres[0];
  const cambioDeEsteticista = esteticista && esteticista.id !== turno.esteticistaId;
  const actualNoDisponible = libres.length > 0 && !libres.some((e) => e.id === turno.esteticistaId);
  const cambiaHorario = campos.fecha !== turno.fecha || campos.hora !== turno.hora;
  const terminaTarde = Boolean(campos.hora) && duracionMin > 0 && aMinutos(campos.hora) + duracionMin > HORA_LIMITE_MINUTOS;

  function alCambiar(evento) {
    const { name, value } = evento.target;
    setCampos((anteriores) => ({ ...anteriores, [name]: value }));
  }

  //Con otro servicio se proponen su duración y su precio; si se vuelve al original, los del turno
  function alCambiarServicio(evento) {
    const servicioId = evento.target.value;
    const elegido = servicios.find((s) => String(s.id) === servicioId);
    const esElOriginal = servicioId === String(turno.servicioId);
    setCampos((anteriores) => ({
      ...anteriores,
      servicioId,
      duracionMin: String(esElOriginal ? turno.duracionMin : elegido.tiempoEstimado),
      precioFinal: String(esElOriginal ? turno.precioFinal : elegido.precioBase),
    }));
  }

  async function alEnviar(evento) {
    evento.preventDefault();
    setMensajeError('');

    const precio = Number(campos.precioFinal);
    if (!Number.isInteger(duracionMin) || duracionMin < 1) {
      setMensajeError('La duración tiene que ser un número entero de minutos, mayor a 0.');
      return;
    }
    if (!(precio > 0)) {
      setMensajeError('El precio tiene que ser mayor a cero.');
      return;
    }
    if (precio < turno.montoPagado) {
      setMensajeError(`El precio no puede ser menor a lo que ya se pagó ($ ${turno.montoPagado}).`);
      return;
    }
    if (cambiaHorario && new Date(`${campos.fecha}T${campos.hora}:00`) < new Date()) {
      setMensajeError('No se puede mover un turno al pasado.');
      return;
    }

    setEnviando(true);
    try {
      await modificarTurno(turno.id, {
        idServicio: servicio.id,
        idEsteticista: esteticista.id,
        fecha: campos.fecha,
        hora: campos.hora,
        duracionMin,
        precioFinal: campos.precioFinal,
      });
      alGuardar(campos.fecha);
    } catch (error) {
      setMensajeError(error instanceof Error ? error.message : 'Ocurrió un error inesperado.');
      setEnviando(false);
    }
  }

  return (
    <form className="turno-formulario" onSubmit={alEnviar}>
      <h2>Modificar turno</h2>
      <p className="agenda-ayuda">Cliente: {turno.clienteNombre}</p>

      <label htmlFor="modificarServicio">Servicio</label>
      <select id="modificarServicio" name="servicioId" value={campos.servicioId} onChange={alCambiarServicio} required>
        {servicios.map((s) => (
          <option key={s.id} value={s.id}>{s.nombre}</option>
        ))}
      </select>

      <label htmlFor="modificarFecha">Fecha</label>
      <input id="modificarFecha" name="fecha" type="date" value={campos.fecha} onChange={alCambiar} required />

      <label htmlFor="modificarHora">Hora</label>
      <input id="modificarHora" name="hora" type="time" value={campos.hora} onChange={alCambiar} required />

      {cambiaHorario && turno.estado === 'SIN_CONFIRMAR' && (
        <p className="agenda-ayuda">
          Al cambiar el horario se recalcula el vencimiento de la seña: 24 horas desde ahora o el inicio del turno, lo que
          llegue primero.
        </p>
      )}

      <label htmlFor="modificarDuracion">Duración (minutos)</label>
      <input
        id="modificarDuracion"
        name="duracionMin"
        type="number"
        min="1"
        step="1"
        value={campos.duracionMin}
        onChange={alCambiar}
        required
      />

      {terminaTarde && (
        <p className="mensaje mensaje-error" role="alert">
          El turno tiene que terminar a las {HORA_LIMITE} como máximo.
        </p>
      )}

      <label htmlFor="modificarPrecio">Precio final</label>
      <input
        id="modificarPrecio"
        name="precioFinal"
        type="number"
        min={Math.max(turno.montoPagado, 0.01)}
        step="0.01"
        value={campos.precioFinal}
        onChange={alCambiar}
        required
      />
      {turno.montoPagado > 0 && <p className="agenda-ayuda">Ya pagó $ {turno.montoPagado}.</p>}

      <label htmlFor="modificarEsteticista">Esteticista</label>
      {cargando ? (
        <p className="agenda-ayuda">Buscando esteticistas libres…</p>
      ) : libres.length === 0 ? (
        <p className="mensaje mensaje-error" role="alert">
          No hay ninguna esteticista libre que haga este servicio en ese horario. Probá con otra hora o día.
        </p>
      ) : (
        <select
          id="modificarEsteticista"
          value={esteticista.id}
          onChange={(evento) => setEsteticistaElegida(Number(evento.target.value))}
        >
          {libres.map((e) => (
            <option key={e.id} value={e.id}>{e.nombreCompleto}</option>
          ))}
        </select>
      )}
      {actualNoDisponible && cambioDeEsteticista && (
        <p className="agenda-aviso">
          {turno.esteticistaNombre} no está disponible para estos datos: el turno pasa a {esteticista.nombreCompleto}.
        </p>
      )}

      {mensajeError && <p className="mensaje mensaje-error" role="alert">{mensajeError}</p>}

      <div className="agenda-acciones">
        <button type="submit" className="boton-principal" disabled={enviando || !esteticista || terminaTarde}>
          {enviando ? 'Guardando…' : 'Guardar cambios'}
        </button>
        <button type="button" className="boton-secundario" onClick={alCancelar}>
          Volver
        </button>
      </div>
    </form>
  );
}