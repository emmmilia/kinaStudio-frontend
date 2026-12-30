import { useEffect, useRef, useState } from 'react';
import { listarBloqueos } from '../api/bloqueos';
import { esteticistasDeServicios, obtenerMiEsteticista } from '../api/esteticistas';
import { listarServicios } from '../api/servicio';
import { aMinutos, listarTurnos } from '../api/turnos';
import { claseEstado, textoEstado } from './estados';
import { aHora, fechaLarga, hoy, sumarDias } from './fechas';
import BloqueoDetalle from './BloqueoDetalle';
import BloqueoFormulario from './BloqueoFormulario';
import TurnoDetalle from './TurnoDetalle';
import TurnoFormulario from './TurnoFormulario';
import './Agenda.css';

const PX_POR_MINUTO = 1; // 60 px por hora
const MINUTOS_DEL_DIA = 24 * 60;
const MINUTOS_POR_CASILLERO = 30;
const HORA_AL_ABRIR = 8; // La grilla abre desplazada a esta hora, pero se puede bajar o subir al resto

// Un casillero cada 30 minutos, todo el día
const CASILLEROS = Array.from(
  { length: MINUTOS_DEL_DIA / MINUTOS_POR_CASILLERO },
  (_, i) => i * MINUTOS_POR_CASILLERO,
);
const HORAS = Array.from({ length: 24 }, (_, i) => i);

/**
 * Agenda del día: una columna por esteticista, con los turnos agendados, los horarios bloqueados y un panel para ver o crear turnos y bloqueos.
 * El administrador agenda, cancela y bloquea la agenda de cualquiera; una esteticista ve sus propios turnos y bloquea
 * o desbloquea solo su agenda (así lo define el back).
 */
