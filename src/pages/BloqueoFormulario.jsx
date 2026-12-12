import { useState } from 'react';
import { crearBloqueo } from '../api/bloqueos';
import { aMinutos } from '../api/turnos';
import { aHora } from './fechas';

const MINUTOS_MAXIMOS_DIA = 23 * 60 + 59;
const MAXIMO_MOTIVO = 100;

/**
 * Formulario para bloquear una franja horaria de un día en la agenda de una esteticista (feriado, licencia, trámite).
 * La administradora elige de quién; una esteticista solo bloquea la suya, así que no se le pregunta.
 * Si ya hay turnos en ese horario el back lo rechaza, y acá se avisa antes de enviar con los turnos del día que se está viendo.
 * alGuardar recibe la fecha del bloqueo creado.
 */
export default function BloqueoFormulario({
  esAdmin,
  fecha,
  horaInicial,
  esteticistas,
  esteticistaInicial,
  turnosDelDia,
  alGuardar,
  alCancelar,
}) {
  const [campos, setCampos] = useState({
    fecha,
    horaInicio: horaInicial,
    // Por defecto una hora de bloqueo (sin pasar de las 23:59)
    horaFin: aHora(Math.min(aMinutos(horaInicial) + 60, MINUTOS_MAXIMOS_DIA)),
    motivo: '',
  });
  const [esteticistaId, setEsteticistaId] = useState(
    esteticistaInicial != null ? String(esteticistaInicial) : esteticistas[0] ? String(esteticistas[0].id) : '',
  );
  const [enviando, setEnviando] = useState(false);
  const [mensajeError, setMensajeError] = useState('');

  function alCambiar(evento) {
    const { name, value } = evento.target;
    setCampos((anteriores) => ({ ...anteriores, [name]: value }));
  }

  const rangoValido = Boolean(campos.horaInicio) && Boolean(campos.horaFin) && aMinutos(campos.horaFin) > aMinutos(campos.horaInicio);
  const hayDatos = Boolean(campos.fecha) && rangoValido && (!esAdmin || esteticistaId !== '');

  // Ayuda para avisar antes de enviar: solo se conocen los turnos del día que se ve en la agenda.
  // Los demás días los controla el back (lo mismo con los turnos cancelados, que no cuentan).
  const turnosEnConflicto = rangoValido && campos.fecha === fecha
    ? turnosDelDia.filter(
        (t) =>
          t.estado !== 'CANCELADO' &&
          (!esAdmin || String(t.esteticistaId) === esteticistaId) &&
          aMinutos(t.hora) < aMinutos(campos.horaFin) &&
          aMinutos(t.horaFin) > aMinutos(campos.horaInicio),
      )
    : [];

  async function alEnviar(evento) {
    evento.preventDefault();
    setMensajeError('');
    if (!rangoValido) {
      setMensajeError('La hora de fin tiene que ser posterior a la de inicio.');
      return;
    }
    setEnviando(true);
    try {
      await crearBloqueo({
        fecha: campos.fecha,
        horaInicio: campos.horaInicio,
        horaFin: campos.horaFin,
        idEsteticista: esAdmin ? Number(esteticistaId) : undefined,
        motivo: campos.motivo.trim(),
      });
      alGuardar(campos.fecha);
    } catch (error) {
      setMensajeError(error instanceof Error ? error.message : 'Ocurrió un error inesperado.');
      setEnviando(false);
    }
  }

  return (
    <form className="turno-formulario" onSubmit={alEnviar}>
      <h2>Bloquear horario</h2>

      {esAdmin && (
        <>
          <label htmlFor="bloqueoEsteticista">Esteticista</label>
          <select
            id="bloqueoEsteticista"
            value={esteticistaId}
            onChange={(evento) => setEsteticistaId(evento.target.value)}
            required
          >
            {esteticistas.map((e) => (
              <option key={e.id} value={String(e.id)}>{e.nombreCompleto}</option>
            ))}
          </select>
        </>
      )}

      <label htmlFor="bloqueoFecha">Fecha</label>
      <input id="bloqueoFecha" name="fecha" type="date" value={campos.fecha} onChange={alCambiar} required />

      <label htmlFor="bloqueoInicio">Desde</label>
      <input id="bloqueoInicio" name="horaInicio" type="time" value={campos.horaInicio} onChange={alCambiar} required />

      <label htmlFor="bloqueoFin">Hasta</label>
      <input id="bloqueoFin" name="horaFin" type="time" value={campos.horaFin} onChange={alCambiar} required />

      <label htmlFor="bloqueoMotivo">Motivo (opcional)</label>
      <input
        id="bloqueoMotivo"
        name="motivo"
        type="text"
        value={campos.motivo}
        onChange={alCambiar}
        maxLength={MAXIMO_MOTIVO}
        placeholder="Feriado, licencia, trámite…"
      />

      {campos.horaInicio && campos.horaFin && !rangoValido && (
        <p className="mensaje mensaje-error" role="alert">
          La hora de fin tiene que ser posterior a la de inicio.
        </p>
      )}
      {turnosEnConflicto.length > 0 && (
        <p className="mensaje mensaje-error" role="alert">
          Hay turnos agendados en ese horario ({turnosEnConflicto.map((t) => `${t.hora} ${t.clienteNombre}`).join(', ')}).
          Reprogramalos o cancelalos antes de bloquearlo.
        </p>
      )}

      {mensajeError && <p className="mensaje mensaje-error" role="alert">{mensajeError}</p>}

      <div className="agenda-acciones">
        <button type="submit" className="boton-principal" disabled={enviando || !hayDatos || turnosEnConflicto.length > 0}>
          {enviando ? 'Bloqueando…' : 'Bloquear horario'}
        </button>
        <button type="button" className="boton-secundario" onClick={alCancelar}>
          Cancelar
        </button>
      </div>
    </form>
  );
}