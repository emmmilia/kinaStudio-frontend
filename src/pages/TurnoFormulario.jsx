import { useEffect, useState } from 'react';
import { listarBloqueos } from '../api/bloqueos';
import { listarClientes } from '../api/clientes';
import {
  HORA_LIMITE,
  HORA_LIMITE_MINUTOS,
  aMinutos,
  crearTurno,
  esteticistasLibres,
  listarTurnos,
} from '../api/turnos';

function soloDigitos(texto) {
  return texto.replace(/\D/g, '');
}

/**
 * Busca entre los clientes registrados al que tenga ese teléfono. Compara los últimos 8 dígitos
 * para que 099 123 456 y +598 99 123 456 cuenten como el mismo. Es solo una ayuda: el que
 * decide si la clienta existe es el back.
  */
function buscarPorTelefono(clientes, telefono) {
  const digitos = soloDigitos(telefono);
  if (digitos.length < 8) return undefined;
  return clientes.find((c) => c.telefono && soloDigitos(c.telefono).slice(-8) === digitos.slice(-8));
}

/**
 * Formulario para agendar un turno. No hace falta que la clienta exista: se piden sus datos de
 * contacto y el back la crea si es nueva. Solo ofrece las esteticistas habilitadas para el
 * servicio que están libres en ese horario (sin turnos ni horarios bloqueados), y avisa si el turno terminaría después de las 23:00.
 * alGuardar recibe la fecha del turno creado.
  */