export default function Agenda({ esAdmin = false }) {
  const [fecha, setFecha] = useState(hoy);
  const [turnos, setTurnos] = useState([]);
  const [bloqueos, setBloqueos] = useState([]);
  const [esteticistas, setEsteticistas] = useState([]);
  const [servicios, setServicios] = useState([]);
  // '' = todas las esteticistas; si no, el id de la esteticista elegida (el select devuelve texto)
  const [filtroEsteticista, setFiltroEsteticista] = useState('');
  // null, { tipo: 'nuevo', hora, esteticistaId }, { tipo: 'detalle', id }, { tipo: 'bloquear', hora, esteticistaId }
  // o { tipo: 'bloqueo', id }
  const [panel, setPanel] = useState(null);
  const [recarga, setRecarga] = useState(0);
  const [mensajeOk, setMensajeOk] = useState('');
  const [mensajeError, setMensajeError] = useState('');
  const grillaRef = useRef(null);

  // Los servicios y las columnas se piden una sola vez al abrir la pantalla. El administrador las arma con
  // las esteticistas habilitadas de los servicios; una esteticista tiene solo su propia columna
  useEffect(() => {
    let activo = true;
    const carga = esAdmin
      ? listarServicios().then((lista) => ({ servicios: lista, esteticistas: esteticistasDeServicios(lista) }))
      : obtenerMiEsteticista().then((yo) => ({ servicios: [], esteticistas: yo ? [yo] : [] }));
    carga
      .then((datos) => {
        if (!activo) return;
        setServicios(datos.servicios);
        setEsteticistas(datos.esteticistas);
      })
      .catch((error) => {
        if (activo) setMensajeError(error.message);
      });
    return () => {
      activo = false;
    };
  }, [esAdmin]);

  // Los turnos del día se piden al abrir, al cambiar de día y cada vez que se crea o cambia uno
  useEffect(() => {
    let activo = true;
    listarTurnos(fecha, fecha)
      .then((lista) => {
        if (!activo) return;
        setMensajeError('');
        setTurnos(lista);
      })
      .catch((error) => {
        if (activo) setMensajeError(error.message);
      });
    return () => {
      activo = false;
    };
  }, [fecha, recarga]);

  //Los horarios bloqueados del día se piden aparte de los turnos: si fallan, la agenda sigue mostrando los turnos
  useEffect(() => {
    let activo = true;
    listarBloqueos(fecha, fecha)
      .then((lista) => {
        if (activo) setBloqueos(lista);
      })
      .catch((error) => {
        if (activo) setMensajeError(error.message);
      });
    return () => {
      activo = false;
    };
  }, [fecha, recarga]);

  //Al abrir, la grilla se muestra desde las 8:00 en lugar de la medianoche
  useEffect(() => {
    if (grillaRef.current) {
      grillaRef.current.scrollTop = HORA_AL_ABRIR * 60 * PX_POR_MINUTO;
    }
  }, []);

  function irAFecha(nuevaFecha) {
    if (!nuevaFecha) return;
    setPanel(null);
    setMensajeOk('');
    setFecha(nuevaFecha);
  }

  function alGuardarTurno(fechaDelTurno) {
    //Si el turno es de otro día, la agenda salta a ese día para que se vea
    setFecha(fechaDelTurno);
    setRecarga((n) => n + 1);
    setPanel(null);
    setMensajeOk('Turno agendado correctamente.');
  }

  function alModificarTurno(fechaDelTurno) {
    // Si el turno se movió a otro día, la agenda salta a ese día y sigue mostrando su detalle
    setFecha(fechaDelTurno);
    setRecarga((n) => n + 1);
    setMensajeOk('Turno modificado correctamente.');
  }

  const turnosDelDia = turnos.filter((t) => t.fecha === fecha && t.estado !== 'CANCELADO');
  const bloqueosDelDia = bloqueos.filter((b) => b.fecha === fecha);
  const columnas = [...esteticistas];
  [...turnosDelDia, ...bloqueosDelDia].forEach((t) => {
    if (!columnas.some((e) => e.id === t.esteticistaId)) {
      columnas.push({ id: t.esteticistaId, nombreCompleto: t.esteticistaNombre });
    }
  });
  // Con filtro se muestra solo la columna elegida. Si esa esteticista ya no está entre las columnas, se muestran todas
  const columnasVisibles = columnas.some((e) => String(e.id) === filtroEsteticista)
    ? columnas.filter((e) => String(e.id) === filtroEsteticista)
    : columnas;
  const turnoSeleccionado =
    panel?.tipo === 'detalle' ? turnos.find((t) => t.id === panel.id) : undefined;

  const bloqueoSeleccionado =
    panel?.tipo === 'bloqueo' ? bloqueos.find((b) => b.id === panel.id) : undefined;

  function abrirNuevo(hora, esteticistaId) {
    setMensajeOk('');
    setPanel({ tipo: 'nuevo', hora, esteticistaId });
  }

  function abrirBloqueo() {
    setMensajeOk('');
    setPanel({ tipo: 'bloquear', hora: aHora(HORA_AL_ABRIR * 60), esteticistaId: columnasVisibles[0]?.id ?? null });
  }

  function alGuardarBloqueo(fechaDelBloqueo) {
    // Igual que con un turno: si es de otro día, la agenda salta a ese día para que se vea
    setFecha(fechaDelBloqueo);
    setRecarga((n) => n + 1);
    setPanel(null);
    setMensajeOk('Horario bloqueado correctamente.');
  }

  function alQuitarBloqueo() {
    setRecarga((n) => n + 1);
    setPanel(null);
    setMensajeOk('Bloqueo eliminado.');
  }

  return (
    <main className="agenda">
      <div className="agenda-encabezado">
        <h1>Agenda</h1>
        <div className="agenda-acciones-encabezado">
          {esAdmin && (
            <button
              type="button"
              className="boton-principal"
              onClick={() => abrirNuevo(aHora(HORA_AL_ABRIR * 60), columnasVisibles[0]?.id ?? null)}
            >
              Nuevo turno
            </button>
          )}
          <button type="button" className="boton-secundario" onClick={abrirBloqueo}>
            Bloquear horario
          </button>
        </div>
      </div>

      <div className="agenda-navegacion">
        <button type="button" className="boton-secundario" onClick={() => irAFecha(sumarDias(fecha, -1))} aria-label="Día anterior">
          ←
        </button>
        <button type="button" className="boton-secundario" onClick={() => irAFecha(hoy())}>
          Hoy
        </button>
        <button type="button" className="boton-secundario" onClick={() => irAFecha(sumarDias(fecha, 1))} aria-label="Día siguiente">
          →
        </button>
        <input type="date" value={fecha} onChange={(e) => irAFecha(e.target.value)} aria-label="Ir a una fecha" />
        <h2 className="agenda-fecha">{fechaLarga(fecha)}</h2>
        {esAdmin && (
          <select
            className="agenda-filtro"
            value={filtroEsteticista}
            onChange={(e) => setFiltroEsteticista(e.target.value)}
            aria-label="Filtrar por esteticista"
          >
            <option value="">Todas las esteticistas</option>
            {columnas.map((e) => (
              <option key={e.id} value={String(e.id)}>
                {e.nombreCompleto}
              </option>
            ))}
          </select>
        )}
      </div>

      {mensajeOk && <p className="mensaje mensaje-ok" role="status">{mensajeOk}</p>}
      {mensajeError && <p className="mensaje mensaje-error" role="alert">{mensajeError}</p>}

      <div className="agenda-cuerpo">
        <div className="agenda-calendario">
          <div className="agenda-cabecera">
            {columnasVisibles.map((e) => (
              <span key={e.id} className="agenda-esteticista">{e.nombreCompleto}</span>
            ))}
          </div>

          <div className="agenda-scroll" ref={grillaRef}>
            <div className="agenda-grilla" style={{ height: MINUTOS_DEL_DIA * PX_POR_MINUTO }}>
              {HORAS.map((hora) => (
                <span key={hora} className="agenda-hora" style={{ top: hora * 60 * PX_POR_MINUTO }}>
                  {aHora(hora * 60)}
                </span>
              ))}

              <div className="agenda-columnas">
                {columnasVisibles.map((esteticista) => (
                  <div key={esteticista.id} className="agenda-columna">
                    {esAdmin && CASILLEROS.map((minutos) => (
                      <button
                        key={minutos}
                        type="button"
                        className="agenda-casillero"
                        style={{
                          top: minutos * PX_POR_MINUTO,
                          height: MINUTOS_POR_CASILLERO * PX_POR_MINUTO,
                        }}
                        onClick={() => abrirNuevo(aHora(minutos), esteticista.id)}
                        aria-label={`Agendar turno con ${esteticista.nombreCompleto} a las ${aHora(minutos)}`}
                      />
                    ))}

                    {bloqueosDelDia
                      .filter((b) => b.esteticistaId === esteticista.id)
                      .map((bloqueo) => {
                        const inicio = aMinutos(bloqueo.hora);
                        const duracionVisible = Math.min(bloqueo.duracionMin, MINUTOS_DEL_DIA - inicio);
                        return (
                          <button
                            key={`bloqueo-${bloqueo.id}`}
                            type="button"
                            className={`agenda-bloqueo${
                              panel?.tipo === 'bloqueo' && panel.id === bloqueo.id ? ' seleccionado' : ''
                            }`}
                            style={{
                              top: inicio * PX_POR_MINUTO,
                              height: Math.max(duracionVisible * PX_POR_MINUTO - 2, 20),
                            }}
                            onClick={() => {
                              setMensajeOk('');
                              setPanel({ tipo: 'bloqueo', id: bloqueo.id });
                            }}
                            aria-label={`Horario bloqueado de ${bloqueo.hora} a ${bloqueo.horaFin}`}
                          >
                            <strong>Bloqueado · {bloqueo.hora} a {bloqueo.horaFin}</strong>
                            {bloqueo.motivo && <span>{bloqueo.motivo}</span>}
                          </button>
                        );
                      })}

                    {turnosDelDia
                      .filter((t) => t.esteticistaId === esteticista.id)
                      .map((turno) => {
                        const inicio = aMinutos(turno.hora);
                        // Si el turno pasa de medianoche, acá se dibuja solo hasta las 24:00
                        const duracionVisible = Math.min(turno.duracionMin, MINUTOS_DEL_DIA - inicio);
                        return (
                          <button
                            key={turno.id}
                            type="button"
                            className={`agenda-turno ${claseEstado(turno.estado)}${
                              panel?.tipo === 'detalle' && panel.id === turno.id ? ' seleccionado' : ''
                            }`}
                            style={{
                              top: inicio * PX_POR_MINUTO,
                              height: Math.max(duracionVisible * PX_POR_MINUTO - 2, 20),
                            }}
                            onClick={() => {
                              setMensajeOk('');
                              setPanel({ tipo: 'detalle', id: turno.id });
                            }}
                          >
                            <strong>{turno.hora} · {turno.clienteNombre}</strong>
                            <span>{turno.servicioNombre} · {textoEstado(turno.estado)}</span>
                          </button>
                        );
                      })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <aside className="agenda-panel">
          {panel === null && (
            <p>
              {esAdmin
                ? 'Elegí un horario libre para agendar, un turno o un horario bloqueado para ver su información, o bloqueá un horario.'
                : 'Elegí un turno o un horario bloqueado para ver su información, o bloqueá un horario.'}
            </p>
          )}

          {esAdmin && panel?.tipo === 'nuevo' && (
            <TurnoFormulario
              key={`${fecha}-${panel.hora}-${panel.esteticistaId}`}
              fecha={fecha}
              horaInicial={panel.hora}
              esteticistaInicial={panel.esteticistaId}
              servicios={servicios}
              turnos={turnos}
              bloqueos={bloqueos}
              alGuardar={alGuardarTurno}
              alCancelar={() => setPanel(null)}
            />
          )}

          {panel?.tipo === 'bloquear' && (
            <BloqueoFormulario
              key={`bloqueo-${fecha}-${panel.hora}-${panel.esteticistaId}`}
              esAdmin={esAdmin}
              fecha={fecha}
              horaInicial={panel.hora}
              esteticistas={columnas}
              esteticistaInicial={panel.esteticistaId}
              turnosDelDia={turnosDelDia}
              alGuardar={alGuardarBloqueo}
              alCancelar={() => setPanel(null)}
            />
          )}

          {bloqueoSeleccionado && (
            <BloqueoDetalle
              key={bloqueoSeleccionado.id}
              bloqueo={bloqueoSeleccionado}
              alCambiar={alQuitarBloqueo}
              alCerrar={() => setPanel(null)}
            />
          )}

          {turnoSeleccionado && (
            <TurnoDetalle
              key={turnoSeleccionado.id}
              turno={turnoSeleccionado}
              esAdmin={esAdmin}
              servicios={servicios}
              alModificar={alModificarTurno}
              alCambiar={() => setRecarga((n) => n + 1)}
              alCerrar={() => setPanel(null)}
            />
          )}
        </aside>
      </div>
    </main>
  );
}