export default function TurnoFormulario({
  fecha,
  horaInicial,
  esteticistaInicial,
  servicios,
  turnos,
  bloqueos = [],
  alGuardar,
  alCancelar,
}) {
  const [clientes, setClientes] = useState([]);
  const [campos, setCampos] = useState({
    nombreCliente: '',
    telefonoCliente: '',
    mailCliente: '',
    servicioId: servicios[0] ? String(servicios[0].id) : '',
    fecha,
    hora: horaInicial,
    duracionMin: servicios[0] ? String(servicios[0].tiempoEstimado) : '60',
    precioFinal: servicios[0] ? String(servicios[0].precioBase) : '',
  });
  // Esteticista elegida (o la columna donde se hizo clic); si ya no está libre se usa la primera libre
  const [esteticistaElegida, setEsteticistaElegida] = useState(esteticistaInicial ?? null);
  const [enviando, setEnviando] = useState(false);
  const [mensajeError, setMensajeError] = useState('');
  // Turnos y horarios bloqueados de la fecha elegida en el formulario, para ofrecer solo esteticistas libres.
  // Arranca con los del día que se ve en la agenda; si se elige otra fecha se piden al back.
  const [ocupadoDeLaFecha, setOcupadoDeLaFecha] = useState({ fecha, turnos, bloqueos });

  useEffect(() => {
    if (!campos.fecha || campos.fecha === ocupadoDeLaFecha.fecha) return undefined;
    let activo = true;
    Promise.all([listarTurnos(campos.fecha, campos.fecha), listarBloqueos(campos.fecha, campos.fecha)])
      .then(([listaTurnos, listaBloqueos]) => {
        if (activo) setOcupadoDeLaFecha({ fecha: campos.fecha, turnos: listaTurnos, bloqueos: listaBloqueos });
      })
      .catch(() => {});
    return () => {
      activo = false;
    };
  }, [campos.fecha, ocupadoDeLaFecha.fecha]);

  // Los clientes solo sirven para avisar que la clienta ya existe; si no se pueden cargar, no pasa nada
  useEffect(() => {
    let activo = true;
    listarClientes()
      .then((lista) => {
        if (activo) setClientes(lista ?? []);
      })
      .catch(() => {});
    return () => {
      activo = false;
    };
  }, []);

  const servicio = servicios.find((s) => String(s.id) === campos.servicioId);
  const duracionMin = Number(campos.duracionMin);
  const mismaFecha = ocupadoDeLaFecha.fecha === campos.fecha;
  const turnosParaElegir = mismaFecha ? ocupadoDeLaFecha.turnos : [];
  const bloqueosParaElegir = mismaFecha ? ocupadoDeLaFecha.bloqueos : [];
  const libres =
    servicio && campos.fecha && campos.hora && duracionMin > 0
      ? esteticistasLibres({ servicio, turnos: turnosParaElegir, bloqueos: bloqueosParaElegir, fecha: campos.fecha, hora: campos.hora, duracionMin })
      : [];
  const terminaTarde = Boolean(campos.hora) && duracionMin > 0 && aMinutos(campos.hora) + duracionMin > HORA_LIMITE_MINUTOS;
  const esteticista = libres.find((e) => e.id === esteticistaElegida) ?? libres[0];
  const clienteExistente = buscarPorTelefono(clientes, campos.telefonoCliente);

  function alCambiar(evento) {
    const { name, value } = evento.target;
    setCampos((anteriores) => ({ ...anteriores, [name]: value }));
  }

  // Si el teléfono ya es de una clienta registrada se completan sus datos
  function alCambiarTelefono(evento) {
    const telefonoCliente = evento.target.value;
    const existente = buscarPorTelefono(clientes, telefonoCliente);
    setCampos((anteriores) => ({
      ...anteriores,
      telefonoCliente,
      ...(existente && {
        nombreCliente: existente.nombreCompleto,
        mailCliente: existente.email || anteriores.mailCliente,
      }),
    }));
  }

  // Al elegir un servicio se propone su duración, que se puede cambiar
  function alCambiarServicio(evento) {
    const elegido = servicios.find((s) => String(s.id) === evento.target.value);
    setCampos((anteriores) => ({
    ...anteriores,
    servicioId: evento.target.value,
    duracionMin: String(elegido.tiempoEstimado),
    precioFinal: String(elegido.precioBase),
  }));
  }

  async function alEnviar(evento) {
    evento.preventDefault();
    setMensajeError('');

    if (!Number.isInteger(duracionMin) || duracionMin < 1) {
      setMensajeError('La duración tiene que ser un número entero de minutos, mayor a 0.');
      return;
    }
    if (terminaTarde) {
      setMensajeError(`El turno tiene que terminar a las ${HORA_LIMITE} como máximo.`);
      return;
    }
    if (!esteticista) {
      setMensajeError('No hay ninguna esteticista libre para ese servicio en ese horario.');
      return;
    }

    setEnviando(true);
    try {
      await crearTurno({
        idServicio: servicio.id,
        idEsteticista: esteticista.id,
        fecha: campos.fecha,
        hora: campos.hora,
        duracionMin,
        precioFinal: campos.precioFinal,
        nombreCliente: campos.nombreCliente.trim(),
        telefonoCliente: campos.telefonoCliente.trim(),
        mailCliente: campos.mailCliente.trim(),
      });
      alGuardar(campos.fecha);
    } catch (error) {
      setMensajeError(error instanceof Error ? error.message : 'Ocurrió un error inesperado.');
      setEnviando(false);
    }
  }

  if (servicios.length === 0) {
    return (
      <section>
        <h2>Nuevo turno</h2>
        <p>No hay servicios cargados, así que todavía no se pueden agendar turnos.</p>
        <button type="button" className="boton-secundario" onClick={alCancelar}>
          Cerrar
        </button>
      </section>
    );
  }

  return (
    <form className="turno-formulario" onSubmit={alEnviar}>
      <h2>Nuevo turno</h2>

      <label htmlFor="telefonoCliente">Teléfono</label>
      <input
        id="telefonoCliente"
        name="telefonoCliente"
        type="tel"
        value={campos.telefonoCliente}
        onChange={alCambiarTelefono}
        required
      />
      {clienteExistente && (
        <p className="agenda-aviso">
          Clienta registrada: {clienteExistente.nombreCompleto}. El turno queda a su nombre.
        </p>
      )}

      <label htmlFor="nombreCliente">Nombre</label>
      <input
        id="nombreCliente"
        name="nombreCliente"
        type="text"
        value={campos.nombreCliente}
        onChange={alCambiar}
        maxLength={100}
        required
      />

      <label htmlFor="mailCliente">Mail</label>
      <input
        id="mailCliente"
        name="mailCliente"
        type="email"
        value={campos.mailCliente}
        onChange={alCambiar}
        maxLength={254}
        required
      />

      <label htmlFor="servicioId">Servicio</label>
      <select id="servicioId" name="servicioId" value={campos.servicioId} onChange={alCambiarServicio} required>
        {servicios.map((s) => (
          <option key={s.id} value={s.id}>{s.nombre}</option>
        ))}
      </select>

      <label htmlFor="fecha">Fecha</label>
      <input id="fecha" name="fecha" type="date" value={campos.fecha} onChange={alCambiar} required />

      <label htmlFor="hora">Hora</label>
      <input id="hora" name="hora" type="time" value={campos.hora} onChange={alCambiar} required />

      <label htmlFor="duracionMin">Duración (minutos)</label>
      <input
        id="duracionMin"
        name="duracionMin"
        type="number"
        min="1"
        step="1"
        value={campos.duracionMin}
        onChange={alCambiar}
        required
      />

      <label htmlFor="precioFinal">Precio final</label>
      <input
        id="precioFinal"
        name="precioFinal"
        type="number"
        value={campos.precioFinal}
        onChange={alCambiar}
        required
      />

      {terminaTarde && (
        <p className="mensaje mensaje-error" role="alert">
          El turno tiene que terminar a las {HORA_LIMITE} como máximo. Probá con una hora más temprana o una duración menor.
        </p>
      )}

      <label htmlFor="esteticistaId">Esteticista</label>
      {libres.length === 0 ? (
        <p className="mensaje mensaje-error" role="alert">
          No hay ninguna esteticista libre que haga este servicio en ese horario (con turnos o bloqueado). Probá con otra hora o día.
        </p>
      ) : (
        <select
          id="esteticistaId"
          name="esteticistaId"
          value={esteticista.id}
          onChange={(evento) => setEsteticistaElegida(Number(evento.target.value))}
        >
          {libres.map((e) => (
            <option key={e.id} value={e.id}>{e.nombreCompleto}</option>
          ))}
        </select>
      )}

      {mensajeError && <p className="mensaje mensaje-error" role="alert">{mensajeError}</p>}

      <div className="agenda-acciones">
        <button type="submit" className="boton-principal" disabled={enviando || !esteticista || terminaTarde}>
          {enviando ? 'Agendando…' : 'Agendar turno'}
        </button>
        <button type="button" className="boton-secundario" onClick={alCancelar}>
          Cancelar
        </button>
      </div>
    </form>
  );
}