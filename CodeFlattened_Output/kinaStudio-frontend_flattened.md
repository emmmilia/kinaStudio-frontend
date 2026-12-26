Repository Summary:
Files analyzed: 66
Directories scanned: 705
Total size: 181.41 KB (185764 bytes)
Estimated tokens: 46441
Processing time: 2.77 seconds


## Table of Contents

- [Project Summary](#project-summary)
- [Directory Structure](#directory-structure)
- [Files Content](#files-content)
  - Files By Category:
    - Configuration (3 files):
      - [.gitignore](#_gitignore) - 313 bytes
      - [package.json](#package_json) - 679 bytes
      - [vite.config.js](#vite_config_js) - 161 bytes
    - Documentation (2 files):
      - [CONVENCIONES.md](#CONVENCIONES_md) - 3.0 KB
      - [README.md](#README_md) - 3.4 KB
    - JavaScript/TypeScript (49 files):
      - [acceso.js](#acceso_js) - 1.4 KB
      - [Agenda.jsx](#Agenda_jsx) - 14.8 KB
      - [App.jsx](#App_jsx) - 7.4 KB
      - [BarraSegmentada.jsx](#BarraSegmentada_jsx) - 1.2 KB
      - [BarrasHorizontales.jsx](#BarrasHorizontales_jsx) - 1.1 KB
      - [BloqueoDetalle.jsx](#BloqueoDetalle_jsx) - 1.7 KB
      - [BloqueoFormulario.jsx](#BloqueoFormulario_jsx) - 5.3 KB
      - [bloqueos.js](#bloqueos_js) - 2.2 KB
      - [cliente.js](#cliente_js) - 3.0 KB
      - [clientes.js](#clientes_js) - 1.8 KB
      - [and 39 more JavaScript/TypeScript files...]
    - Web (12 files):
      - [Agenda.css](#Agenda_css) - 6.1 KB
      - [App.css](#App_css) - 933 bytes
      - [Clientes.css](#Clientes_css) - 2.6 KB
      - [index.css](#index_css) - 117 bytes
      - [index.html](#index_html) - 371 bytes
      - [Login.css](#Login_css) - 1021 bytes
      - [Materiales.css](#Materiales_css) - 2.9 KB
      - [MenuLateral.css](#MenuLateral_css) - 1.6 KB
      - [Panel.css](#Panel_css) - 3.6 KB
      - [PanelAdmin.css](#PanelAdmin_css) - 94 bytes
      - [and 2 more Web files...]
- [Architecture and Relationships](#architecture-and-relationships)
  - [File Dependencies](#file-dependencies)
  - [Class Relationships](#class-relationships)
  - [Component Interactions](#component-interactions)

## Project Summary <a id="project-summary"></a>

# Project Digest: kinaStudio-frontend
Generated on: Sat Dec 26 2026 18:53:51 GMT-0300 (Uruguay Standard Time)
Source: c:\Users\emili\Documents\GitHub\kinaStudio-frontend
Project Directory: c:\Users\emili\Documents\GitHub\kinaStudio-frontend

# Directory Structure
[DIR] .
  [DIR] .git
  [DIR] .github
    [DIR] workflows
  [FILE] .gitignore
  [DIR] .vscode
  [DIR] CodeFlattened_Output
  [FILE] CONVENCIONES.md
  [FILE] eslint.config.js
  [FILE] index.html
  [FILE] package.json
  [DIR] public
  [FILE] README.md
  [DIR] src
    [DIR] api
      [FILE] acceso.js
      [FILE] bloqueos.js
      [FILE] cliente.js
      [FILE] clientes.js
      [FILE] esteticistas.js
      [FILE] listas.js
      [FILE] material.js
      [FILE] pagos.js
      [FILE] resumen.js
      [FILE] servicio.js
      [FILE] turnos.js
    [FILE] App.css
    [FILE] App.jsx
    [DIR] assets
    [DIR] components
      [FILE] BarraSegmentada.jsx
      [FILE] BarrasHorizontales.jsx
      [FILE] Logo.jsx
      [FILE] MensajeCarga.jsx
      [FILE] MenuLateral.css
      [FILE] MenuLateral.jsx
      [FILE] Panel.css
      [FILE] Seccion.jsx
      [FILE] TarjetaDato.jsx
      [FILE] TarjetaHoy.jsx
    [DIR] hooks
      [FILE] useCarga.js
    [FILE] index.css
    [FILE] main.jsx
    [DIR] pages
      [FILE] Agenda.css
      [FILE] Agenda.jsx
      [FILE] BloqueoDetalle.jsx
      [FILE] BloqueoFormulario.jsx
      [FILE] Clientes.css
      [FILE] Clientes.jsx
      [FILE] DetalleCliente.jsx
      [FILE] estados.js
      [FILE] fechas.js
      [FILE] FormularioCliente.jsx
      [FILE] ListaClientes.jsx
      [FILE] Login.css
      [FILE] Login.jsx
      [FILE] Materiales.css
      [FILE] Materiales.jsx
      [FILE] MaterialFormulario.jsx
      [FILE] MaterialRuta.jsx
      [FILE] ModificarCliente.jsx
      [FILE] PanelAdmin.css
      [FILE] PanelAdmin.jsx
      [FILE] PanelEsteticista.jsx
      [FILE] Perfil.css
      [FILE] Perfil.jsx
      [FILE] RegistroCliente.jsx
      [FILE] RegistroEsteticista.css
      [FILE] RegistroEsteticista.jsx
      [FILE] resumenDeHoy.js
      [FILE] resumenDelMes.js
      [FILE] ServicioFormulario.jsx
      [FILE] ServicioRuta.jsx
      [FILE] Servicios.jsx
      [FILE] TurnoDetalle.jsx
      [FILE] TurnoFormulario.jsx
  [FILE] vite.config.js

# Files Content

## src\pages\PanelAdmin.jsx <a id="PanelAdmin_jsx"></a> 🔄 **[RECENTLY MODIFIED]**

### Dependencies

- `react-router-dom`
- `../api/material`
- `../api/resumen`
- `../api/turnos`
- `../components/BarraSegmentada`
- `../components/BarrasHorizontales`
- `../components/MensajeCarga`
- `../components/Seccion`
- `../components/TarjetaDato`
- `../components/TarjetaHoy`
- `../hooks/useCarga`
- `./Agenda`
- `./fechas`
- `./resumenDeHoy`
- `../components/Panel.css`

import { Link } from 'react-router-dom';
import { listarMateriales } from '../api/material';
import { obtenerResumenDelMes } from '../api/resumen';
import { listarTurnos } from '../api/turnos';
import BarraSegmentada from '../components/BarraSegmentada';
import BarrasHorizontales from '../components/BarrasHorizontales';
import MensajeCarga from '../components/MensajeCarga';
import Seccion from '../components/Seccion';
import TarjetaDato from '../components/TarjetaDato';
import TarjetaHoy from '../components/TarjetaHoy';
import { useCarga } from '../hooks/useCarga';
import '../components/Panel.css';
import Agenda from './Agenda';
import { hoy, sumarDias } from './fechas';
import { contarSinConfirmar } from './resumenDeHoy';

const formatoPlata = new Intl.NumberFormat('es-UY', {
  style: 'currency',
  currency: 'UYU',
  maximumFractionDigits: 0,
});

//Colores de los tramos del gráfico de métodos de pago (el valor va también escrito en la leyenda)
const COLORES_METODO = ['#8a4fff', '#2f9e8f', '#e0a030', '#6b6b80'];

//Días hacia adelante que se miran para avisar de turnos sin confirmar
const DIAS_SIN_CONFIRMAR = 7;

//Funciones estables para useCarga (definidas fuera del componente)
function cargarTurnos() {
  const desde = hoy();
  return listarTurnos(desde, sumarDias(desde, DIAS_SIN_CONFIRMAR));
}

function cargarMaterialesBajoUmbral() {
  return listarMateriales().then((lista) => lista.filter((m) => m.stock <= m.umbralMinimo).length);
}

function FilaAtencion({ texto, valor, enlace }) {
  return (
    <li>
      <span className="atencion-texto">{texto}</span>
      <span className="atencion-valor">{valor}</span>
      {enlace ? <Link to={enlace}>Ver</Link> : <span className="atencion-sin-enlace">Próximamente</span>}
    </li>
  );
}

function RequiereAtencion({ pendientes, turnos }) {
  const { datos: materialesBajos } = useCarga(cargarMaterialesBajoUmbral);

  return (
    <ul className="atencion">
      <FilaAtencion
        texto={`Turnos sin confirmar en los próximos ${DIAS_SIN_CONFIRMAR} días`}
        valor={turnos === null ? '…' : contarSinConfirmar(turnos)}
        enlace="/agenda"
      />
      <FilaAtencion texto="Pagos atrasados de clientas" valor={formatoPlata.format(pendientes.pagosAtrasados)} />
      <FilaAtencion
        texto="Materiales bajo el umbral mínimo"
        valor={materialesBajos === null ? '…' : materialesBajos}
        enlace="/materiales"
      />
      <FilaAtencion texto="Sueldos pendientes de pago del período" valor={formatoPlata.format(pendientes.sueldosPendientes)} />
    </ul>
  );
}

function compararConMesAnterior(mes) {
  const diferencia = mes.serviciosRealizados - mes.serviciosRealizadosMesAnterior;
  if (diferencia === 0) return 'Igual que el mes pasado';
  return `${diferencia > 0 ? '+' : ''}${diferencia} que el mes pasado`;
}

function ResumenDelMes({ resumen }) {
  const { mes } = resumen;
  return (
    <>
      <div className="panel-grilla">
        <TarjetaDato titulo="Ingresos" valor={formatoPlata.format(mes.ingresos)} />
        <TarjetaDato titulo="Egresos" valor={formatoPlata.format(mes.egresos)} />
        <TarjetaDato titulo="Balance de caja" valor={formatoPlata.format(mes.ingresos - mes.egresos)} />
        <TarjetaDato titulo="Saldo acumulado total" valor={formatoPlata.format(mes.saldoAcumulado)} />
        <TarjetaDato titulo="Servicios realizados" valor={mes.serviciosRealizados} detalle={compararConMesAnterior(mes)} />
      </div>

      <div className="panel-grilla-ancha" style={{ marginTop: '0.9rem' }}>
        <BarrasHorizontales
          titulo="Ingresos por esteticista"
          elementos={resumen.ingresosPorEsteticista}
          formatoValor={(n) => formatoPlata.format(n)}
        />
        <BarrasHorizontales titulo="Servicios más pedidos" elementos={resumen.serviciosMasPedidos} />
      </div>

      <div style={{ marginTop: '0.9rem' }}>
        <BarraSegmentada
          titulo="Ingresos por método de pago"
          tramos={resumen.ingresosPorMetodo.map((m, i) => ({ ...m, color: COLORES_METODO[i % COLORES_METODO.length] }))}
          formatoValor={(n) => formatoPlata.format(n)}
        />
      </div>
    </>
  );
}

// Panel del administrador: lo de hoy, lo que requiere atención, el resumen del mes y la agenda de todas.
// Turnos y materiales vienen del back; caja, pagos y sueldos son datos de ejemplo (ver api/resumen.js).
export default function PanelAdmin() {
  const { datos: resumen, error } = useCarga(obtenerResumenDelMes);
  // Se piden una sola vez y se reparten entre "Hoy" y "Requiere atención"
  const { datos: turnos, error: errorTurnos } = useCarga(cargarTurnos);

  return (
    <>
      <main className="panel-contenedor">
        <h1>Panel de gestión</h1>

        <Seccion titulo="Hoy">
          <TarjetaHoy turnos={turnos} error={errorTurnos} />
        </Seccion>

        {resumen === null ? (
          <MensajeCarga datos={resumen} error={error} />
        ) : (
          <>
            <Seccion titulo="Requiere atención">
              <RequiereAtencion pendientes={resumen.pendientes} turnos={turnos} />
            </Seccion>
            <Seccion titulo="Este mes">
              <ResumenDelMes resumen={resumen} />
            </Seccion>
          </>
        )}
      </main>
    </>
  );
}

## src\api\acceso.js <a id="acceso_js"></a>

### Dependencies

- `./cliente`

import { getJson, postFormulario } from './cliente';

// inicia sesión y lanza el error del back si los datos están mal
export function iniciarSesion(nombreUsuario, password) {
  return postFormulario('/acceso/login', { nombreUsuario, password });
}

// cierra sesión
export function cerrarSesion() {
  return postFormulario('/acceso/logout', {});
}

export function obtenerSesion() {
  return getJson('/acceso/yo');
}

export function restablecerPassword(token, passwordNueva) {
  return postFormulario('/acceso/restablecerPassword', { token, passwordNueva });
}

export function recuperarPassword(email) {
  return postFormulario('/acceso/recuperarPassword', { email });
}

/**
 * Registra una esteticista, solo puede hacerlo un admin.
 *
 * @param {{ email: string, nombreUsuario: string, password: string, nombreCompleto: string }} datos
 */
export function registrarEsteticista(datos) {
  return postFormulario('/acceso/registroEsteticista', datos);
}

export function cambiarPassword(passwordActual, passwordNueva) {
  return postFormulario('/acceso/cambiarPassword', { passwordActual, passwordNueva });
}

/**
 * Modifica los datos del usuario con sesión iniciada.
 *
 * @param {{ email: string, nombreCompleto: string, comentario: string }} datos
 */
export function modificarPerfil(datos) {
  return postFormulario('/acceso/perfil', datos);
}

export function obtenerPerfil() {
  return getJson('/acceso/perfil');
}


## package.json <a id="package_json"></a>

{
  "name": "kinastudio-frontend",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.3.1",
    "react-dom": "^19.3.1",
    "react-router-dom": "^7.18.7"
  },
  "devDependencies": {
    "@eslint/js": "^10.0.1",
    "@types/react": "^19.3.0",
    "@types/react-dom": "^19.3.0",
    "@vitejs/plugin-react": "^6.1.2",
    "eslint": "^10.14.0",
    "eslint-plugin-react-hooks": "^7.1.1",
    "eslint-plugin-react-refresh": "^0.5.7",
    "globals": "^17.13.0",
    "vite": "^8.3.6"
  }
}

## .gitignore <a id="gitignore"></a>

# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

node_modules
dist
dist-ssr
*.local

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?

.env
.env.local
!.env.production
## src\components\BarraSegmentada.jsx <a id="BarraSegmentada_jsx"></a>

### Dependencies

- `./Panel.css`

import './Panel.css';

/**
 * Tarjeta con una barra dividida en tramos y una leyenda con el valor de cada uno.
 * La leyenda lleva los números, así que el color no es lo único que distingue cada tramo.
 *
 * @param {{ titulo: string, tramos: Array<{ nombre: string, valor: number, color: string }>, formatoValor?: (n: number) => string }} props
 */
export default function BarraSegmentada({ titulo, tramos, formatoValor = String }) {
  const total = tramos.reduce((suma, t) => suma + t.valor, 0);

  return (
    <div className="panel-tarjeta">
      <h3>{titulo}</h3>
      {total === 0 ? (
        <p className="dato-detalle">Todavía no hay datos.</p>
      ) : (
        <>
          <div className="segmentada" aria-hidden="true">
            {tramos.map((t) => (
              <span key={t.nombre} style={{ width: `${(t.valor / total) * 100}%`, background: t.color }} />
            ))}
          </div>
          <ul className="leyenda">
            {tramos.map((t) => (
              <li key={t.nombre}>
                <i style={{ background: t.color }} aria-hidden="true" />
                {t.nombre} {formatoValor(t.valor)}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

## src\pages\PanelAdmin.css <a id="PanelAdmin_css"></a> 🔄 **[RECENTLY MODIFIED]**

.panel-admin {
  max-width: 1000px;
  margin: 2rem auto 0;
  padding: 0 1rem 3rem;

}


## src\pages\Agenda.jsx <a id="Agenda_jsx"></a>

### Dependencies

- `react`
- `../api/bloqueos`
- `../api/esteticistas`
- `../api/servicio`
- `../api/turnos`
- `./estados`
- `./fechas`
- `./BloqueoDetalle`
- `./BloqueoFormulario`
- `./TurnoDetalle`
- `./TurnoFormulario`
- `./Agenda.css`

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
 * /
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
              key={turnoSeleccionado.id}      // línea nueva
              turno={turnoSeleccionado}
              esAdmin={esAdmin}               // antes: puedeCancelar={esAdmin}
              alCambiar={() => setRecarga((n) => n + 1)}
              alCerrar={() => setPanel(null)}
            />
          )}
        </aside>
      </div>
    </main>
  );
}
## src\App.jsx <a id="App_jsx"></a>

### Dependencies

- `react`
- `./api/acceso`
- `./pages/Agenda`
- `./pages/Clientes`
- `./pages/ListaClientes`
- `./pages/ModificarCliente`
- `./pages/RegistroCliente`
- `./pages/Login`
- `./pages/Materiales`
- `./pages/MaterialRuta`
- `./pages/Servicios`
- `./pages/ServicioRuta`
- `./pages/PanelAdmin`
- `./pages/PanelEsteticista`
- `./pages/Perfil`
- `./pages/RecuperarPassword`
- `./pages/RegistroEsteticista`
- `./pages/RestablecerPassword`
- `./components/Logo`
- `./components/MenuLateral`
- `./pages/DetalleCliente`
- `./App.css`

import { useCallback, useEffect, useState } from 'react';
import {
  Link,
  Navigate,
  NavLink,
  Outlet,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useSearchParams,
} from 'react-router-dom';
import { cerrarSesion, obtenerSesion } from './api/acceso';
import Agenda from './pages/Agenda';
import Clientes from './pages/Clientes';
import ListaClientes from './pages/ListaClientes';
import ModificarCliente from './pages/ModificarCliente';
import RegistroCliente from './pages/RegistroCliente';
import Login from './pages/Login';
import Materiales from './pages/Materiales';
import MaterialRuta from './pages/MaterialRuta';
import Servicios from './pages/Servicios';
import ServicioRuta from './pages/ServicioRuta';
import PanelAdmin from './pages/PanelAdmin';
import PanelEsteticista from './pages/PanelEsteticista';
import Perfil from './pages/Perfil';
import RecuperarPassword from './pages/RecuperarPassword';
import RegistroEsteticista from './pages/RegistroEsteticista';
import RestablecerPassword from './pages/RestablecerPassword';
import Logo from './components/Logo';
import MenuLateral from './components/MenuLateral';
import './App.css';
import DetalleCliente from './pages/DetalleCliente';

/*
Ruta del enlace del mail de recuperación: /restablecer?token=...
 El token se guarda en el estado y se saca de la barra de direcciones para que no quede en el historial.
 */
function RutaRestablecer() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [token] = useState(() => params.get('token') ?? '');

  useEffect(() => {
    if (params.has('token')) navigate('/restablecer', { replace: true });
  }, [params, navigate]);

  if (!token) return <Navigate to="/login" replace />;
  return <RestablecerPassword token={token} alTerminar={() => navigate('/login', { replace: true })} />;
}

function RutaRecuperar() {
  const navigate = useNavigate();
  return <RecuperarPassword alVolver={() => navigate('/login')} />;
}

//Cualquier ruta sin sesión: si trae ?token= (enlace del mail) va a restablecer, si no al login
function RedirigirSinSesion() {
  const location = useLocation();
  const token = new URLSearchParams(location.search).get('token');
  if (token) {
    return <Navigate to={`/restablecer?token=${encodeURIComponent(token)}`} replace />;
  }
  return <Navigate to="/login" replace state={{ from: location }} />;
}

//Pantallas para administradior
function SoloAdmin({ esAdmin }) {
  return esAdmin ? <Outlet /> : <Navigate to="/" replace />;
}

//Después de iniciar sesión vuelve a la página que se quería abrir o al inicio
function IrAlDestino() {
  const location = useLocation();
  const from = location.state?.from;
  const destino = from ? `${from.pathname}${from.search}` : '/';
  return <Navigate to={destino} replace />;
}


function Estructura({ sesion, esAdmin, alCerrarSesion }) {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const cerrarMenu = useCallback(() => setMenuAbierto(false), []);

  const enlaces = [
    { to: '/panel', texto: 'Panel' },
    { to: '/agenda', texto: 'Agenda' },
    { to: '/perfil', texto: 'Mi perfil' },
    ...(esAdmin
      ? [
          { to: '/clientes', texto: 'Clientes' },
          { to: '/materiales', texto: 'Materiales' },
          { to: '/servicios', texto: 'Servicios' },
          { to: '/esteticistas/nueva', texto: 'Registrar esteticista' },
        ]
      : []),
  ];

  return (
    <>
      <header className="barra-sesion">
        <div className="barra-izquierda">
          <button
            type="button"
            className="boton-hamburguesa"
            aria-label="Abrir menú"
            aria-haspopup="dialog"
            aria-expanded={menuAbierto}
            onClick={() => setMenuAbierto(true)}
          >
            ☰
          </button>
          <Link to="/panel" className="logo-barra" aria-label="Ir al panel">
            <Logo />
          </Link>
        </div>
        <div className="usuario">
          <span>
            {sesion.nombreUsuario} ({sesion.rol.toLowerCase()})
          </span>
          <button type="button" onClick={alCerrarSesion}>
            Cerrar sesión
          </button>
        </div>
      </header>
      <MenuLateral abierto={menuAbierto} alCerrar={cerrarMenu} enlaces={enlaces} />
      <Outlet />
    </>
  );
}

function NoEncontrada() {
  return (
    <main className="contenido">
      <h1>Página no encontrada</h1>
      <NavLink to="/">Volver al inicio</NavLink>
    </main>
  );
}

export default function App() {
  //undefined = todavía consultando al back, null = sin sesión, objeto = usuario con sesión
  const [sesion, setSesion] = useState(undefined);
  const navigate = useNavigate();

  //Al abrir o recargar la página se pregunta si ya hay una sesión iniciada
  useEffect(() => {
    let activo = true;
    obtenerSesion()
      .then((datos) => {
        if (activo) setSesion(datos);
      })
      .catch(() => {
        if (activo) setSesion(null);
      });
    return () => {
      activo = false;
    };
  }, []);

  async function alCerrarSesion() {
    try {
      await cerrarSesion();
    } catch {
      // Aunque falle el aviso al back, se vuelve a la pantalla de login
    }
    navigate('/login', { replace: true });
    setSesion(null);
  }

  if (sesion === undefined) {
    return <p className="cargando">Cargando…</p>;
  }

  if (sesion === null) {
    return (
      <Routes>
        <Route
          path="/login"
          element={<Login alIniciarSesion={setSesion} alOlvidarPassword={() => navigate('/recuperar')} />}
        />
        <Route path="/recuperar" element={<RutaRecuperar />} />
        <Route path="/restablecer" element={<RutaRestablecer />} />
        <Route path="*" element={<RedirigirSinSesion />} />
      </Routes>
    );
  }

  const esAdmin = sesion.rol === 'ADMINISTRADOR';

  return (
    <Routes>
      <Route element={<Estructura sesion={sesion} esAdmin={esAdmin} alCerrarSesion={alCerrarSesion} />}>
        <Route index element={<Navigate to="/panel" replace />} />
        <Route path="panel" element={esAdmin ? <PanelAdmin /> : <PanelEsteticista />} />
        <Route path="agenda" element={<Agenda esAdmin={esAdmin} />} />
        <Route path="perfil" element={<Perfil nombreUsuario={sesion.nombreUsuario} />} />

        <Route element={<SoloAdmin esAdmin={esAdmin} />}>
          <Route path="clientes" element={<Clientes />}>
            <Route index element={<ListaClientes />} />
            <Route path="nuevo" element={<RegistroCliente />} />
            <Route path=":id" element={<DetalleCliente />} />
            <Route path=":id/editar" element={<ModificarCliente />} />
          </Route>
          <Route path="materiales" element={<Materiales />} />
          <Route path="materiales/nuevo" element={<MaterialRuta />} />
          <Route path="materiales/:id/editar" element={<MaterialRuta />} />
          <Route path="servicios" element={<Servicios />} />
          <Route path="servicios/nuevo" element={<ServicioRuta />} />
          <Route path="servicios/:id/editar" element={<ServicioRuta />} />
          <Route path="esteticistas/nueva" element={<RegistroEsteticista />} />
        </Route>

        <Route path="login" element={<IrAlDestino />} />
        <Route path="recuperar" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  );
}

## vite.config.js <a id="vite_config_js"></a>

### Dependencies

- `@vitejs/plugin-react`
- `vite`

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})

## README.md <a id="README_md"></a>

# Kina Studio — Front-end

Interfaz web de Kina Studio, un sistema de gestión para un estudio de estética (agenda de turnos, clientas, pagos y señas, comisiones, stock y reportes).

Proyecto final de la carrera Analista Programador, Universidad ORT Uruguay.

Este repositorio contiene **solo el front-end**. El back-end (API REST) está en [kinaStudio-springboot](https://github.com/emmmilia/kinaStudio-springboot).

## Equipo

- Emilia García
- Alina Reyes

## Tecnologías

| Qué | Tecnología |
|---|---|
| Framework | React (JavaScript) |
| Empaquetador | Vite |
| Calidad de código | ESLint |
| Integración continua | GitHub Actions (lint y build en cada Pull Request) |
| Back-end | API REST en Java / Spring Boot (otro repositorio) |

## Cómo levantar el proyecto

### Requisitos

- Node.js 20.19 o superior (se recomienda la versión LTS)
- Git

### Pasos

```powershell
git clone https://github.com/emmmilia/kinaStudio-frontend.git
cd kinaStudio-frontend
npm install
Copy-Item .env.example .env
npm run dev
```

La aplicación queda en `http://localhost:5173`.

Para que muestre datos reales, el back-end tiene que estar levantado (ver el README del repositorio del back).

### Variables de entorno

Se definen en el archivo `.env`, que **no se sube al repositorio**. El archivo `.env.example` es la plantilla.

| Variable | Para qué sirve | Valor por defecto |
|---|---|---|
| `VITE_API_URL` | URL base de la API del back-end | `http://localhost:8080` |

Vite solo expone al navegador las variables que empiezan con `VITE_`. Todo lo que se ponga ahí es visible para cualquiera que abra la aplicación, así que **nunca** se guardan claves ni tokens en estas variables.

## Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Levanta el servidor de desarrollo |
| `npm run build` | Compila para producción |
| `npm run lint` | Revisa el código con ESLint |
| `npm run preview` | Sirve localmente el resultado de `build` |

Antes de abrir un Pull Request, correr `npm run lint` y `npm run build`: los dos tienen que terminar sin errores.

## Estructura

```
kinaStudio-frontend/
├── .github/workflows/   Integración continua
├── public/              Archivos estáticos
├── src/
│   ├── api/             Llamadas al back-end
│   ├── components/      Componentes reutilizables
│   ├── pages/           Una pantalla por página
│   ├── hooks/           Hooks propios
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── CONVENCIONES.md
└── package.json
```

## Conexión con el back-end

Todas las respuestas de la API tienen la misma forma: un objeto `commands` con una lista de comandos, cada uno con un `id` y un `parametro`.

```json
{ "commands": [ { "id": "nuevoUsuario", "parametro": { "...": "..." } } ] }
```

Las llamadas a la API se hacen solo desde `src/api/`, usando `VITE_API_URL` como base. Los componentes no hacen `fetch` directo.

Para que el navegador pueda llamar al back desde `localhost:5173`, el back-end tiene que habilitar CORS para ese origen (se configura junto con el login).

## Integración continua

El workflow `CI` corre en cada Pull Request y en cada push a `main`: instala dependencias, ejecuta `npm run lint` y `npm run build`. El check **Lint y build** es obligatorio para mergear.

## Cómo trabajamos

Las reglas de ramas, commits y Pull Requests están en [CONVENCIONES.md](CONVENCIONES.md).

## Estado

| Funcionalidad | Estado |
|---|---|
| Proyecto base con Vite y React | Listo |
| Registro de esteticistas (RF.01) | Pendiente |
| Login y sesión (RF.2) | Pendiente |

## src\components\BarrasHorizontales.jsx <a id="BarrasHorizontales_jsx"></a>

### Dependencies

- `./Panel.css`

import './Panel.css';

/**
 * Tarjeta con una barra por elemento; la más larga es la de mayor valor.
 *
 * @param {{ titulo: string, elementos: Array<{ nombre: string, valor: number }>, formatoValor?: (n: number) => string }} props
 */
export default function BarrasHorizontales({ titulo, elementos, formatoValor = String }) {
  const maximo = Math.max(...elementos.map((e) => e.valor), 0);

  return (
    <div className="panel-tarjeta">
      <h3>{titulo}</h3>
      {elementos.length === 0 ? (
        <p className="dato-detalle">Todavía no hay datos.</p>
      ) : (
        <ul className="barras">
          {elementos.map((e) => (
            <li key={e.nombre}>
              <span>{e.nombre}</span>
              <span className="barra-pista" aria-hidden="true">
                <span className="barra-relleno" style={{ width: `${maximo > 0 ? (e.valor / maximo) * 100 : 0}%` }} />
              </span>
              <span className="barra-valor">{formatoValor(e.valor)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

## src\api\cliente.js <a id="cliente_js"></a>

const API_URL = (import.meta.env.VITE_API_URL).replace(/\/$/, '');

//hace el fetch al back enviando la cookie de sesión, si no hay conexión lanza error
async function pedir(ruta, opciones) {
  try {
    return await fetch(`${API_URL}${ruta}`, { credential: "[REDACTED]", ...opciones });
  } catch {
    throw new Error('No se pudo conectar con el servidor. ¿Está levantado el back-end?');
  }
}

//mje de error
async function mensajeDeError(respuesta) {
  if (respuesta.status === 403) {
    return 'No tenés permiso para realizar esta acción.';
  }
  const texto = await respuesta.text();
  if (texto && !texto.trimStart().startsWith('{')) {
    return texto;
  }
  if (respuesta.status === 401) {
    return 'Tu sesión expiró. Volvé a iniciar sesión.';
  }
  return 'El servidor devolvió un error.';
}

//pide el token csrf, después de iniciar o cerrar sesión cambia x eso se pide en cada pedido que modifica datos
async function obtenerCsrf() {
  const respuesta = await pedir('/acceso/csrf');
  if (!respuesta.ok) {
    throw new Error(await mensajeDeError(respuesta));
  }
  return respuesta.json();
}

/**
 * Manda un pedido que modifica datos (POST, PUT o DELETE) con el token csrf en el header.
 * Si hay datos, van como formulario.
 *
 * @param {string} metodo 'POST', 'PUT' o 'DELETE'
 * @param {string} ruta ruta del endpoint por ej '/clientes/3'
 * @param {Object<string, string>} [datos] campos del formulario
 */
async function enviarConCsrf(metodo, ruta, datos) {
  const { headerName, token } = await obtenerCsrf();

  const headers = { [headerName]: token };
  const opciones = { method: metodo, headers };
  if (datos) {
    headers['Content-Type'] = 'application/x-www-form-urlencoded';
    opciones.body = new URLSearchParams(datos);
  }

  const respuesta = await pedir(ruta, opciones);
  if (!respuesta.ok) {
    throw new Error(await mensajeDeError(respuesta));
  }
}

/**
 * hace un post con los datos como formulario y pide el token csrf en el header
 *
 * @param {string} ruta ruta del endpoint por ej '/acceso/login'
 * @param {Object<string, string>} datos campos del formulario
 */
export function postFormulario(ruta, datos) {
  return enviarConCsrf('POST', ruta, datos);
}

/**
 * hace un put con los datos como formulario y pide el token csrf en el header
 *
 * @param {string} ruta
 * @param {Object<string, string>} datos campos del formulario
 */
export function putFormulario(ruta, datos) {
  return enviarConCsrf('PUT', ruta, datos);
}

/**
 * hace un delete y pide el token csrf en el header
 *
 * @param {string} ruta
 */
export function borrar(ruta) {
  return enviarConCsrf('DELETE', ruta);
}

/**
 * hace un get y devuelve el JSON de la respuesta, si no hay sesión iniciada devuelve null
 *
 * @param {string} ruta
 */
export async function getJson(ruta) {
  const respuesta = await pedir(ruta);
  if (respuesta.status === 401) {
    return null;
  }
  if (!respuesta.ok) {
    throw new Error(await mensajeDeError(respuesta));
  }
  return respuesta.json();
}

## src\api\clientes.js <a id="clientes_js"></a>

### Dependencies

- `./cliente`
- `./listas`

import { borrar, getJson, postFormulario, putFormulario } from './cliente';
import { aLista } from './listas';

/**
 * Devuelve la lista de clientes del estudio.
 * El back la manda dentro de comandos: { commands: [{ id: 'clientes', parametro: [...] }] }
 *
 * @returns {Promise<Array<{ id: number, nombreCompleto: string, email: string, telefono: string, notas: string, saldoAFavor: number }>>}
 */
export async function listarClientes() {
  const respuesta = await getJson('/clientes');
  return aLista(respuesta, 'clientes');
}

/**
 * Devuelve los datos de un cliente (incluido su saldo a favor).
 * El back lo manda dentro de comandos: { commands: [{ id: 'cliente', parametro: {...} }] }
 * Si no existe, el back responde 400 y getJson lanza el error con el mensaje.
 *
 * @param {number | string} id
 * @returns {Promise<{ id: number, nombreCompleto: string, email: string, telefono: string, notas: string, saldoAFavor: number } | null>}
 */
export async function obtenerCliente(id) {
  const respuesta = await getJson(`/clientes/${id}`);
  const comando = respuesta?.commands?.find((item) => item.id === 'cliente');
  return comando?.parametro ?? null;
}

/**
 * Registra un cliente nuevo.
 *
 * @param {{ nombreCompleto: string, email: string, telefono: string, notas: string }} datos
 */
export function registrarCliente(datos) {
  return postFormulario('/clientes/crear', datos);
}

/**
 * Modifica los datos de un cliente.
 *
 * @param {number} id
 * @param {{ nombreCompleto: string, email: string, telefono: string, notas: string }} datos
 */
export function modificarCliente(id, datos) {
  return putFormulario(`/clientes/${id}`, datos);
}

/**
 * Elimina un cliente.
 *
 * @param {number} id
 */
export function eliminarCliente(id) {
  return borrar(`/clientes/${id}`);
}

## eslint.config.js <a id="eslint_config_js"></a>

### Dependencies

- `@eslint/js`
- `globals`
- `eslint-plugin-react-hooks`
- `eslint-plugin-react-refresh`
- `eslint/config`

import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
])

## src\pages\Clientes.jsx <a id="Clientes_jsx"></a>

### Dependencies

- `react-router-dom`
- `./Clientes.css`

import { Outlet } from 'react-router-dom';
import './Clientes.css';

export default function Clientes() {
  return <Outlet />;
}

## src\api\bloqueos.js <a id="bloqueos_js"></a>

### Dependencies

- `./cliente`
- `./listas`
- `./turnos`

import { borrar, getJson, postFormulario } from './cliente';
import { aLista } from './listas';
import { aMinutos } from './turnos';

const RUTA = '/agenda/bloqueos';

/** El back manda la hora como 'HH:mm:ss'; en el front se usa 'HH:mm'. */
function recortarHora(hora) {
  return hora ? String(hora).slice(0, 5) : '';
}

/**
 * Convierte un BloqueoHorarioDto del back en el bloqueo que usa el front.
 * Tiene 'hora' y 'duracionMin' igual que un turno, así se puede comparar con ellos para ver si se pisan.
 * /
export function normalizarBloqueo(b) {
  const hora = recortarHora(b.horaInicio);
  const horaFin = recortarHora(b.horaFin);
  return {
    id: b.id,
    fecha: b.fecha,
    hora,
    horaFin,
    duracionMin: hora && horaFin ? Math.max(aMinutos(horaFin) - aMinutos(hora), 0) : 0,
    esteticistaId: b.idEsteticista,
    esteticistaNombre: b.nombreEsteticista ?? '',
    motivo: b.motivo ?? '',
  };
}

/**
 * Devuelve los horarios bloqueados entre dos fechas ('YYYY-MM-DD', ambas incluidas).
 * Una esteticista solo recibe los suyos (así lo define el back).
 *
 * @returns {Promise<Array<ReturnType<typeof normalizarBloqueo>>>}
 */
export async function listarBloqueos(desde, hasta) {
  const parametros = new URLSearchParams({ desde, hasta });
  const respuesta = await getJson(`${RUTA}?${parametros}`);
  return aLista(respuesta, 'listarBloqueos').map(normalizarBloqueo);
}

/**
 * Bloquea una franja horaria de un día. Una esteticista solo puede bloquear su propia agenda
 * (no hace falta mandar idEsteticista); la administradora tiene que indicar de quién es.
 * Si ya hay turnos en ese horario, el back lo rechaza.
 *
 * @param {{ fecha: string, horaInicio: string, horaFin: string, idEsteticista?: number, motivo?: string }} datos
 */
export function crearBloqueo({ fecha, horaInicio, horaFin, idEsteticista, motivo }) {
  const datos = { fecha, horaInicio, horaFin };
  if (idEsteticista != null) datos.idEsteticista = String(idEsteticista);
  if (motivo) datos.motivo = motivo;
  return postFormulario(`${RUTA}/crear`, datos);
}

/** Quita un bloqueo: ese horario vuelve a poder agendarse. */
export function eliminarBloqueo(id) {
  return borrar(`${RUTA}/${id}`);
}
## src\pages\BloqueoFormulario.jsx <a id="BloqueoFormulario_jsx"></a>

### Dependencies

- `react`
- `../api/bloqueos`
- `../api/turnos`
- `./fechas`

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
 * /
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
## src\pages\BloqueoDetalle.jsx <a id="BloqueoDetalle_jsx"></a>

### Dependencies

- `react`
- `../api/bloqueos`
- `./fechas`

import { useState } from 'react';
import { eliminarBloqueo } from '../api/bloqueos';
import { fechaLarga } from './fechas';

/**
 * Información de un horario bloqueado y el botón para quitar el bloqueo.
 * Una esteticista solo ve (y quita) los suyos; el back lo controla.
 * /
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
## src\pages\DetalleCliente.jsx <a id="DetalleCliente_jsx"></a>

### Dependencies

- `react`
- `react-router-dom`
- `../api/clientes`

import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { obtenerCliente } from '../api/clientes';

const formatoPlata = new Intl.NumberFormat('es-UY', { style: 'currency', currency: 'UYU' });

/**
 * Panel con toda la información de un cliente, incluido el saldo a favor (RF.13).
 * Se abre desde el botón "Ver" de la lista de clientes: /clientes/:id
 * /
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

## src\api\esteticistas.js <a id="esteticistas_js"></a>

### Dependencies

- `./cliente`

import { getJson } from './cliente';

/**
 * Esteticistas que figuran como habilitadas en algún servicio, sin repetir y ordenadas por nombre.
 * Son las columnas de la agenda del administrador. (El back no tiene un endpoint solo de
 * esteticistas: /studio/vistaConectada trae a todos los usuarios, incluida la administradora.)
 *
 * @param {Array<{ esteticistasHabilitadas: Array<{ id: number, nombreCompleto: string }> }>} servicios
 * @returns {Array<{ id: number, nombreCompleto: string }>}
 */
export function esteticistasDeServicios(servicios) {
  const porId = new Map();
  servicios.forEach((s) =>
    s.esteticistasHabilitadas.forEach((e) => porId.set(e.id, { id: e.id, nombreCompleto: e.nombreCompleto })),
  );
  return [...porId.values()].sort((a, b) => a.nombreCompleto.localeCompare(b.nombreCompleto));
}

/**
 * Datos de la persona con sesión iniciada, para armar su propia columna cuando no es administradora
 * (el back solo le deja ver su agenda y /studio/** es solo del administrador).
 *
 * @returns {Promise<{ id: number, nombreCompleto: string } | null>}
 */
export async function obtenerMiEsteticista() {
  const perfil = await getJson('/acceso/perfil');
  return perfil ? { id: perfil.id, nombreCompleto: perfil.nombreCompleto } : null;
}
## src\api\listas.js <a id="listas_js"></a>

/**
 * Saca la lista de la respuesta del back. Sirve si el endpoint devuelve la lista directa
 * o dentro de comandos ({ commands: [{ id, parametro: [...] }] }).
 * Si la respuesta trae varios comandos (por ejemplo /studio/vistaConectada) se indica cuál por su id.
 *
 * @param {unknown} respuesta lo que devolvió getJson (puede ser null si no hay sesión)
 * @param {string} [idComando] id del comando que tiene la lista; sin id se usa el primero
 * @returns {Array}
 */
export function aLista(respuesta, idComando) {
  if (Array.isArray(respuesta)) return respuesta;
  const comandos = respuesta?.commands ?? [];
  const comando = idComando ? comandos.find((c) => c.id === idComando) : comandos[0];
  return Array.isArray(comando?.parametro) ? comando.parametro : [];
}

## src\components\Logo.jsx <a id="Logo_jsx"></a>

### Dependencies

- `./MenuLateral.css`

import './MenuLateral.css';

export default function Logo() {
  return <img className="logo" src="/kina-logo.png" alt="Kina Studio" />;
}

## src\pages\Login.jsx <a id="Login_jsx"></a>

### Dependencies

- `react`
- `../api/acceso`
- `./Login.css`

import { useState } from 'react';
import { iniciarSesion, obtenerSesion } from '../api/acceso';
import './Login.css';

export default function Login({ alIniciarSesion, alOlvidarPassword }) {
  const [nombreUsuario, setNombreUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [mensajeError, setMensajeError] = useState('');

  async function alEnviar(evento) {
    evento.preventDefault();
    setMensajeError('');
    setEnviando(true);

    try {
      await iniciarSesion(nombreUsuario, password);
      const sesion = await obtenerSesion();
      if (!sesion) {
        throw new Error('No se pudo iniciar la sesión.');
      }
      // Al avisarle a App, esta pantalla se reemplaza por la siguiente
      alIniciarSesion(sesion);
    } catch (error) {
      setMensajeError(error instanceof Error ? error.message : 'Ocurrió un error inesperado.');
      setEnviando(false);
    }
  }

  return (
    <main className="login">
      <h1>Kina Studio</h1>
      <h2>Iniciar sesión</h2>

      <form onSubmit={alEnviar}>
        <label htmlFor="nombreUsuario">Usuario</label>
        <input
          id="nombreUsuario"
          type="text"
          value={nombreUsuario}
          onChange={(evento) => setNombreUsuario(evento.target.value)}
          autoComplete="username"
          required
        />

        <label htmlFor="password">Contraseña</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(evento) => setPassword(evento.target.value)}
          autoComplete="current-password"
          required
        />

        <button type="submit" disabled={enviando}>
          {enviando ? 'Ingresando…' : 'Ingresar'}
        </button>
      </form>

      <button type="button" className="enlace" onClick={alOlvidarPassword}>
        ¿Olvidaste tu contraseña?
      </button>

      {mensajeError && <p className="mensaje mensaje-error" role="alert">{mensajeError}</p>}
    </main>
  );
}
## src\pages\fechas.js <a id="fechas_js"></a>

// Ayudas para trabajar con fechas como texto 'YYYY-MM-DD' en hora local.
// No se usa toISOString() porque pasa la fecha a UTC y en Uruguay a la noche cambia de día.

function dosDigitos(numero) {
  return String(numero).padStart(2, '0');
}

/** Convierte un Date en 'YYYY-MM-DD'. */
export function aTexto(fecha) {
  return `${fecha.getFullYear()}-${dosDigitos(fecha.getMonth() + 1)}-${dosDigitos(fecha.getDate())}`;
}

/** Convierte 'YYYY-MM-DD' en un Date a las 00:00 locales. */
export function aFecha(texto) {
  const [anio, mes, dia] = texto.split('-').map(Number);
  return new Date(anio, mes - 1, dia);
}

export function hoy() {
  return aTexto(new Date());
}

/** Suma (o resta, si es negativo) días a una fecha en texto. */
export function sumarDias(texto, dias) {
  const fecha = aFecha(texto);
  fecha.setDate(fecha.getDate() + dias);
  return aTexto(fecha);
}

/** Ejemplo: 'lunes 30 de noviembre de 2026'. */
export function fechaLarga(texto) {
  return aFecha(texto).toLocaleDateString('es-UY', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/** Pasa minutos desde las 00:00 a 'HH:mm'. */
export function aHora(minutos) {
  return `${dosDigitos(Math.floor(minutos / 60))}:${dosDigitos(minutos % 60)}`;
}
## src\main.jsx <a id="main_jsx"></a>

### Dependencies

- `react`
- `react-dom/client`
- `react-router-dom`
- `./App.jsx`
- `./index.css`

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)

## src\api\material.js <a id="material_js"></a>

### Dependencies

- `./cliente`

import { borrar, getJson, postFormulario, putFormulario } from './cliente';

//categorías que acepta el back (enum Categoria), por el momento lo dejamos así y después vemos
export const CATEGORIAS = [
  { valor: 'NAILS', texto: 'Nails' },
  { valor: 'LASHES', texto: 'Lashes' },
  { valor: 'CEJAS', texto: 'Cejas' },
  { valor: 'LIMPIEZA', texto: 'Limpieza' },
];

//devuelve el texto para mostrar de una categoría
export function textoDeCategoria(valor) {
  return CATEGORIAS.find((categoria) => categoria.valor === valor)?.texto ?? valor;
}

function aFormulario(material) {
  return {
    nombre: material.nombre,
    stock: material.stock,
    precioUnitario: material.precioUnitario,
    marca: material.marca,
    categoria: material.categoria,
    umbralMinimo: material.umbralMinimo,
  };
}

export async function listarMateriales() {
  const respuesta = await getJson('/studio/materiales');
  if (!respuesta) {
    throw new Error('Tu sesión expiró. Volvé a iniciar sesión.');
  }
  const comando = respuesta.commands?.find((item) => item.id === 'listarMateriales');
  return comando?.parametro ?? [];
}

export function crearMaterial(material) {
  return postFormulario('/studio/materiales/crear', aFormulario(material));
}

export function modificarMaterial(id, material) {
  return putFormulario(`/studio/materiales/${id}`, aFormulario(material));
}

export function eliminarMaterial(id) {
  return borrar(`/studio/materiales/${id}`);
}

## src\pages\ListaClientes.jsx <a id="ListaClientes_jsx"></a>

### Dependencies

- `react`
- `react-router-dom`
- `../api/clientes`

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { eliminarCliente, listarClientes } from '../api/clientes';

export default function ListaClientes() {
  const navigate = useNavigate();
  const [clientes, setClientes] = useState([]);
  const [mensajeOk, setMensajeOk] = useState('');
  const [mensajeError, setMensajeError] = useState('');

  function cargarClientes() {
    listarClientes()
      .then((lista) => setClientes(lista ?? []))
      .catch((error) => setMensajeError(error.message));
  }

  useEffect(() => {
    cargarClientes();
  }, []);

  async function alEliminar(cliente) {
    const confirmado = window.confirm(
      `¿Estás segura de que querés eliminar a "${cliente.nombreCompleto}"? Esta acción no se puede deshacer.`,
    );
    if (!confirmado) return;

    setMensajeOk('');
    setMensajeError('');
    try {
      await eliminarCliente(cliente.id);
      setMensajeOk(`Cliente "${cliente.nombreCompleto}" eliminado.`);
      cargarClientes();
    } catch (error) {
      setMensajeError(error instanceof Error ? error.message : 'Ocurrió un error inesperado.');
    }
  }

  return (
    <main className="clientes">
      <div className="clientes-encabezado">
        <h1>Clientes</h1>
        <button type="button" className="boton-principal" onClick={() => navigate('/clientes/nuevo')}>
          Registrar cliente nuevo
        </button>
      </div>

      {mensajeOk && <p className="mensaje mensaje-ok" role="status">{mensajeOk}</p>}
      {mensajeError && <p className="mensaje mensaje-error" role="alert">{mensajeError}</p>}

      {clientes.length === 0 && !mensajeError && <p>Todavía no hay clientes.</p>}

      {clientes.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Teléfono</th>
              <th>Mail</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {clientes.map((c) => (
              <tr key={c.id}>
                <td>{c.nombreCompleto}</td>
                <td>{c.telefono}</td>
                <td>{c.email}</td>
                <td className="acciones">
                  <button type="button" className="boton-principal" onClick={() => navigate(`/clientes/${c.id}`)}>
                    Ver
                  </button>
                  <button type="button" className="boton-secundario" onClick={() => navigate(`/clientes/${c.id}/editar`)}>
                    Modificar
                  </button>
                  <button type="button" className="boton-peligro" onClick={() => alEliminar(c)}>
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}

## src\pages\FormularioCliente.jsx <a id="FormularioCliente_jsx"></a>

### Dependencies

- `react`

import { useState } from 'react';

const DATOS_VACIOS = {
  nombreCompleto: '',
  email: '',
  telefono: '',
  notas: '',
};

export default function FormularioCliente({ titulo, datosIniciales, textoBoton, textoEnviando, alGuardar, alVolver }) {
  const [datos, setDatos] = useState({ ...DATOS_VACIOS, ...datosIniciales });
  const [enviando, setEnviando] = useState(false);
  const [mensajeOk, setMensajeOk] = useState('');
  const [mensajeError, setMensajeError] = useState('');

  function alCambiar(evento) {
    const { name, value } = evento.target;
    setDatos((anteriores) => ({ ...anteriores, [name]: value }));
  }

  async function alEnviar(evento) {
    evento.preventDefault();
    setMensajeOk('');
    setMensajeError('');
    setEnviando(true);

    try {
      const mensaje = await alGuardar(datos);
      setMensajeOk(mensaje);
      if (!datosIniciales) setDatos(DATOS_VACIOS);
    } catch (error) {
      setMensajeError(error instanceof Error ? error.message : 'Ocurrió un error inesperado.');
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className="clientes formulario-cliente">
      <button type="button" className="enlace" onClick={alVolver}>
        ← Volver a la lista
      </button>

      <h1>{titulo}</h1>

      <form onSubmit={alEnviar}>
        <label htmlFor="nombreCompleto">Nombre completo</label>
        <input
          id="nombreCompleto"
          name="nombreCompleto"
          type="text"
          value={datos.nombreCompleto}
          onChange={alCambiar}
          required
        />

        <label htmlFor="telefono">Teléfono</label>
        <input
          id="telefono"
          name="telefono"
          type="tel"
          value={datos.telefono}
          onChange={alCambiar}
          required
        />

        <label htmlFor="email">Mail</label>
        <input
          id="email"
          name="email"
          type="email"
          value={datos.email}
          onChange={alCambiar}
        />

        <label htmlFor="notas">Notas</label>
        <textarea
          id="notas"
          name="notas"
          rows={3}
          maxLength={1000}
          value={datos.notas}
          onChange={alCambiar}
        />

        <button type="submit" className="boton-principal" disabled={enviando}>
          {enviando ? textoEnviando : textoBoton}
        </button>
      </form>

      {mensajeOk && <p className="mensaje mensaje-ok" role="status">{mensajeOk}</p>}
      {mensajeError && <p className="mensaje mensaje-error" role="alert">{mensajeError}</p>}
    </main>
  );
}

## src\pages\estados.js <a id="estados_js"></a>

const TEXTOS_ESTADO = {
  NO_ASISTIO: 'No asistió',
};

/** 'SIN_CONFIRMAR' → 'Sin confirmar' */
export function textoEstado(estado) {
  if (TEXTOS_ESTADO[estado]) return TEXTOS_ESTADO[estado];
  const texto = String(estado).toLowerCase().replace(/_/g, ' ');
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

/** 'SIN_CONFIRMAR' → 'estado-sin-confirmar' (la clase de color en Agenda.css) */
export function claseEstado(estado) {
  return `estado-${String(estado).toLowerCase().replace(/_/g, '-')}`;
}

const DESTINOS_SENIA = {
  SIN_SENIA: 'El turno no tenía seña',
  SALDO_A_FAVOR: 'La seña quedó como saldo a favor de la clienta',
  RETENIDA: 'La seña quedó retenida',
  DEVUELTA: 'La seña se devolvió a la clienta',
};

/** Qué pasó con la seña de un turno cancelado o con inasistencia. */
export function textoDestinoSenia(destino) {
  return DESTINOS_SENIA[destino] ?? textoEstado(destino);
}

/** Lo que puede elegir la administradora al marcar una inasistencia (la primera es la de por defecto). */
export const DESTINOS_NO_ASISTIO = [
  { valor: 'RETENIDA', texto: 'Retener la seña' },
  { valor: 'DEVUELTA', texto: 'Devolver la seña a la clienta' },
  { valor: 'SALDO_A_FAVOR', texto: 'Pasar la seña a saldo a favor' },
];
## src\pages\PanelEsteticista.jsx <a id="PanelEsteticista_jsx"></a>

### Dependencies

- `../api/acceso`
- `../api/resumen`
- `../api/turnos`
- `../components/MensajeCarga`
- `../components/Seccion`
- `../components/TarjetaDato`
- `../components/TarjetaHoy`
- `../hooks/useCarga`
- `./Agenda`
- `./fechas`
- `./resumenDelMes`
- `../components/Panel.css`

import { obtenerPerfil } from '../api/acceso';
import { obtenerMisCobros } from '../api/resumen';
import { listarTurnos } from '../api/turnos';
import MensajeCarga from '../components/MensajeCarga';
import Seccion from '../components/Seccion';
import TarjetaDato from '../components/TarjetaDato';
import TarjetaHoy from '../components/TarjetaHoy';
import { useCarga } from '../hooks/useCarga';
import Agenda from './Agenda';
import { hoy } from './fechas';
import { DIAS_SEMANA, rangoDeConsulta, resumirMes } from './resumenDelMes';
import '../components/Panel.css';

const formatoPlata = new Intl.NumberFormat('es-UY', {
  style: 'currency',
  currency: 'UYU',
  maximumFractionDigits: 0,
});

// Función estable para useCarga. El back solo devuelve los turnos de la esteticista con sesión.
function cargarMisTurnos() {
  const { desde, hasta } = rangoDeConsulta(hoy());
  return listarTurnos(desde, hasta);
}

// Primer nombre de la esteticista, del perfil. Si no se puede leer, el saludo usa el nombre de usuario
function cargarPrimerNombre() {
  return obtenerPerfil().then((perfil) => (perfil?.nombreCompleto ?? '').trim().split(/\s+/)[0] ?? '');
}

function compararConMesAnterior(actual, anterior) {
  const diferencia = actual - anterior;
  if (diferencia === 0) return 'Igual que el mes pasado';
  return `${diferencia > 0 ? '+' : ''}${diferencia} que el mes pasado`;
}

// Panel de la esteticista: lo de hoy, su mes y lo que conviene tener en cuenta, y debajo su agenda.
// Turnos reales del back; cobros y propinas son datos de ejemplo (ver api/resumen.js).
export default function PanelEsteticista({ nombre }) {
  const { datos: turnos, error: errorTurnos } = useCarga(cargarMisTurnos);
  const { datos: cobros, error: errorCobros } = useCarga(obtenerMisCobros);
  const { datos: primerNombre } = useCarga(cargarPrimerNombre);

  const mes = turnos === null ? null : resumirMes(turnos, hoy());
  const numero = (valor) => (mes === null ? '…' : valor);

  return (
    <>
      <main className="panel-contenedor">
        <h1>Hola, {primerNombre || nombre}</h1>

        <Seccion titulo="Hoy">
          <TarjetaHoy turnos={turnos} error={errorTurnos} mostrarEsteticista={false} />
        </Seccion>

        <Seccion titulo="Mi mes">
          {cobros === null ? (
            <MensajeCarga datos={cobros} error={errorCobros} />
          ) : (
            <div className="panel-grilla">
              <TarjetaDato
                titulo="Servicios realizados"
                valor={numero(mes?.realizados)}
                detalle={mes && compararConMesAnterior(mes.realizados, mes.realizadosMesAnterior)}
              />
              <TarjetaDato
                titulo="Total a cobrar del mes"
                valor={formatoPlata.format(cobros.totalDelMes)}
                detalle="Incluye propinas"
              />
              <TarjetaDato titulo="Propinas del mes" valor={formatoPlata.format(cobros.propinasDelMes)} />
            </div>
          )}
        </Seccion>

        <Seccion titulo="Para tener en cuenta">
          <div className="panel-grilla">
            {cobros !== null && (
              <TarjetaDato
                titulo="Pendiente de cobrar"
                valor={formatoPlata.format(cobros.pendienteDeCobrar)}
                detalle="Parte del total que todavía no te pagaron"
              />
            )}
            <TarjetaDato
              titulo="Turnos sin confirmar"
              valor={numero(mes?.sinConfirmarEstaSemana)}
              detalle={`En los próximos ${DIAS_SEMANA} días`}
            />
            <TarjetaDato
              titulo="Cancelados o ausencias"
              valor={numero(mes?.canceladosOAusencias)}
              detalle="Este mes"
            />
          </div>
        </Seccion>
      </main>
      <Agenda esAdmin={false} />
    </>
  );
}

## src\pages\MaterialRuta.jsx <a id="MaterialRuta_jsx"></a>

### Dependencies

- `react`
- `react-router-dom`
- `../api/material`
- `./Materiales.css`

import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { eliminarMaterial, listarMateriales, CATEGORIAS, textoDeCategoria } from '../api/material';
import './Materiales.css';

const formatoPrecio = new Intl.NumberFormat('es-UY', { style: 'currency', currency: 'UYU' });

//Estado de stock de un material: sin stock, stock bajo o normal.
function estadoDeStock(material) {
  if (material.stock === 0) return { clase: 'estado-sin', texto: 'Sin stock' };
  if (material.stock <= material.umbralMinimo) return { clase: 'estado-bajo', texto: 'Stock bajo' };
  return { clase: 'estado-ok', texto: 'Normal' };
}

function mensajeDe(error) {
  return error instanceof Error ? error.message : 'Ocurrió un error inesperado.';
}

export default function Materiales() {
  const navigate = useNavigate();
  const location = useLocation();
  // null = todavía cargando la lista
  const [materiales, setMateriales] = useState(null);
  const [errorCarga, setErrorCarga] = useState('');
  const [confirmandoId, setConfirmandoId] = useState(null);
  const [eliminando, setEliminando] = useState(false);
  // Si se llegó desde el formulario, trae el mensaje de éxito en el estado de la navegación
  const [mensajeOk, setMensajeOk] = useState(location.state?.mensajeOk ?? '');
  const [mensajeError, setMensajeError] = useState('');
  const [busqueda, setBusqueda] = useState('');
  const [categoria, setCategoria] = useState('');

  //El mensaje ya se copió al estado local: se saca del historial para que no reaparezca al recargar
  useEffect(() => {
    if (location.state?.mensajeOk) navigate(location.pathname, { replace: true, state: null });
  }, [location, navigate]);

  //lista que se carga al abrir la pantalla
  useEffect(() => {
    let activo = true;
    listarMateriales()
      .then((lista) => {
        if (activo) setMateriales(lista);
      })
      .catch((error) => {
        if (activo) setErrorCarga(mensajeDe(error));
      });
    return () => {
      activo = false;
    };
  }, []);

  async function recargar() {
    try {
      setMateriales(await listarMateriales());
      setErrorCarga('');
    } catch (error) {
      setErrorCarga(mensajeDe(error));
    }
  }

  async function alEliminar(material) {
    setMensajeOk('');
    setMensajeError('');
    setEliminando(true);
    try {
      await eliminarMaterial(material.id);
      setConfirmandoId(null);
      setMensajeOk(`Material "${material.nombre}" eliminado.`);
      await recargar();
    } catch (error) {
      setMensajeError(mensajeDe(error));
    } finally {
      setEliminando(false);
    }
  }

  function abrirFormulario(material) {
    navigate(material ? `/materiales/${material.id}/editar` : '/materiales/nuevo');
  }

  const texto = busqueda.trim().toLowerCase();
  const visibles = (materiales ?? []).filter(
    (material) =>
      (categoria === '' || material.categoria === categoria) &&
      (texto === '' ||
        material.nombre.toLowerCase().includes(texto) ||
        material.marca.toLowerCase().includes(texto)),
  );

  return (
    <main className="materiales">
      <div className="materiales-encabezado">
        <h1>Materiales</h1>
        <button type="button" onClick={() => abrirFormulario(null)}>
          Nuevo material
        </button>
      </div>

      {mensajeOk && <p className="mensaje mensaje-ok" role="status">{mensajeOk}</p>}
      {mensajeError && <p className="mensaje mensaje-error" role="alert">{mensajeError}</p>}

      {errorCarga && (
        <p className="mensaje mensaje-error" role="alert">
          {errorCarga}{' '}
          <button type="button" className="enlace" onClick={recargar}>
            Reintentar
          </button>
        </p>
      )}

      {materiales === null && !errorCarga && <p>Cargando materiales…</p>}

      {materiales !== null && (
        <>
          <div className="materiales-filtros">
            <input
              type="search"
              placeholder="Buscar por nombre o marca"
              aria-label="Buscar por nombre o marca"
              value={busqueda}
              onChange={(evento) => setBusqueda(evento.target.value)}
            />
            <select
              aria-label="Filtrar por categoría"
              value={categoria}
              onChange={(evento) => setCategoria(evento.target.value)}
            >
              <option value="">Todas las categorías</option>
              {CATEGORIAS.map((item) => (
                <option key={item.valor} value={item.valor}>
                  {item.texto}
                </option>
              ))}
            </select>
          </div>

          {materiales.length === 0 ? (
            <p>Todavía no hay materiales cargados. Usá "Nuevo material" para agregar el primero.</p>
          ) : visibles.length === 0 ? (
            <p>No hay materiales que coincidan con la búsqueda.</p>
          ) : (
            <div className="tabla-contenedor">
              <table className="tabla-materiales">
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th>Marca</th>
                    <th>Categoría</th>
                    <th className="numero">Stock</th>
                    <th className="numero">Precio unitario</th>
                    <th className="numero">Umbral mínimo</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {visibles.map((material) => {
                    const estado = estadoDeStock(material);
                    return (
                      <tr key={material.id}>
                        <td>{material.nombre}</td>
                        <td>{material.marca}</td>
                        <td>{textoDeCategoria(material.categoria)}</td>
                        <td className="numero">{material.stock}</td>
                        <td className="numero">{formatoPrecio.format(material.precioUnitario)}</td>
                        <td className="numero">{material.umbralMinimo}</td>
                        <td>
                          <span className={`estado ${estado.clase}`}>{estado.texto}</span>
                        </td>
                        <td className="acciones">
                          {confirmandoId === material.id ? (
                            <>
                              <span>¿Eliminar?</span>
                              <button
                                type="button"
                                className="peligro"
                                onClick={() => alEliminar(material)}
                                disabled={eliminando}
                              >
                                {eliminando ? 'Eliminando…' : 'Sí, eliminar'}
                              </button>
                              <button
                                type="button"
                                className="secundario"
                                onClick={() => setConfirmandoId(null)}
                                disabled={eliminando}
                              >
                                No
                              </button>
                            </>
                          ) : (
                            <>
                              <button type="button" className="secundario" onClick={() => abrirFormulario(material)}>
                                Modificar
                              </button>
                              <button
                                type="button"
                                className="peligro-suave"
                                onClick={() => {
                                  setMensajeOk('');
                                  setMensajeError('');
                                  setConfirmandoId(material.id);
                                }}
                              >
                                Eliminar
                              </button>
                            </>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </main>
  );
}
## src\pages\Perfil.jsx <a id="Perfil_jsx"></a>

### Dependencies

- `react`
- `../api/acceso`
- `./CambiarPassword`
- `./Perfil.css`

import { useEffect, useState } from 'react';
import { modificarPerfil, obtenerPerfil } from '../api/acceso';
import CambiarPassword from './CambiarPassword';
import './Perfil.css';

const DATOS_VACIOS = {
  email: '',
  nombreCompleto: '',
  comentario: '',
};

export default function Perfil({ nombreUsuario }) {
  const [datos, setDatos] = useState(DATOS_VACIOS);
  const [enviando, setEnviando] = useState(false);
  const [mensajeOk, setMensajeOk] = useState('');
  const [mensajeError, setMensajeError] = useState('');
  const [mostrarPassword, setMostrarPassword] = useState(false);

  function alCambiar(evento) {
    const { name, value } = evento.target;
    setDatos((anteriores) => ({ ...anteriores, [name]: value }));
  }

  async function alEnviar(evento) {
    evento.preventDefault();
    setMensajeOk('');
    setMensajeError('');
    setEnviando(true);

    try {
      await modificarPerfil(datos);
      setMensajeOk('Tus datos se guardaron correctamente.');
    } catch (error) {
      setMensajeError(error instanceof Error ? error.message : 'Ocurrió un error inesperado.');
    } finally {
      setEnviando(false);
    }
  }

  useEffect(() => {
  obtenerPerfil()
    .then((u) => setDatos({
      email: u.email ?? '',
      nombreCompleto: u.nombreCompleto ?? '',
      comentario: u.comentario ?? '',
    }))
    .catch(() => setMensajeError('No se pudieron cargar tus datos.'));
}, []);

  return (
    <main className="perfil">
      <h1>Mi perfil</h1>

      <form onSubmit={alEnviar}>
        <label htmlFor="nombreUsuario">Nombre de usuario</label>
        <input id="nombreUsuario" type="text" value={nombreUsuario} disabled />

        <label htmlFor="nombreCompleto">Nombre completo</label>
        <input
          id="nombreCompleto"
          name="nombreCompleto"
          type="text"
          value={datos.nombreCompleto}
          onChange={alCambiar}
          maxLength={100}
          required
        />

        <label htmlFor="email">Mail</label>
        <input
          id="email"
          name="email"
          type="email"
          value={datos.email}
          onChange={alCambiar}
          maxLength={254}
          required
        />

        <label htmlFor="comentario">Comentario</label>
        <textarea
          id="comentario"
          name="comentario"
          value={datos.comentario}
          onChange={alCambiar}
          maxLength={500}
          rows={3}
        />

        <button type="submit" disabled={enviando}>
          {enviando ? 'Guardando…' : 'Guardar cambios'}
        </button>
      </form>

      {mensajeOk && <p className="mensaje mensaje-ok" role="status">{mensajeOk}</p>}
      {mensajeError && <p className="mensaje mensaje-error" role="alert">{mensajeError}</p>}

      <section className="seccion-password">
        <button
          type="button"
          className="boton-secundario"
          onClick={() => setMostrarPassword((visible) => !visible)}
        >
          {mostrarPassword ? 'Ocultar cambio de contraseña' : 'Cambiar contraseña'}
        </button>

        {mostrarPassword && <CambiarPassword />}
      </section>
    </main>
  );
}


## src\pages\Materiales.jsx <a id="Materiales_jsx"></a>

### Dependencies

- `react`
- `react-router-dom`
- `../api/material`
- `./Materiales.css`

import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { eliminarMaterial, listarMateriales, CATEGORIAS, textoDeCategoria } from '../api/material';
import './Materiales.css';

const formatoPrecio = new Intl.NumberFormat('es-UY', { style: 'currency', currency: 'UYU' });

//Estado de stock de un material: sin stock, stock bajo o normal.
function estadoDeStock(material) {
  if (material.stock === 0) return { clase: 'estado-sin', texto: 'Sin stock' };
  if (material.stock <= material.umbralMinimo) return { clase: 'estado-bajo', texto: 'Stock bajo' };
  return { clase: 'estado-ok', texto: 'Normal' };
}

function mensajeDe(error) {
  return error instanceof Error ? error.message : 'Ocurrió un error inesperado.';
}

export default function Materiales() {
  const navigate = useNavigate();
  const location = useLocation();
  //null = todavía cargando la lista
  const [materiales, setMateriales] = useState(null);
  const [errorCarga, setErrorCarga] = useState('');
  const [confirmandoId, setConfirmandoId] = useState(null);
  const [eliminando, setEliminando] = useState(false);
  // Si se llegó desde el formulario, trae el mensaje de éxito en el estado de la navegación
  const [mensajeOk, setMensajeOk] = useState(location.state?.mensajeOk ?? '');
  const [mensajeError, setMensajeError] = useState('');
  const [busqueda, setBusqueda] = useState('');
  const [categoria, setCategoria] = useState('');

  //El mensaje ya se copió al estado local: se saca del historial para que no reaparezca al recargar
  useEffect(() => {
    if (location.state?.mensajeOk) navigate(location.pathname, { replace: true, state: null });
  }, [location, navigate]);

  //lista que se carga al abrir la pantalla
  useEffect(() => {
    let activo = true;
    listarMateriales()
      .then((lista) => {
        if (activo) setMateriales(lista);
      })
      .catch((error) => {
        if (activo) setErrorCarga(mensajeDe(error));
      });
    return () => {
      activo = false;
    };
  }, []);

  async function recargar() {
    try {
      setMateriales(await listarMateriales());
      setErrorCarga('');
    } catch (error) {
      setErrorCarga(mensajeDe(error));
    }
  }

  async function alEliminar(material) {
    setMensajeOk('');
    setMensajeError('');
    setEliminando(true);
    try {
      await eliminarMaterial(material.id);
      setConfirmandoId(null);
      setMensajeOk(`Material "${material.nombre}" eliminado.`);
      await recargar();
    } catch (error) {
      setMensajeError(mensajeDe(error));
    } finally {
      setEliminando(false);
    }
  }

  function abrirFormulario(material) {
    navigate(material ? `/materiales/${material.id}/editar` : '/materiales/nuevo');
  }

  const texto = busqueda.trim().toLowerCase();
  const visibles = (materiales ?? []).filter(
    (material) =>
      (categoria === '' || material.categoria === categoria) &&
      (texto === '' ||
        material.nombre.toLowerCase().includes(texto) ||
        material.marca.toLowerCase().includes(texto)),
  );

  return (
    <main className="materiales">
      <div className="materiales-encabezado">
        <h1>Materiales</h1>
        <button type="button" onClick={() => abrirFormulario(null)}>
          Nuevo material
        </button>
      </div>

      {mensajeOk && <p className="mensaje mensaje-ok" role="status">{mensajeOk}</p>}
      {mensajeError && <p className="mensaje mensaje-error" role="alert">{mensajeError}</p>}

      {errorCarga && (
        <p className="mensaje mensaje-error" role="alert">
          {errorCarga}{' '}
          <button type="button" className="enlace" onClick={recargar}>
            Reintentar
          </button>
        </p>
      )}

      {materiales === null && !errorCarga && <p>Cargando materiales…</p>}

      {materiales !== null && (
        <>
          <div className="materiales-filtros">
            <input
              type="search"
              placeholder="Buscar por nombre o marca"
              aria-label="Buscar por nombre o marca"
              value={busqueda}
              onChange={(evento) => setBusqueda(evento.target.value)}
            />
            <select
              aria-label="Filtrar por categoría"
              value={categoria}
              onChange={(evento) => setCategoria(evento.target.value)}
            >
              <option value="">Todas las categorías</option>
              {CATEGORIAS.map((item) => (
                <option key={item.valor} value={item.valor}>
                  {item.texto}
                </option>
              ))}
            </select>
          </div>

          {materiales.length === 0 ? (
            <p>Todavía no hay materiales cargados. Usá "Nuevo material" para agregar el primero.</p>
          ) : visibles.length === 0 ? (
            <p>No hay materiales que coincidan con la búsqueda.</p>
          ) : (
            <div className="tabla-contenedor">
              <table className="tabla-materiales">
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th>Marca</th>
                    <th>Categoría</th>
                    <th className="numero">Stock</th>
                    <th className="numero">Precio unitario</th>
                    <th className="numero">Umbral mínimo</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {visibles.map((material) => {
                    const estado = estadoDeStock(material);
                    return (
                      <tr key={material.id}>
                        <td>{material.nombre}</td>
                        <td>{material.marca}</td>
                        <td>{textoDeCategoria(material.categoria)}</td>
                        <td className="numero">{material.stock}</td>
                        <td className="numero">{formatoPrecio.format(material.precioUnitario)}</td>
                        <td className="numero">{material.umbralMinimo}</td>
                        <td>
                          <span className={`estado ${estado.clase}`}>{estado.texto}</span>
                        </td>
                        <td className="acciones">
                          {confirmandoId === material.id ? (
                            <>
                              <span>¿Eliminar?</span>
                              <button
                                type="button"
                                className="peligro"
                                onClick={() => alEliminar(material)}
                                disabled={eliminando}
                              >
                                {eliminando ? 'Eliminando…' : 'Sí, eliminar'}
                              </button>
                              <button
                                type="button"
                                className="secundario"
                                onClick={() => setConfirmandoId(null)}
                                disabled={eliminando}
                              >
                                No
                              </button>
                            </>
                          ) : (
                            <>
                              <button type="button" className="secundario" onClick={() => abrirFormulario(material)}>
                                Modificar
                              </button>
                              <button
                                type="button"
                                className="peligro-suave"
                                onClick={() => {
                                  setMensajeOk('');
                                  setMensajeError('');
                                  setConfirmandoId(material.id);
                                }}
                              >
                                Eliminar
                              </button>
                            </>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </main>
  );
}
## src\components\MenuLateral.jsx <a id="MenuLateral_jsx"></a>

### Dependencies

- `react`
- `react-router-dom`
- `./Logo`
- `./MenuLateral.css`

import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import Logo from './Logo';
import './MenuLateral.css';

const SELECTOR_FOCO = 'a[href], button:not([disabled])';

function claseEnlace({ isActive }) {
  return isActive ? 'activo' : undefined;
}

/**
 * @param {{ abierto: boolean, alCerrar: () => void, enlaces: Array<{ to: string, texto: string }> }} props
 */
export default function MenuLateral({ abierto, alCerrar, enlaces }) {
  const panelRef = useRef(null);
  const botonCerrarRef = useRef(null);

  useEffect(() => {
    if (!abierto) return undefined;

    const elementoAnterior = document.activeElement;
    botonCerrarRef.current?.focus();
    // El fondo de la página no se desplaza mientras el menú está abierto
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function alApretarTecla(evento) {
      if (evento.key === 'Escape') {
        alCerrar();
        return;
      }
      if (evento.key !== 'Tab' || !panelRef.current) return;
      // El Tab da la vuelta dentro del menú en lugar de salir hacia la página de atrás
      const enfocables = panelRef.current.querySelectorAll(SELECTOR_FOCO);
      const primero = enfocables[0];
      const ultimo = enfocables[enfocables.length - 1];
      if (evento.shiftKey && document.activeElement === primero) {
        evento.preventDefault();
        ultimo.focus();
      } else if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault();
        primero.focus();
      }
    }
    document.addEventListener('keydown', alApretarTecla);

    return () => {
      document.removeEventListener('keydown', alApretarTecla);
      document.body.style.overflow = overflowAnterior;
      elementoAnterior?.focus?.();
    };
  }, [abierto, alCerrar]);

  if (!abierto) return null;

  return (
    <>
      <div className="menu-fondo" onClick={alCerrar} aria-hidden="true" />
      <aside className="menu-lateral" role="dialog" aria-modal="true" aria-label="Menú principal" ref={panelRef}>
        <div className="menu-lateral-cabecera">
          <Logo />
          <button
            type="button"
            className="menu-lateral-cerrar"
            aria-label="Cerrar menú"
            onClick={alCerrar}
            ref={botonCerrarRef}
          >
            ✕
          </button>
        </div>
        <nav aria-label="Principal">
          {enlaces.map((enlace) => (
            <NavLink key={enlace.to} to={enlace.to} className={claseEnlace} onClick={alCerrar}>
              {enlace.texto}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}

## src\pages\ModificarCliente.jsx <a id="ModificarCliente_jsx"></a>

### Dependencies

- `react`
- `react-router-dom`
- `../api/clientes`
- `./FormularioCliente`

import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { listarClientes, modificarCliente } from '../api/clientes';
import FormularioCliente from './FormularioCliente';

export default function ModificarCliente() {
  const { id } = useParams();
  const navigate = useNavigate();
  // undefined = cargando, null = no existe
  const [cliente, setCliente] = useState(undefined);
  const [errorCarga, setErrorCarga] = useState('');

  useEffect(() => {
    let activo = true;
    listarClientes()
      .then((lista) => {
        if (activo) setCliente((lista ?? []).find((c) => String(c.id) === id) ?? null);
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

  //El formulario necesita textos pq los campos vacíos llegan como null
  const datosIniciales = {
    nombreCompleto: cliente.nombreCompleto ?? '',
    email: cliente.email ?? '',
    telefono: cliente.telefono ?? '',
    notas: cliente.notas ?? '',
  };

  async function alGuardar(datos) {
    await modificarCliente(cliente.id, datos);
    return 'Los datos del cliente se guardaron correctamente.';
  }

  return (
    <FormularioCliente
      titulo="Modificar cliente"
      datosIniciales={datosIniciales}
      textoBoton="Guardar cambios"
      textoEnviando="Guardando…"
      alGuardar={alGuardar}
      alVolver={() => navigate('/clientes')}
    />
  );
}
## src\components\MensajeCarga.jsx <a id="MensajeCarga_jsx"></a>

/** Mensaje mientras una sección carga o si falló; no muestra nada cuando ya hay datos. */
export default function MensajeCarga({ datos, error }) {
  if (error) return <p className="mensaje mensaje-error" role="alert">{error}</p>;
  if (datos === null) return <p>Cargando…</p>;
  return null;
}

## src\api\pagos.js <a id="pagos_js"></a>

### Dependencies

- `./cliente`

import { postFormulario } from './cliente';

// Métodos de pago que acepta el back (enum MetodoPago)
export const METODOS_PAGO = [
  { valor: 'EFECTIVO', texto: 'Efectivo' },
  { valor: 'TRANSFERENCIA', texto: 'Transferencia' },
  { valor: 'MERCADOPAGO', texto: 'Mercado Pago' },
];

/** Texto para mostrar un método de pago. Incluye el saldo a favor, que no se elige a mano. */
export function textoMetodoPago(valor) {
  if (valor === 'SALDO_A_FAVOR') return 'Saldo a favor';
  const metodo = METODOS_PAGO.find((m) => m.valor === valor);
  return metodo ? metodo.texto : valor;
}

function dosDigitos(numero) {
  return String(numero).padStart(2, '0');
}

/** Fecha y hora actuales en hora local, como las espera el back: 'YYYY-MM-DDTHH:mm:ss'. */
function ahoraLocal() {
  const d = new Date();
  const fecha = `${d.getFullYear()}-${dosDigitos(d.getMonth() + 1)}-${dosDigitos(d.getDate())}`;
  const hora = `${dosDigitos(d.getHours())}:${dosDigitos(d.getMinutes())}:${dosDigitos(d.getSeconds())}`;
  return `${fecha}T${hora}`;
}

/**
 * Registra un pago de un turno (solo la administradora). La seña va en un turno sin confirmar y confirma el turno
 * si llega al 50% del precio; el saldo va en un turno confirmado. Las reglas las controla el back.
 *
 * @param {{ idTurno: number, metodoPago: string, monto: number | string, tipo: 'SENA' | 'SALDO' }} datos
 */
export function registrarPago({ idTurno, metodoPago, monto, tipo }) {
  return postFormulario('/pagos/registrarPago', {
    metodoPago,
    monto: String(monto),
    fechaPago: ahoraLocal(),
    tipo,
    idTurno: String(idTurno),
  });
}

## src\pages\MaterialFormulario.jsx <a id="MaterialFormulario_jsx"></a>

### Dependencies

- `react`
- `../api/material`
- `./Materiales.css`

import { useState } from 'react';
import { CATEGORIAS, crearMaterial, modificarMaterial } from '../api/material';
import './Materiales.css';

//convierte un material del back en los textos que se muestran en los campos
function camposIniciales(material) {
  if (!material) {
    return { nombre: '', marca: '', categoria: '', stock: '0', precioUnitario: '', umbralMinimo: '0' };
  }
  return {
    nombre: material.nombre,
    marca: material.marca,
    categoria: material.categoria,
    stock: String(material.stock),
    precioUnitario: String(material.precioUnitario),
    umbralMinimo: String(material.umbralMinimo),
  };
}

function validar(campos) {
  if (campos.nombre.trim() === '') return 'El nombre es obligatorio.';
  if (campos.marca.trim() === '') return 'La marca es obligatoria.';
  return '';
}

/**
 * Formulario para crear un material (material = null) o modificar uno existente.
 * alGuardar recibe el mensaje de éxito; alCancelar vuelve a la lista sin guardar.
 * /
export default function MaterialFormulario({ material, alGuardar, alCancelar }) {
  const [campos, setCampos] = useState(() => camposIniciales(material));
  const [enviando, setEnviando] = useState(false);
  const [mensajeError, setMensajeError] = useState('');

  function alCambiar(evento) {
    const { name, value } = evento.target;
    setCampos((anteriores) => ({ ...anteriores, [name]: value }));
  }

  async function alEnviar(evento) {
    evento.preventDefault();
    setMensajeError('');

    const error = validar(campos);
    if (error) {
      setMensajeError(error);
      return;
    }

    const datos = {
      nombre: campos.nombre.trim(),
      marca: campos.marca.trim(),
      categoria: campos.categoria,
      stock: campos.stock,
      precioUnitario: campos.precioUnitario,
      umbralMinimo: campos.umbralMinimo,
    };

    setEnviando(true);
    try {
      if (material) {
        await modificarMaterial(material.id, datos);
        alGuardar('Material modificado correctamente.');
      } else {
        await crearMaterial(datos);
        alGuardar('Material creado correctamente.');
      }
    } catch (errorDelBack) {
      setMensajeError(errorDelBack instanceof Error ? errorDelBack.message : 'Ocurrió un error inesperado.');
      setEnviando(false);
    }
  }

  return (
    <main className="materiales materiales-formulario">
      <h1>{material ? 'Modificar material' : 'Nuevo material'}</h1>

      <form onSubmit={alEnviar} noValidate>
        <label htmlFor="nombre">Nombre</label>
        <input id="nombre" name="nombre" type="text" maxLength={100} value={campos.nombre} onChange={alCambiar} required />

        <label htmlFor="marca">Marca</label>
        <input id="marca" name="marca" type="text" maxLength={100} value={campos.marca} onChange={alCambiar} required />

        <label htmlFor="categoria">Categoría</label>
        <select id="categoria" name="categoria" value={campos.categoria} onChange={alCambiar} required>
          <option value="">Elegí una categoría</option>
          {CATEGORIAS.map((categoria) => (
            <option key={categoria.valor} value={categoria.valor}>
              {categoria.texto}
            </option>
          ))}
        </select>

        <label htmlFor="stock">Stock</label>
        <input id="stock" name="stock" type="number" min="0" step="1" value={campos.stock} onChange={alCambiar} required />

        <label htmlFor="precioUnitario">Precio unitario</label>
        <input
          id="precioUnitario"
          name="precioUnitario"
          type="number"
          min="0"
          max="99999999.99"
          step="0.01"
          value={campos.precioUnitario}
          onChange={alCambiar}
          required
        />

        <label htmlFor="umbralMinimo">Umbral mínimo de stock</label>
        <input id="umbralMinimo" name="umbralMinimo" type="number" min="0" step="1" value={campos.umbralMinimo} onChange={alCambiar} required />
        <small>Cuando el stock llega a este número o menos, el material aparece como "Stock bajo".</small>

        <div className="botones-formulario">
          <button type="submit" disabled={enviando}>
            {enviando ? 'Guardando…' : 'Guardar'}
          </button>
          <button type="button" className="secundario" onClick={alCancelar} disabled={enviando}>
            Cancelar
          </button>
        </div>
      </form>

      {mensajeError && <p className="mensaje mensaje-error" role="alert">{mensajeError}</p>}
    </main>
  );
}
## src\pages\RegistroCliente.jsx <a id="RegistroCliente_jsx"></a>

### Dependencies

- `react-router-dom`
- `../api/clientes`
- `./FormularioCliente`

import { useNavigate } from 'react-router-dom';
import { registrarCliente } from '../api/clientes';
import FormularioCliente from './FormularioCliente';

export default function RegistroCliente() {
  const navigate = useNavigate();

  async function alGuardar(datos) {
    await registrarCliente(datos);
    return `Cliente "${datos.nombreCompleto}" registrado correctamente.`;
  }

  return (
    <FormularioCliente
      titulo="Registrar cliente"
      textoBoton="Registrar"
      textoEnviando="Registrando…"
      alGuardar={alGuardar}
      alVolver={() => navigate('/clientes')}
    />
  );
}

## src\components\Seccion.jsx <a id="Seccion_jsx"></a>

### Dependencies

- `./Panel.css`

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

## src\api\servicio.js <a id="servicio_js"></a>

### Dependencies

- `./cliente`

import { borrar, getJson, postFormulario, putFormulario } from './cliente';

//arma los campos que espera el back; las listas van como ids separados por coma ("3,5")
function aFormulario(servicio) {
  return {
    nombre: servicio.nombre,
    tiempoEstimado: servicio.tiempoEstimado,
    precioBase: servicio.precioBase,
    esteticistasHabilitadas: servicio.idsEsteticistas.join(','),
    materiales: servicio.idsMateriales.join(','),
  };
}

export async function listarServicios() {
  const respuesta = await getJson('/studio/servicios');
  if (!respuesta) {
    throw new Error('Tu sesión expiró. Volvé a iniciar sesión.');
  }
  const comando = respuesta.commands?.find((item) => item.id === 'listarServicios');
  return comando?.parametro ?? [];
}

//esteticistas y materiales para elegir en el formulario (los manda el back en vistaConectada)
export async function obtenerOpcionesServicio() {
  const respuesta = await getJson('/studio/vistaConectada');
  if (!respuesta) {
    throw new Error('Tu sesión expiró. Volvé a iniciar sesión.');
  }
  const buscar = (id) => respuesta.commands?.find((item) => item.id === id)?.parametro ?? [];
  return { esteticistas: buscar('esteticistas'), materiales: buscar('materiales') };
}

export function crearServicio(servicio) {
  return postFormulario('/studio/servicios/crear', aFormulario(servicio));
}

export function modificarServicio(id, servicio) {
  return putFormulario(`/studio/servicios/${id}`, aFormulario(servicio));
}

export function eliminarServicio(id) {
  return borrar(`/studio/servicios/${id}`);
}

## src\pages\ServicioRuta.jsx <a id="ServicioRuta_jsx"></a>

### Dependencies

- `react`
- `react-router-dom`
- `../api/servicio`
- `./ServicioFormulario`
- `./Materiales.css`

import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { listarServicios } from '../api/servicio';
import ServicioFormulario from './ServicioFormulario';
import './Materiales.css';

//Ruta del formulario de servicio: /servicios/nuevo (alta) o /servicios/:id/editar (modificación)
export default function ServicioRuta() {
  const { id } = useParams();
  const navigate = useNavigate();
  // undefined = cargando, null = no existe, objeto = servicio a modificar
  const [servicio, setServicio] = useState(id ? undefined : null);
  const [errorCarga, setErrorCarga] = useState('');

  useEffect(() => {
    if (!id) return undefined;
    let activo = true;
    listarServicios()
      .then((lista) => {
        if (activo) setServicio(lista.find((m) => String(m.id) === id) ?? null);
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
      <main className="materiales">
        <p className="mensaje mensaje-error" role="alert">{errorCarga}</p>
        <Link to="/servicios">← Volver a la lista</Link>
      </main>
    );
  }

  if (servicio === undefined) return <p className="cargando">Cargando…</p>;

  if (id && servicio === null) {
    return (
      <main className="materiales">
        <p>No se encontró el servicio.</p>
        <Link to="/servicios">← Volver a la lista</Link>
      </main>
    );
  }

  return (
    <ServicioFormulario
      servicio={servicio}
      alGuardar={(mensajeOk) => navigate('/servicios', { state: { mensajeOk } })}
      alCancelar={() => navigate('/servicios')}
    />
  );
}

## src\pages\resumenDeHoy.js <a id="resumenDeHoy_js"></a>

### Dependencies

- `../api/turnos`

import { aMinutos } from '../api/turnos';

/**
 * Resume los turnos de hoy: cuántos hay, cuántos se realizaron y cuál es el próximo.
 * Los cancelados no cuentan. El próximo es el primero que empieza desde la hora actual
 * y todavía no se marcó como realizado ni como inasistencia.
 *
 * @param {Array} turnosDeHoy turnos normalizados de un solo día
 * @param {number} ahoraEnMinutos minutos desde las 00:00
 */
export function resumirHoy(turnosDeHoy, ahoraEnMinutos) {
  const vigentes = turnosDeHoy
    .filter((t) => t.estado !== 'CANCELADO')
    .sort((a, b) => aMinutos(a.hora) - aMinutos(b.hora));

  const proximo =
    vigentes.find(
      (t) => aMinutos(t.hora) >= ahoraEnMinutos && t.estado !== 'REALIZADO' && t.estado !== 'NO_ASISTIO',
    ) ?? null;

  return {
    total: vigentes.length,
    realizados: vigentes.filter((t) => t.estado === 'REALIZADO').length,
    proximo,
  };
}

/** Cantidad de turnos que están sin confirmar (seña sin pagar). */
export function contarSinConfirmar(turnos) {
  return turnos.filter((t) => t.estado === 'SIN_CONFIRMAR').length;
}

## src\pages\RegistroEsteticista.jsx <a id="RegistroEsteticista_jsx"></a>

### Dependencies

- `react`
- `../api/acceso`
- `./RegistroEsteticista.css`

import { useState } from 'react';
import { registrarEsteticista } from '../api/acceso';
import './RegistroEsteticista.css';

const DATOS_VACIOS = {
  email: '',
  nombreUsuario: '',
  password: "[REDACTED]",
  nombreCompleto: '',
};

export default function RegistroEsteticista() {
  const [datos, setDatos] = useState(DATOS_VACIOS);
  const [enviando, setEnviando] = useState(false);
  const [mensajeOk, setMensajeOk] = useState('');
  const [mensajeError, setMensajeError] = useState('');

  function alCambiar(evento) {
    const { name, value } = evento.target;
    setDatos((anteriores) => ({ ...anteriores, [name]: value }));
  }

  async function alEnviar(evento) {
    evento.preventDefault();
    setMensajeOk('');
    setMensajeError('');
    setEnviando(true);

    try {
      await registrarEsteticista(datos);
      setMensajeOk(`Esteticista "${datos.nombreCompleto}" registrada correctamente.`);
      setDatos(DATOS_VACIOS);
    } catch (error) {
      setMensajeError(error instanceof Error ? error.message : 'Ocurrió un error inesperado.');
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className="registro">
      <h1>Registrar esteticista</h1>

      <form onSubmit={alEnviar}>
        <label htmlFor="nombreCompleto">Nombre completo</label>
        <input
          id="nombreCompleto"
          name="nombreCompleto"
          type="text"
          value={datos.nombreCompleto}
          onChange={alCambiar}
          required
        />

        <label htmlFor="email">Mail</label>
        <input
          id="email"
          name="email"
          type="email"
          value={datos.email}
          onChange={alCambiar}
          required
        />

        <label htmlFor="nombreUsuario">Nombre de usuario</label>
        <input
          id="nombreUsuario"
          name="nombreUsuario"
          type="text"
          value={datos.nombreUsuario}
          onChange={alCambiar}
          required
        />

        <label htmlFor="password">Contraseña</label>
        <input
          id="password"
          name="password"
          type="password"
          value={datos.password}
          onChange={alCambiar}
          autoComplete="new-password"
          required
        />

        <button type="submit" disabled={enviando}>
          {enviando ? 'Registrando…' : 'Registrar'}
        </button>
      </form>

      {mensajeOk && <p className="mensaje mensaje-ok" role="status">{mensajeOk}</p>}
      {mensajeError && <p className="mensaje mensaje-error" role="alert">{mensajeError}</p>}
    </main>
  );
}

## src\pages\ServicioFormulario.jsx <a id="ServicioFormulario_jsx"></a>

### Dependencies

- `react`
- `../api/servicio`
- `./Materiales.css`

import { useEffect, useState } from 'react';
import { crearServicio, modificarServicio, obtenerOpcionesServicio } from '../api/servicio';
import './Materiales.css';

//convierte un servicio del back en los valores que se muestran en los campos
function camposIniciales(servicio) {
  if (!servicio) {
    return { nombre: '', tiempoEstimado: '', precioBase: '', idsEsteticistas: [], idsMateriales: [] };
  }
  return {
    nombre: servicio.nombre,
    tiempoEstimado: String(servicio.tiempoEstimado),
    precioBase: String(servicio.precioBase),
    idsEsteticistas: servicio.esteticistasHabilitadas.map((esteticista) => esteticista.id),
    idsMateriales: servicio.materiales.map((material) => material.id),
  };
}

function validar(campos) {
  if (campos.nombre.trim() === '') return 'El nombre es obligatorio.';
  if (!(Number(campos.tiempoEstimado) > 0)) return 'El tiempo estimado tiene que ser mayor a cero.';
  if (campos.precioBase === '' || Number(campos.precioBase) < 0) return 'El precio base no puede ser negativo.';
  return '';
}

/**
 * Formulario para crear un servicio (servicio = null) o modificar uno existente.
 * alGuardar recibe el mensaje de éxito; alCancelar vuelve a la lista sin guardar.
 * /
export default function ServicioFormulario({ servicio, alGuardar, alCancelar }) {
  const [campos, setCampos] = useState(() => camposIniciales(servicio));
  // null = todavía cargando las esteticistas y materiales para elegir
  const [opciones, setOpciones] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const [mensajeError, setMensajeError] = useState('');

  useEffect(() => {
    let activo = true;
    obtenerOpcionesServicio()
      .then((datos) => {
        if (activo) setOpciones(datos);
      })
      .catch((error) => {
        if (activo) setMensajeError(error instanceof Error ? error.message : 'No se pudieron cargar las opciones.');
      });
    return () => {
      activo = false;
    };
  }, []);

  function alCambiar(evento) {
    const { name, value } = evento.target;
    setCampos((anteriores) => ({ ...anteriores, [name]: value }));
  }

  //agrega o saca un id de la lista (idsEsteticistas o idsMateriales) al tildar un checkbox
  function alternar(lista, id) {
    setCampos((anteriores) => {
      const ids = anteriores[lista];
      const nuevos = ids.includes(id) ? ids.filter((otro) => otro !== id) : [...ids, id];
      return { ...anteriores, [lista]: nuevos };
    });
  }

  async function alEnviar(evento) {
    evento.preventDefault();
    setMensajeError('');

    const error = validar(campos);
    if (error) {
      setMensajeError(error);
      return;
    }

    const datos = { ...campos, nombre: campos.nombre.trim() };

    setEnviando(true);
    try {
      if (servicio) {
        await modificarServicio(servicio.id, datos);
        alGuardar('Servicio modificado correctamente.');
      } else {
        await crearServicio(datos);
        alGuardar('Servicio creado correctamente.');
      }
    } catch (errorDelBack) {
      setMensajeError(errorDelBack instanceof Error ? errorDelBack.message : 'Ocurrió un error inesperado.');
      setEnviando(false);
    }
  }

  const estiloOpcion = { display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'normal' };

  return (
    <main className="materiales materiales-formulario">
      <h1>{servicio ? 'Modificar servicio' : 'Nuevo servicio'}</h1>

      <form onSubmit={alEnviar} noValidate>
        <label htmlFor="nombre">Nombre</label>
        <input id="nombre" name="nombre" type="text" maxLength={100} value={campos.nombre} onChange={alCambiar} required />

        <label htmlFor="tiempoEstimado">Tiempo estimado (minutos)</label>
        <input
          id="tiempoEstimado"
          name="tiempoEstimado"
          type="number"
          min="1"
          step="1"
          value={campos.tiempoEstimado}
          onChange={alCambiar}
          required
        />

        <label htmlFor="precioBase">Precio base</label>
        <input
          id="precioBase"
          name="precioBase"
          type="number"
          min="0"
          max="99999999.99"
          step="0.01"
          value={campos.precioBase}
          onChange={alCambiar}
          required
        />

        {opciones === null && !mensajeError && <p>Cargando esteticistas y materiales…</p>}

        {opciones !== null && (
          <>
            <fieldset>
              <legend>Esteticistas habilitadas</legend>
              {opciones.esteticistas.length === 0 && <p>No hay esteticistas registradas.</p>}
              {opciones.esteticistas.map((esteticista) => (
                <label key={esteticista.id} style={estiloOpcion}>
                  <input
                    type="checkbox"
                    checked={campos.idsEsteticistas.includes(esteticista.id)}
                    onChange={() => alternar('idsEsteticistas', esteticista.id)}
                  />
                  {esteticista.nombreCompleto}
                </label>
              ))}
            </fieldset>

            <fieldset>
              <legend>Materiales que usa</legend>
              {opciones.materiales.length === 0 && <p>No hay materiales cargados.</p>}
              {opciones.materiales.map((material) => (
                <label key={material.id} style={estiloOpcion}>
                  <input
                    type="checkbox"
                    checked={campos.idsMateriales.includes(material.id)}
                    onChange={() => alternar('idsMateriales', material.id)}
                  />
                  {material.nombre} ({material.marca})
                </label>
              ))}
            </fieldset>
          </>
        )}

        <div className="botones-formulario">
          <button type="submit" disabled={enviando || opciones === null}>
            {enviando ? 'Guardando…' : 'Guardar'}
          </button>
          <button type="button" className="secundario" onClick={alCancelar} disabled={enviando}>
            Cancelar
          </button>
        </div>
      </form>

      {mensajeError && <p className="mensaje mensaje-error" role="alert">{mensajeError}</p>}
    </main>
  );
}

## src\api\resumen.js <a id="resumen_js"></a>

/**
 * Datos del resumen del panel del administrador que todavía no tienen endpoint en el back
 * (caja, pagos, sueldos y reportes). Por ahora devuelve datos de ejemplo.
 *
 * TODO: cuando existan los endpoints, se reemplaza el cuerpo por llamadas con `getJson` y el panel
 * no necesita cambios, siempre que se mantenga esta forma.
 *
 * Los datos que sí existen en el back (turnos y materiales) no pasan por acá.
 *
 * @returns {Promise<{
 *   mes: {
 *     ingresos: number,
 *     egresos: number,
 *     saldoAcumulado: number,
 *     serviciosRealizados: number,
 *     serviciosRealizadosMesAnterior: number
 *   },
 *   pendientes: { pagosAtrasados: number, sueldosPendientes: number },
 *   ingresosPorEsteticista: Array<{ nombre: string, valor: number }>,
 *   serviciosMasPedidos: Array<{ nombre: string, valor: number }>,
 *   ingresosPorMetodo: Array<{ nombre: string, valor: number }>
 * }>}
 */
export async function obtenerResumenDelMes() {
  return {
    mes: {
      ingresos: 22550,
      egresos: 14600,
      saldoAcumulado: 102238,
      serviciosRealizados: 20,
      serviciosRealizadosMesAnterior: 16,
    },
    pendientes: { pagosAtrasados: 2400, sueldosPendientes: 11030 },
    ingresosPorEsteticista: [
      { nombre: 'Camila', valor: 12300 },
      { nombre: 'Ana Rodríguez', valor: 6250 },
      { nombre: 'Lucía Fernández', valor: 4000 },
    ],
    serviciosMasPedidos: [
      { nombre: 'Limpieza facial', valor: 8 },
      { nombre: 'Perfilado de cejas', valor: 6 },
      { nombre: 'Depilación láser', valor: 4 },
    ],
    ingresosPorMetodo: [
      { nombre: 'Efectivo', valor: 9800 },
      { nombre: 'Transferencia', valor: 8450 },
      { nombre: 'Mercado Pago', valor: 3000 },
      { nombre: 'Tarjeta', valor: 1300 },
    ],
  };
}

/**
 * Cobros de la esteticista con sesión iniciada, del mes en curso.
 * Todavía no existe el endpoint (comisiones, propinas y pagos): por ahora devuelve datos de ejemplo.
 *
 * Las propinas están incluidas en `totalDelMes` y se informan aparte en `propinasDelMes`.
 * `pendienteDeCobrar` es la parte del total que todavía no le pagaron.
 *
 * TODO: reemplazar el cuerpo por una llamada con `getJson` cuando exista el endpoint.
 *
 * @returns {Promise<{ totalDelMes: number, propinasDelMes: number, pendienteDeCobrar: number }>}
 */
export async function obtenerMisCobros() {
  return { totalDelMes: 14200, propinasDelMes: 1350, pendienteDeCobrar: 4800 };
}

## src\pages\resumenDelMes.js <a id="resumenDelMes_js"></a>

### Dependencies

- `./fechas`

import { aFecha, aTexto, sumarDias } from './fechas';

/** Días hacia adelante que cuentan como "esta semana" para avisar de turnos sin confirmar. */
export const DIAS_SEMANA = 7;

/**
 * Rango de fechas a pedir al back para armar el panel: desde el primer día del mes anterior
 * (para comparar) hasta fin de mes o el final de la semana, lo que llegue más lejos.
 * /
export function rangoDeConsulta(hoyTexto) {
  const h = aFecha(hoyTexto);
  const inicioMesAnterior = aTexto(new Date(h.getFullYear(), h.getMonth() - 1, 1));
  const finDeMes = aTexto(new Date(h.getFullYear(), h.getMonth() + 1, 0));
  const finDeSemana = sumarDias(hoyTexto, DIAS_SEMANA);
  return { desde: inicioMesAnterior, hasta: finDeMes > finDeSemana ? finDeMes : finDeSemana };
}

/**
 * Cuenta turnos del mes en curso y del mes anterior a partir de los turnos del rango de consulta.
 * Las fechas son texto 'YYYY-MM-DD', así que se comparan como texto.
 *
 * @param {Array} turnos turnos normalizados
 * @param {string} hoyTexto fecha de hoy 'YYYY-MM-DD'
 */
export function resumirMes(turnos, hoyTexto) {
  const h = aFecha(hoyTexto);
  const mes = hoyTexto.slice(0, 7);
  const mesAnterior = aTexto(new Date(h.getFullYear(), h.getMonth() - 1, 1)).slice(0, 7);
  const finDeSemana = sumarDias(hoyTexto, DIAS_SEMANA);

  const contar = (filtro) => turnos.filter(filtro).length;
  return {
    realizados: contar((t) => t.fecha.startsWith(mes) && t.estado === 'REALIZADO'),
    realizadosMesAnterior: contar((t) => t.fecha.startsWith(mesAnterior) && t.estado === 'REALIZADO'),
    canceladosOAusencias: contar(
      (t) => t.fecha.startsWith(mes) && (t.estado === 'CANCELADO' || t.estado === 'NO_ASISTIO'),
    ),
    sinConfirmarEstaSemana: contar(
      (t) => t.estado === 'SIN_CONFIRMAR' && t.fecha >= hoyTexto && t.fecha <= finDeSemana,
    ),
  };
}

## src\components\TarjetaHoy.jsx <a id="TarjetaHoy_jsx"></a>

### Dependencies

- `../pages/fechas`
- `../pages/resumenDeHoy`
- `./MensajeCarga`
- `./Panel.css`

import { hoy } from '../pages/fechas';
import { resumirHoy } from '../pages/resumenDeHoy';
import MensajeCarga from './MensajeCarga';
import './Panel.css';

function ahoraEnMinutos() {
  const ahora = new Date();
  return ahora.getHours() * 60 + ahora.getMinutes();
}

/**
 * Próximo turno del día y cantidad de turnos de hoy.
 *
 * @param {{ turnos: Array | null, error: string, mostrarEsteticista?: boolean }} props
 * turnos es null mientras carga; si el panel es de una sola esteticista, mostrarEsteticista va en false
 */
export default function TarjetaHoy({ turnos, error, mostrarEsteticista = true }) {
  if (turnos === null) return <MensajeCarga datos={turnos} error={error} />;

  const deHoy = turnos.filter((t) => t.fecha === hoy());
  const { total, realizados, proximo } = resumirHoy(deHoy, ahoraEnMinutos());

  return (
    <div className="panel-tarjeta proximo">
      <div>
        <span className="dato-titulo">Próximo turno</span>
        {proximo ? (
          <>
            <p className="proximo-principal">
              {proximo.hora} · {proximo.clienteNombre || 'Sin nombre'} · {proximo.servicioNombre}
            </p>
            <p className="proximo-secundario">
              {mostrarEsteticista ? `con ${proximo.esteticistaNombre} · ` : ''}hasta las {proximo.horaFin}
            </p>
          </>
        ) : (
          <p className="proximo-principal">No quedan turnos para hoy</p>
        )}
      </div>
      <div>
        <span className="dato-titulo">Turnos de hoy</span>
        <p className="proximo-principal">
          {total} ({realizados} {realizados === 1 ? 'realizado' : 'realizados'})
        </p>
      </div>
    </div>
  );
}

## src\pages\TurnoDetalle.jsx <a id="TurnoDetalle_jsx"></a>

### Dependencies

- `react`
- `./estados`
- `./fechas`
- `../api/pagos`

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
export default function TurnoDetalle({ turno, esAdmin, alCambiar, alCerrar }) {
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

## src\components\TarjetaDato.jsx <a id="TarjetaDato_jsx"></a>

### Dependencies

- `./Panel.css`

import './Panel.css';

/** Tarjeta con un título chico, un valor grande y, si hay, una línea de detalle abajo. */
export default function TarjetaDato({ titulo, valor, detalle }) {
  return (
    <div className="panel-tarjeta">
      <span className="dato-titulo">{titulo}</span>
      <strong className="dato-valor">{valor}</strong>
      {detalle && <span className="dato-detalle">{detalle}</span>}
    </div>
  );
}

## src\pages\Servicios.jsx <a id="Servicios_jsx"></a>

### Dependencies

- `react`
- `react-router-dom`
- `../api/servicio`
- `./Materiales.css`

import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { eliminarServicio, listarServicios } from '../api/servicio';
import './Materiales.css';

const formatoPrecio = new Intl.NumberFormat('es-UY', { style: 'currency', currency: 'UYU' });

function mensajeDe(error) {
  return error instanceof Error ? error.message : 'Ocurrió un error inesperado.';
}

//junta los nombres de una lista en un texto, o un guion si está vacía
function nombresDe(lista, campo) {
  return lista.length === 0 ? '—' : lista.map((item) => item[campo]).join(', ');
}

export default function Servicios() {
  const navigate = useNavigate();
  const location = useLocation();
  //null = todavía cargando la lista
  const [servicios, setServicios] = useState(null);
  const [errorCarga, setErrorCarga] = useState('');
  const [busqueda, setBusqueda] = useState('');
  //si se llegó desde el formulario, trae el mensaje de éxito en el estado de la navegación
  const [mensajeOk, setMensajeOk] = useState(location.state?.mensajeOk ?? '');
  const [mensajeError, setMensajeError] = useState('');
  //id del servicio que está pidiendo confirmación para eliminar
  const [confirmandoId, setConfirmandoId] = useState(null);
  const [eliminando, setEliminando] = useState(false);

  //El mensaje ya se copió al estado local: se saca del historial para que no reaparezca al recargar
  useEffect(() => {
    if (location.state?.mensajeOk) navigate(location.pathname, { replace: true, state: null });
  }, [location, navigate]);

  //lista que se carga al abrir la pantalla
  useEffect(() => {
    let activo = true;
    listarServicios()
      .then((lista) => {
        if (activo) setServicios(lista);
      })
      .catch((error) => {
        if (activo) setErrorCarga(mensajeDe(error));
      });
    return () => {
      activo = false;
    };
  }, []);

  async function recargar() {
    try {
      setServicios(await listarServicios());
      setErrorCarga('');
    } catch (error) {
      setErrorCarga(mensajeDe(error));
    }
  }

  async function alEliminar(servicio) {
    setMensajeOk('');
    setMensajeError('');
    setEliminando(true);
    try {
      await eliminarServicio(servicio.id);
      setConfirmandoId(null);
      setMensajeOk(`Servicio "${servicio.nombre}" eliminado.`);
      await recargar();
    } catch (error) {
      setMensajeError(mensajeDe(error));
    } finally {
      setEliminando(false);
    }
  }

  function abrirFormulario(servicio) {
    navigate(servicio ? `/servicios/${servicio.id}/editar` : '/servicios/nuevo');
  }

  const texto = busqueda.trim().toLowerCase();
  const visibles = (servicios ?? []).filter(
    (servicio) => texto === '' || servicio.nombre.toLowerCase().includes(texto),
  );

  return (
    <main className="materiales">
      <div className="materiales-encabezado">
        <h1>Servicios</h1>
        <button type="button" onClick={() => abrirFormulario(null)}>
          Nuevo servicio
        </button>
      </div>

      {mensajeOk && <p className="mensaje mensaje-ok" role="status">{mensajeOk}</p>}
      {mensajeError && <p className="mensaje mensaje-error" role="alert">{mensajeError}</p>}

      {errorCarga && (
        <p className="mensaje mensaje-error" role="alert">
          {errorCarga}{' '}
          <button type="button" className="enlace" onClick={recargar}>
            Reintentar
          </button>
        </p>
      )}

      {servicios === null && !errorCarga && <p>Cargando servicios…</p>}

      {servicios !== null && (
        <>
          <div className="materiales-filtros">
            <input
              type="search"
              placeholder="Buscar por nombre"
              aria-label="Buscar por nombre"
              value={busqueda}
              onChange={(evento) => setBusqueda(evento.target.value)}
            />
          </div>

          {servicios.length === 0 ? (
            <p>Todavía no hay servicios cargados. Usá "Nuevo servicio" para agregar el primero.</p>
          ) : visibles.length === 0 ? (
            <p>No hay servicios que coincidan con la búsqueda.</p>
          ) : (
            <div className="tabla-contenedor">
              <table className="tabla-materiales">
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th className="numero">Duración</th>
                    <th className="numero">Precio base</th>
                    <th>Esteticistas habilitadas</th>
                    <th>Materiales</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {visibles.map((servicio) => (
                    <tr key={servicio.id}>
                      <td>{servicio.nombre}</td>
                      <td className="numero">{servicio.tiempoEstimado} min</td>
                      <td className="numero">{formatoPrecio.format(servicio.precioBase)}</td>
                      <td>{nombresDe(servicio.esteticistasHabilitadas, 'nombreCompleto')}</td>
                      <td>{nombresDe(servicio.materiales, 'nombre')}</td>
                      <td className="acciones">
                        {confirmandoId === servicio.id ? (
                          <>
                            <span>¿Eliminar?</span>
                            <button
                              type="button"
                              className="peligro"
                              onClick={() => alEliminar(servicio)}
                              disabled={eliminando}
                            >
                              {eliminando ? 'Eliminando…' : 'Sí, eliminar'}
                            </button>
                            <button
                              type="button"
                              className="secundario"
                              onClick={() => setConfirmandoId(null)}
                              disabled={eliminando}
                            >
                              No
                            </button>
                          </>
                        ) : (
                          <>
                            <button type="button" className="secundario" onClick={() => abrirFormulario(servicio)}>
                              Modificar
                            </button>
                            <button
                              type="button"
                              className="peligro-suave"
                              onClick={() => {
                                setMensajeOk('');
                                setMensajeError('');
                                setConfirmandoId(servicio.id);
                              }}
                            >
                              Eliminar
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </main>
  );
}
## src\hooks\useCarga.js <a id="useCarga_js"></a>

### Dependencies

- `react`

import { useEffect, useState } from 'react';

/**
 * Ejecuta una función asíncrona al montar el componente y devuelve su resultado.
 * `cargar` tiene que ser estable (definida fuera del componente), si no se vuelve a pedir en cada render.
 *
 * @template T
 * @param {() => Promise<T>} cargar
 * @returns {{ datos: T | null, error: string }} datos es null mientras carga o si falló
 */
export function useCarga(cargar) {
  const [estado, setEstado] = useState({ datos: null, error: '' });

  useEffect(() => {
    let activo = true;
    cargar()
      .then((datos) => {
        if (activo) setEstado({ datos, error: '' });
      })
      .catch((error) => {
        if (activo) {
          setEstado({ datos: null, error: error instanceof Error ? error.message : 'No se pudo cargar.' });
        }
      });
    return () => {
      activo = false;
    };
  }, [cargar]);

  return estado;
}

## src\api\turnos.js <a id="turnos_js"></a>

### Dependencies

- `./cliente`
- `./listas`

import { getJson, postFormulario, putFormulario } from './cliente';
import { aLista } from './listas';

const RUTA = '/agenda/turnos';

// Estados del back: SIN_CONFIRMAR, CONFIRMADO, REALIZADO, NO_ASISTIO y CANCELADO.
// Solo un turno cancelado deja libre a la esteticista (igual que la regla de solapamiento del back).
export const ESTADOS_QUE_LIBERAN = ['CANCELADO'];
// El back solo deja modificar o cancelar turnos en estos estados
export const ESTADOS_EDITABLES = ['SIN_CONFIRMAR', 'CONFIRMADO'];

// Por ahora un turno tiene que terminar a las 23:00 como máximo (igual que el back; horario a definir con Camila)
export const HORA_LIMITE = '23:00';

/** Pasa 'HH:mm' a minutos desde las 00:00. */
export function aMinutos(hora) {
  const [h, m] = hora.split(':').map(Number);
  return h * 60 + m;
}

export const HORA_LIMITE_MINUTOS = aMinutos(HORA_LIMITE);

/** El back manda la hora como 'HH:mm:ss'; en el front se usa 'HH:mm'. */
function recortarHora(hora) {
  return hora ? String(hora).slice(0, 5) : '';
}

/** Convierte un TurnoDto del back en el turno que usa el front. */
export function normalizarTurno(t) {
  const hora = recortarHora(t.hora);
  const horaFin = recortarHora(t.horaFin);
  const duracionMin = hora && horaFin ? Math.max(aMinutos(horaFin) - aMinutos(hora), 0) : 0;

  return {
    id: t.id,
    fecha: t.fecha,
    hora,
    horaFin,
    duracionMin,
    estado: t.estado,
    destinoSenia: t.destinoSenia ?? null,
    fechaVencimientoSenia: t.fechaVencimientoSenia ?? null,
    esteticistaId: t.idEsteticista,
    esteticistaNombre: t.nombreEsteticista ?? '',
    servicioId: t.idServicio,
    servicioNombre: t.nombreServicio ?? '',
    clienteId: t.idCliente ?? null,
    clienteNombre: t.nombreCliente ?? '',
    telefono: t.telefonoCliente ?? '',
    mail: t.mailCliente ?? '',
    precioFinal: t.precioFinal,
    montoPagado: Number(t.montoPagado ?? 0),
    metodoPago: t.metodoPago ?? null,
  };
}

/** Seña mínima de un turno: el 50% del precio final, redondeado hacia arriba al centavo. */
export function seniaMinima(precioFinal) {
  return Math.ceil(Number(precioFinal) * 50) / 100;
}

/** Cuánto falta pagar de un turno (nunca menos de 0). */
export function montoPendiente(turno) {
  return Math.max(Math.round((Number(turno.precioFinal) - turno.montoPagado) * 100) / 100, 0);
}

/** Inicio del turno como Date (hora local). */
export function inicioDelTurno(turno) {
  return new Date(`${turno.fecha}T${turno.hora}:00`);
}

/** Dos intervalos se pisan si uno empieza antes de que termine el otro. */
function sePisan(a, b) {
  const inicioA = aMinutos(a.hora);
  const inicioB = aMinutos(b.hora);
  return inicioA < inicioB + b.duracionMin && inicioB < inicioA + a.duracionMin;
}

/**
 * De las esteticistas habilitadas para el servicio, devuelve las que están libres en ese horario.
 * Una esteticista no está libre si tiene un turno que se pisa o un horario bloqueado (bloqueos, con la misma forma que un turno).
 * Es una ayuda para no ofrecer horarios ocupados: el que decide es el back.
 * Si la lista viene vacía no se puede agendar ese turno.
 *
 * @param {{ servicio: { esteticistasHabilitadas: Array<{ id: number }> }, turnos: Array, bloqueos?: Array, fecha: string, hora: string, duracionMin: number }} datos
 */
export function esteticistasLibres({ servicio, turnos, bloqueos = [], fecha, hora, duracionMin }) {
  return servicio.esteticistasHabilitadas.filter(
    (esteticista) =>
      !turnos.some(
        (t) =>
          t.esteticistaId === esteticista.id &&
          t.fecha === fecha &&
          !ESTADOS_QUE_LIBERAN.includes(t.estado) &&
          sePisan(t, { hora, duracionMin }),
      ) &&
      !bloqueos.some(
        (b) => b.esteticistaId === esteticista.id && b.fecha === fecha && sePisan(b, { hora, duracionMin }),
      ),
  );
}

/**
 * Devuelve los turnos entre dos fechas ('YYYY-MM-DD', ambas incluidas), ordenados por fecha y hora.
 * Una esteticista solo recibe los suyos.
 *
 * @returns {Promise<Array<ReturnType<typeof normalizarTurno>>>}
 */
export async function listarTurnos(desde, hasta) {
  const parametros = new URLSearchParams({ desde, hasta });
  const respuesta = await getJson(`${RUTA}?${parametros}`);
  return aLista(respuesta, 'listarTurnos').map(normalizarTurno);
}

/**
 * Crea un turno. La clienta se busca por teléfono; si no existe el back la crea con el nombre y el mail.
 * duracionMin es opcional: sin ella el back usa la del servicio.
 *
 * @param {{ idServicio: number, idEsteticista: number, fecha: string, hora: string, duracionMin: number, nombreCliente: string, telefonoCliente: string, mailCliente: string, metodoPago: string }} datos
 */
export function crearTurno(datos) {
  return postFormulario(`${RUTA}/crear`, datos);
}

/**
 * Modifica un turno (fecha, hora, esteticista, servicio y, si se indica, la duración).
 *
 * @param {number} id
 * @param {{ idServicio: number, idEsteticista: number, fecha: string, hora: string, duracionMin?: number, metodoPago?: string }} datos
 */
export function modificarTurno(id, datos) {
  return putFormulario(`${RUTA}/${id}`, datos);
}

/**
 * Cancela un turno. El back decide qué pasa con la seña según la anticipación:
 * devolverSenia solo se puede marcar si hay seña y se cancela con más de 24 horas.
 *
 * @param {number} id
 * @param {boolean} devolverSenia
 */
export function cancelarTurno(id, devolverSenia = false) {
  return putFormulario(`${RUTA}/${id}/cancelar`, { devolverSenia: String(devolverSenia) });
}
/**
 * La administradora marca que la clienta no vino (solo con el turno confirmado y ya empezado).
 * destinoSenia: 'RETENIDA' (por defecto en el back), 'DEVUELTA' o 'SALDO_A_FAVOR'.
 *
 * @param {number} id
 * @param {'RETENIDA' | 'DEVUELTA' | 'SALDO_A_FAVOR'} destinoSenia
 */
export function marcarNoAsistio(id, destinoSenia = 'RETENIDA') {
  return putFormulario(`${RUTA}/${id}/noasistio`, { destinoSenia });
}
## src\pages\Agenda.css <a id="Agenda_css"></a>

.agenda {
  max-width: 1000px;
  margin: 2rem auto;
  padding: 0 1rem;
}

.agenda-encabezado,
.agenda-navegacion {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-wrap: wrap;
}

.agenda-encabezado {
  justify-content: space-between;
}

.agenda-fecha {
  margin: 0 0 0 0.5rem;
  font-size: 1.1rem;
  text-transform: capitalize;
}

.agenda button {
  padding: 0.5rem 0.9rem;
  font-size: 0.95rem;
  border-radius: 6px;
  cursor: pointer;
}

.agenda .boton-principal {
  border: none;
  background: #8a4fff;
  color: #fff;
}

.agenda .boton-secundario {
  border: 1px solid #8a4fff;
  background: transparent;
  color: #8a4fff;
}

.agenda .boton-peligro {
  border: 1px solid #b91c1c;
  background: transparent;
  color: #b91c1c;
}

.agenda button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.agenda input,
.agenda select,
.agenda textarea {
  padding: 0.5rem;
  font-size: 1rem;
  font-family: inherit;
  border: 1px solid #999;
  border-radius: 6px;
}

.agenda-cuerpo {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 300px;
  gap: 1.5rem;
  margin-top: 1rem;
  align-items: start;
}

@media (max-width: 760px) {
  .agenda-cuerpo {
    grid-template-columns: 1fr;
  }
}

/* Grilla horaria: 60 px por hora, todo posicionado con top y height */
.agenda-grilla {
  position: relative;
  border-top: 1px solid #ddd;
  background: repeating-linear-gradient(to bottom, #ddd 0, #ddd 1px, transparent 1px, transparent 60px);
}

.agenda-calendario {
  min-width: 0;
}

/* Nombres de las esteticistas, alineados con las columnas de la grilla */
.agenda-cabecera {
  display: flex;
  margin-left: 56px;
}

.agenda-esteticista {
  flex: 1;
  padding: 0.4rem 0;
  text-align: center;
  font-weight: 600;
  color: #8a4fff;
}

/* Un día completo mide 1440 px: se muestra en una ventana con scroll */
.agenda-scroll {
  max-height: 640px;
  overflow-y: auto;
  border-bottom: 1px solid #ddd;
}

.agenda-columnas {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 56px;
  right: 0;
  display: flex;
}

.agenda-columna {
  position: relative;
  flex: 1;
  border-left: 1px solid #ddd;
}

.agenda-hora {
  position: absolute;
  left: 0;
  width: 48px;
  transform: translateY(-0.6em);
  font-size: 0.8rem;
  color: #666;
  background: #fff;
}

.agenda .agenda-casillero {
  position: absolute;
  left: 0;
  right: 0;
  padding: 0;
  border: none;
  border-radius: 0;
  background: transparent;
}

.agenda .agenda-casillero:hover {
  background: #f1eaff;
}

.agenda .agenda-turno {
  position: absolute;
  left: 3px;
  right: 3px;
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding: 0.25rem 0.5rem;
  overflow: hidden;
  text-align: left;
  font-size: 0.85rem;
  border: 1px solid #bbb;
  border-left-width: 4px;
  background: #f3f3f3;
  color: #333;
}

/* Horario bloqueado: gris rayado, se dibuja sobre los casilleros para que no se pueda agendar encima */
.agenda .agenda-bloqueo {
  position: absolute;
  left: 3px;
  right: 3px;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding: 0.25rem 0.5rem;
  overflow: hidden;
  text-align: left;
  font-size: 0.85rem;
  border: 1px solid #8a8a8a;
  border-left-width: 4px;
  background: repeating-linear-gradient(135deg, #ececec, #ececec 8px, #dcdcdc 8px, #dcdcdc 16px);
  color: #444;
}

.agenda-turno.seleccionado,
.agenda-bloqueo.seleccionado {
  outline: 2px solid #8a4fff;
}

.agenda-acciones-encabezado {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

/* Colores por estado, los usan el bloque del calendario y la etiqueta del detalle.
   Los estados que no figuran acá se ven con el gris base de .agenda-turno. */
.estado-sin-confirmar {
  background: #fff4d6;
  border-color: #d9a400;
  color: #5c4500;
}

.estado-confirmado {
  background: #e3f6e8;
  border-color: #2f9e55;
  color: #14532d;
}

.estado-realizado {
  background: #e8ecf5;
  border-color: #5b6b8c;
  color: #2b3550;
}

.estado-no-asistio {
  background: #fdeaea;
  border-color: #c0392b;
  color: #7a1f16;
}

.estado-cancelado {
  background: #f3f3f3;
  border-color: #aaa;
  color: #777;
  text-decoration: line-through;
}

.agenda-panel {
  padding: 1rem;
  border: 1px solid #ddd;
  border-radius: 8px;
}

.agenda-panel h2 {
  margin-top: 0;
  font-size: 1.1rem;
}

.turno-formulario {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.turno-formulario label {
  font-weight: 600;
  margin-top: 0.4rem;
}

.turno-detalle dt {
  font-weight: 600;
  margin-top: 0.6rem;
}

.turno-detalle dd {
  margin: 0;
}

.etiqueta-estado {
  display: inline-block;
  padding: 0.1rem 0.5rem;
  border: 1px solid;
  border-radius: 999px;
  font-size: 0.85rem;
}

.agenda-acciones {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-top: 1rem;
}

.agenda-aviso {
  margin: 0;
  color: #666;
}

.agenda .mensaje-ok {
  background: #e3f6e8;
  color: #14532d;
}

.agenda-ayuda {
  font-size: 0.85rem;
  color: #666;
  margin: 0.25rem 0;
}

.agenda-casilla {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0.5rem 0 0.25rem;
}

.agenda-filtro {
  margin-left: auto;
  padding: 0.35rem 0.5rem;
  border: 1px solid #8a4fff;
  border-radius: 6px;
}
/* Bloques de acciones del detalle de un turno (pagos, inasistencia, cancelación) */
.turno-detalle .agenda-seccion {
  margin-top: 1rem;
  padding-top: 0.75rem;
  border-top: 1px solid #ddd;
}

.turno-detalle h3 {
  margin: 0 0 0.25rem;
  font-size: 1rem;
}

/* Colores por estado en el calendario (más específicos que .agenda .agenda-turno) */
.agenda .agenda-turno.estado-sin-confirmar {
  background: #fff4d6;
  border-color: #d9a400;
  color: #5c4500;
}

.agenda .agenda-turno.estado-confirmado {
  background: #e3f6e8;
  border-color: #2f9e55;
  color: #14532d;
}

.agenda .agenda-turno.estado-realizado {
  background: #e8ecf5;
  border-color: #5b6b8c;
  color: #2b3550;
}

.agenda .agenda-turno.estado-no-asistio {
  background: #fdeaea;
  border-color: #c0392b;
  color: #7a1f16;
}

## src\App.css <a id="App_css"></a>

.barra-sesion {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid #ddd;
}

.barra-sesion .navegacion,
.barra-sesion .usuario {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.barra-sesion button {
  padding: 0.4rem 0.8rem;
  border: 1px solid #8a4fff;
  border-radius: 6px;
  background: transparent;
  color: #8a4fff;
  cursor: pointer;
}

.contenido {
  max-width: 420px;
  margin: 3rem auto;
  padding: 0 1rem;
}

.cargando {
  text-align: center;
  margin-top: 3rem;
}

/* Barra superior: botón del menú y logo a la izquierda */
.barra-sesion .barra-izquierda {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.barra-sesion .boton-hamburguesa {
  padding: 0.3rem 0.7rem;
  font-size: 1.3rem;
  line-height: 1;
}

.logo-barra {
  display: block;
}
## src\pages\TurnoFormulario.jsx <a id="TurnoFormulario_jsx"></a>

### Dependencies

- `react`
- `../api/bloqueos`
- `../api/clientes`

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
 * /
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
 * /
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
## CONVENCIONES.md <a id="CONVENCIONES_md"></a>

# Convenciones del proyecto (front-end)

Reglas para trabajar en el repositorio del front-end de Kina Studio. Son las mismas del back-end en cuanto a ramas, commits y Pull Requests, más reglas propias de React.

## Ramas

- `main` está protegida: no se sube código directo, solo por Pull Request.
- Cada tarea va en una rama propia, creada desde `main` actualizada.
- Formato: `tipo/rfXX-descripcion-corta`, en minúsculas y con guiones.

| Tipo | Uso | Ejemplo |
|---|---|---|
| `feature/` | Funcionalidad nueva | `feature/rf01-registro-esteticista` |
| `fix/` | Corrección de un error | `fix/rf01-validacion-mail` |
| `docs/` | Documentación | `docs/readme-actualizado` |
| `chore/` | Configuración, dependencias, CI | `chore/actualiza-dependencias` |

## Commits

- Formato: `RF.XX: descripción en presente` (o `Docs:`, `Chore:`, `Fix:` si no corresponde a un requerimiento).
- Un commit por cambio con sentido propio; mensajes cortos y concretos.

```
RF.01: agrega formulario de registro de esteticista
Fix: muestra el mensaje de error que devuelve la API
Chore: actualiza dependencias de Vite
```

## Pull Requests

1. Antes de abrir el PR, correr `npm run lint` y `npm run build`: los dos sin errores.
2. El PR describe qué cambia y qué requerimiento cubre. Si cambia la interfaz, se adjunta una captura.
3. Tiene que pasar el check **Lint y build**.
4. Lo aprueba **la otra integrante** (nadie aprueba su propio PR). Aprobar no mergea.
5. Se mergea con **Squash and merge** y se borra la rama.

## Código

- Componentes: funciones de React en `PascalCase`, un componente por archivo, con el mismo nombre que el archivo (`FormularioEsteticista.jsx`).
- Funciones, variables y hooks en `camelCase`; los hooks propios empiezan con `use` (`useUsuarios`).
- Se usa JavaScript con módulos (`import` / `export`). Cuando no es obvio qué forma tienen los datos que entran o salen de una función de `src/api/`, se documenta con un comentario JSDoc.
- Las llamadas al back-end se hacen **solo** desde `src/api/`. Los componentes y páginas usan esas funciones, no hacen `fetch` directo.
- La URL de la API sale de `import.meta.env.VITE_API_URL`; nunca se escribe a mano en el código.
- Los componentes se mantienen chicos: si uno hace demasiado, se divide.
- Se borran los `console.log` y el código comentado antes del PR.
- Texto de la interfaz en español.

## Seguridad

- **Nunca** se sube el archivo `.env` ni se escriben claves o tokens en el código.
- No se guardan contraseñas ni datos sensibles en `localStorage`.
- Todo lo que empieza con `VITE_` queda visible en el navegador: no va ahí nada secreto.
- La validación que importa (permisos, datos válidos) la hace el back-end. El front valida solo para dar mejor experiencia al usuario.

## Definición de terminado

Una tarea está terminada cuando:

- [ ] Cumple el requerimiento y funciona contra el back-end real.
- [ ] `npm run lint` y `npm run build` terminan sin errores.
- [ ] El check **Lint y build** está en verde.
- [ ] El PR fue aprobado por la otra integrante y mergeado con *squash*.
- [ ] La tarea en Jira está actualizada, con las horas registradas.

## src\index.css <a id="index_css"></a>

:root {
  font-family: system-ui, Avenir, Helvetica, Arial, sans-serif;
  line-height: 1.5;
}

body {
  margin: 0;
}

## index.html <a id="index_html"></a>

### Dependencies

- `/src/main.jsx`

<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>kinastudio-frontend</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>

## src\pages\Clientes.css <a id="Clientes_css"></a>

.clientes {
  max-width: 800px;
  margin: 3rem auto;
  padding: 0 1rem;
}

.clientes-encabezado {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.clientes table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 1rem;
}

.clientes th,
.clientes td {
  text-align: left;
  padding: 0.6rem;
  border-bottom: 1px solid #ddd;
}

.clientes th {
  color: #8a4fff;
  font-weight: 600;
}

.clientes .acciones {
  display: flex;
  gap: 0.5rem;
}

/* Botones */
.clientes button {
  padding: 0.5rem 0.9rem;
  font-size: 0.95rem;
  border-radius: 6px;
  cursor: pointer;
}

.clientes .boton-principal {
  border: none;
  background: #8a4fff;
  color: #fff;
}

.clientes .boton-secundario {
  border: 1px solid #8a4fff;
  background: transparent;
  color: #8a4fff;
}

.clientes .boton-peligro {
  border: 1px solid #b91c1c;
  background: transparent;
  color: #b91c1c;
}

.clientes button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.clientes button.enlace {
  padding: 0;
  border: none;
  background: none;
  color: #8a4fff;
  text-decoration: underline;
}

/* Formulario de registrar / modificar */
.formulario-cliente {
  max-width: 420px;
}

.formulario-cliente form {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.formulario-cliente label {
  font-weight: 600;
  margin-top: 0.5rem;
}

.formulario-cliente input,
.formulario-cliente textarea {
  padding: 0.6rem;
  font-size: 1rem;
  font-family: inherit;
  border: 1px solid #999;
  border-radius: 6px;
}

.formulario-cliente .boton-principal {
  margin-top: 1rem;
  padding: 0.7rem;
  font-size: 1rem;
}

/* Panel con la información de un cliente */
.cliente-detalle {
  max-width: 480px;
  padding: 1.5rem;
  border: 1px solid #e3d6ff;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 2px 8px rgba(138, 79, 255, 0.08);
}

.cliente-detalle h1 {
  margin-top: 0;
}

.cliente-saldo {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.8rem 1rem;
  margin-bottom: 1rem;
  border-radius: 8px;
  background: #f4f4f5;
  color: #555;
}

.cliente-saldo strong {
  font-size: 1.3rem;
}

.cliente-saldo-positivo {
  background: #f1eaff;
  color: #8a4fff;
}

.cliente-detalle dl {
  display: grid;
  grid-template-columns: max-content 1fr;
  gap: 0.5rem 1rem;
  margin: 0 0 1.5rem;
}

.cliente-detalle dt {
  font-weight: 600;
  color: #8a4fff;
}

.cliente-detalle dd {
  margin: 0;
  white-space: pre-wrap;
}

## src\pages\Materiales.css <a id="Materiales_css"></a>

.materiales {
  max-width: 1000px;
  margin: 2rem auto;
  padding: 0 1rem;
}

.materiales-encabezado {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.materiales button {
  padding: 0.5rem 0.9rem;
  font-size: 0.95rem;
  border: none;
  border-radius: 6px;
  background: #8a4fff;
  color: #fff;
  cursor: pointer;
}

.materiales button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.materiales button.secundario {
  background: transparent;
  border: 1px solid #8a4fff;
  color: #8a4fff;
}

.materiales button.peligro {
  background: #b91c1c;
}

.materiales button.peligro-suave {
  background: transparent;
  border: 1px solid #b91c1c;
  color: #b91c1c;
}

.materiales button.enlace {
  padding: 0;
  background: none;
  color: inherit;
  text-decoration: underline;
}

.materiales-filtros {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin: 1rem 0;
}

.materiales-filtros input,
.materiales-filtros select {
  padding: 0.5rem;
  font-size: 0.95rem;
  border: 1px solid #999;
  border-radius: 6px;
}

.materiales-filtros input {
  flex: 1;
  min-width: 220px;
}

.tabla-contenedor {
  overflow-x: auto;
}

.tabla-materiales {
  width: 100%;
  border-collapse: collapse;
}

.tabla-materiales th,
.tabla-materiales td {
  padding: 0.6rem 0.7rem;
  border-bottom: 1px solid #ddd;
  text-align: left;
  vertical-align: middle;
}

.tabla-materiales .numero {
  text-align: right;
  white-space: nowrap;
}

.tabla-materiales .acciones {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
  white-space: nowrap;
}

.estado {
  display: inline-block;
  padding: 0.15rem 0.55rem;
  border-radius: 999px;
  font-size: 0.85rem;
  white-space: nowrap;
}

.estado-ok {
  background: #e3f6e8;
  color: #14532d;
}

.estado-bajo {
  background: #fff3cd;
  color: #7a5200;
}

.estado-sin {
  background: #fde4e4;
  color: #7f1d1d;
}

.materiales .mensaje {
  margin-top: 1rem;
  padding: 0.7rem;
  border-radius: 6px;
}

.materiales .mensaje-ok {
  background: #e3f6e8;
  color: #14532d;
}

.materiales .mensaje-error {
  background: #fde4e4;
  color: #7f1d1d;
}

/* Formulario de alta y modificación */
.materiales-formulario {
  max-width: 420px;
  margin-top: 3rem;
}

.materiales-formulario form {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.materiales-formulario label {
  font-weight: 600;
  margin-top: 0.5rem;
}

.materiales-formulario input,
.materiales-formulario select {
  padding: 0.6rem;
  font-size: 1rem;
  border: 1px solid #999;
  border-radius: 6px;
}

.materiales-formulario small {
  color: #666;
}

.botones-formulario {
  display: flex;
  gap: 0.75rem;
  margin-top: 1rem;
}

.botones-formulario button {
  flex: 1;
  padding: 0.7rem;
  font-size: 1rem;
}
## src\components\Panel.css <a id="Panel_css"></a>

/* Estilos compartidos de los componentes de los paneles (admin y esteticista) */
.panel-seccion {
  margin-top: 1.5rem;
}

.panel-seccion > h2 {
  margin: 0 0 0.75rem;
  padding-left: 0.6rem;
  border-left: 4px solid #8a4fff;
  font-size: 0.85rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #5b2fc2;
}

.panel-grilla {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 0.9rem;
}

.panel-grilla-ancha {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 0.9rem;
}

.panel-tarjeta {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 1rem 1.1rem;
  border: 1px solid #e3d9fb;
  border-radius: 10px;
  background: #faf7ff;
}

.panel-tarjeta h3 {
  margin: 0 0 0.4rem;
  font-size: 0.95rem;
}

.dato-titulo {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #6b6b80;
}

.dato-valor {
  font-size: 1.7rem;
  line-height: 1.1;
  font-weight: 700;
  color: #2a1a5e;
  font-variant-numeric: tabular-nums;
}

.dato-detalle {
  font-size: 0.85rem;
  color: #6b6b80;
}

/* Barras horizontales: una fila por elemento, con la barra proporcional al valor más alto */
.barras {
  margin: 0;
  padding: 0;
  list-style: none;
}

.barras li {
  display: grid;
  grid-template-columns: minmax(90px, 140px) 1fr auto;
  align-items: center;
  gap: 0.6rem;
  margin: 0.55rem 0;
  font-size: 0.9rem;
}

.barras .barra-pista {
  height: 8px;
  border-radius: 4px;
  background: #ece5fb;
  overflow: hidden;
}

.barras .barra-relleno {
  display: block;
  height: 100%;
  border-radius: 4px;
  background: #8a4fff;
}

.barras .barra-valor {
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

/* Barra dividida en tramos (por ejemplo, ingresos por método de pago) */
.segmentada {
  display: flex;
  height: 10px;
  margin: 0.25rem 0 0.7rem;
  border-radius: 5px;
  overflow: hidden;
}

.segmentada span {
  display: block;
  height: 100%;
}

.leyenda {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem 1.1rem;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 0.85rem;
  color: #55556a;
}

.leyenda i {
  display: inline-block;
  width: 9px;
  height: 9px;
  margin-right: 0.35rem;
  border-radius: 2px;
}

/* Lista de cosas que requieren atención */
.atencion {
  margin: 0;
  padding: 0;
  list-style: none;
  border: 1px solid #e3d9fb;
  border-radius: 10px;
  overflow: hidden;
}

.atencion li {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.7rem 1rem;
  border-top: 1px solid #ece5fb;
}

.atencion li:first-child {
  border-top: none;
}

.atencion .atencion-texto {
  flex: 1;
}

.atencion .atencion-valor {
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.atencion a {
  color: #8a4fff;
  text-decoration: none;
  font-size: 0.9rem;
}

.atencion a:hover {
  text-decoration: underline;
}

.atencion .atencion-sin-enlace {
  font-size: 0.8rem;
  color: #9a9ab0;
}

/* Próximo turno */
.proximo {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.proximo-principal {
  margin: 0.15rem 0 0;
  font-size: 1.05rem;
  font-weight: 600;
}

.proximo-secundario {
  margin: 0.1rem 0 0;
  font-size: 0.85rem;
  color: #6b6b80;
}

/* Contenedor de los paneles: mismo ancho y márgenes que la agenda que va debajo */
.panel-contenedor {
  max-width: 1000px;
  margin: 2rem auto 0;
  padding: 0 1rem;
}
## src\pages\Login.css <a id="Login_css"></a>

.login {
  max-width: 420px;
  margin: 3rem auto;
  padding: 0 1rem;
}

.login h2 {
  font-weight: 500;
}

.login form {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.login label {
  font-weight: 600;
  margin-top: 0.5rem;
}

.login input {
  padding: 0.6rem;
  font-size: 1rem;
  border: 1px solid #999;
  border-radius: 6px;
}

.login button {
  margin-top: 1rem;
  padding: 0.7rem;
  font-size: 1rem;
  border: none;
  border-radius: 6px;
  background: #8a4fff;
  color: #fff;
  cursor: pointer;
}

.login button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.login .mensaje {
  margin-top: 1rem;
  padding: 0.7rem;
  border-radius: 6px;
}

.login .mensaje-error {
  background: #fde4e4;
  color: #7f1d1d;
}

.login button.enlace {
  margin-top: 0.8rem;
  padding: 0;
  background: none;
  color: #8a4fff;
  text-decoration: underline;
  align-self: flex-start;
}

.login .mensaje-ok {
  background: #e3f6e8;
  color: #14532d;
}
## src\pages\RegistroEsteticista.css <a id="RegistroEsteticista_css"></a>

.registro {
  max-width: 420px;
  margin: 3rem auto;
  padding: 0 1rem;
}

.registro form {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.registro label {
  font-weight: 600;
  margin-top: 0.5rem;
}

.registro input {
  padding: 0.6rem;
  font-size: 1rem;
  border: 1px solid #999;
  border-radius: 6px;
}

.registro button {
  margin-top: 1rem;
  padding: 0.7rem;
  font-size: 1rem;
  border: none;
  border-radius: 6px;
  background: #8a4fff;
  color: #fff;
  cursor: pointer;
}

.registro button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.mensaje {
  margin-top: 1rem;
  padding: 0.7rem;
  border-radius: 6px;
}

.mensaje-ok {
  background: #e3f6e8;
  color: #14532d;
}

.mensaje-error {
  background: #fde4e4;
  color: #7f1d1d;
}

## src\pages\Perfil.css <a id="Perfil_css"></a>

.perfil {
  max-width: 420px;
  margin: 3rem auto;
  padding: 0 1rem;
}

.perfil form {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.perfil label {
  font-weight: 600;
  margin-top: 0.5rem;
}

.perfil input,
.perfil textarea {
  padding: 0.6rem;
  font-size: 1rem;
  font-family: inherit;
  border: 1px solid #999;
  border-radius: 6px;
}

.perfil input:disabled {
  background: #f2f2f2;
  color: #555;
}

.perfil button {
  margin-top: 1rem;
  padding: 0.7rem;
  font-size: 1rem;
  border: none;
  border-radius: 6px;
  background: #8a4fff;
  color: #fff;
  cursor: pointer;
}

.perfil button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.perfil .seccion-password {
  margin-top: 2rem;
  padding-top: 1rem;
  border-top: 1px solid #ddd;
}

.perfil .boton-secundario {
  width: 100%;
  background: transparent;
  color: #8a4fff;
  border: 1px solid #8a4fff;
}

## src\components\MenuLateral.css <a id="MenuLateral_css"></a>

.logo {
  display: block;
  height: 36px;
  width: auto;
}

.menu-fondo {
  position: fixed;
  inset: 0;
  z-index: 40;
  background: rgba(20, 10, 40, 0.45);
  animation: menu-fondo-entra 0.2s ease-out;
}

.menu-lateral {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  z-index: 50;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: min(300px, 85vw);
  padding: 1rem;
  background: #fff;
  box-shadow: 4px 0 24px rgba(0, 0, 0, 0.18);
  overflow-y: auto;
  animation: menu-entra 0.22s ease-out;
}

.menu-lateral-cabecera {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid #ece5fb;
}

.menu-lateral .menu-lateral-cerrar {
  padding: 0.3rem 0.6rem;
  border: 1px solid #8a4fff;
  border-radius: 6px;
  background: transparent;
  color: #8a4fff;
  font-size: 1rem;
  cursor: pointer;
}

.menu-lateral nav {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.menu-lateral nav a {
  padding: 0.7rem 0.9rem;
  border-radius: 8px;
  color: #2a1a5e;
  text-decoration: none;
}

.menu-lateral nav a:hover {
  background: #f1eaff;
}

.menu-lateral nav a.activo {
  background: #8a4fff;
  color: #fff;
}

@keyframes menu-entra {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(0);
  }
}

@keyframes menu-fondo-entra {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .menu-lateral,
  .menu-fondo {
    animation: none;
  }
}
## Code Visualization


### Architecture and Relationships

These diagrams visualize code relationships at different levels of abstraction.

### File Dependencies

This diagram shows dependencies between individual source files.

#

Below is a visualization of file dependencies in the codebase:

```mermaid
graph LR
  F1_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_PanelAdmin.jsx["PanelAdmin.jsx"]
  F2_c:\Users\emili\Documents\GitHub\kinaStudio-frontend_.gitignore[".gitignore"]
  F3_c:\Users\emili\Documents\GitHub\kinaStudio-frontend_package.json["package.json"]
  F4_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\api_acceso.js["acceso.js"]
  F5_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_PanelAdmin.css["PanelAdmin.css"]
  F6_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\components_BarraSegmentada.jsx["BarraSegmentada.jsx"]
  F7_c:\Users\emili\Documents\GitHub\kinaStudio-frontend_vite.config.js["vite.config.js"]
  F8_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src_App.jsx["App.jsx"]
  F9_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_Agenda.jsx["Agenda.jsx"]
  F10_c:\Users\emili\Documents\GitHub\kinaStudio-frontend_README.md["README.md"]
  F11_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\components_BarrasHorizontales.jsx["BarrasHorizontales.jsx"]
  F12_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\api_cliente.js["cliente.js"]
  F13_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\api_clientes.js["clientes.js"]
  F14_c:\Users\emili\Documents\GitHub\kinaStudio-frontend_eslint.config.js["eslint.config.js"]
  F15_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_BloqueoFormulario.jsx["BloqueoFormulario.jsx"]
  F16_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_Clientes.jsx["Clientes.jsx"]
  F17_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\api_bloqueos.js["bloqueos.js"]
  F18_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_BloqueoDetalle.jsx["BloqueoDetalle.jsx"]
  F19_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_DetalleCliente.jsx["DetalleCliente.jsx"]
  F20_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\api_esteticistas.js["esteticistas.js"]
  F21_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\components_Logo.jsx["Logo.jsx"]
  F22_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\api_listas.js["listas.js"]
  F23_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_Login.jsx["Login.jsx"]
  F24_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_fechas.js["fechas.js"]
  F25_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src_main.jsx["main.jsx"]
  F26_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_ListaClientes.jsx["ListaClientes.jsx"]
  F27_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\api_material.js["material.js"]
  F28_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_estados.js["estados.js"]
  F29_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_FormularioCliente.jsx["FormularioCliente.jsx"]
  F30_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\components_MenuLateral.jsx["MenuLateral.jsx"]
  F31_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_PanelEsteticista.jsx["PanelEsteticista.jsx"]
  F32_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_MaterialRuta.jsx["MaterialRuta.jsx"]
  F33_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_Materiales.jsx["Materiales.jsx"]
  F34_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_Perfil.jsx["Perfil.jsx"]
  F35_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\components_MensajeCarga.jsx["MensajeCarga.jsx"]
  F36_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_ModificarCliente.jsx["ModificarCliente.jsx"]
  F37_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\api_pagos.js["pagos.js"]
  F38_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_MaterialFormulario.jsx["MaterialFormulario.jsx"]
  F39_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_RegistroCliente.jsx["RegistroCliente.jsx"]
  F40_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\api_servicio.js["servicio.js"]
  F41_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_ServicioRuta.jsx["ServicioRuta.jsx"]
  F42_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\components_Seccion.jsx["Seccion.jsx"]
  F43_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_resumenDeHoy.js["resumenDeHoy.js"]
  F44_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_RegistroEsteticista.jsx["RegistroEsteticista.jsx"]
  F45_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\api_resumen.js["resumen.js"]
  F46_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_resumenDelMes.js["resumenDelMes.js"]
  F47_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_ServicioFormulario.jsx["ServicioFormulario.jsx"]
  F48_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\components_TarjetaHoy.jsx["TarjetaHoy.jsx"]
  F49_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_TurnoDetalle.jsx["TurnoDetalle.jsx"]
  F50_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_Servicios.jsx["Servicios.jsx"]
  F51_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\components_TarjetaDato.jsx["TarjetaDato.jsx"]
  F52_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\hooks_useCarga.js["useCarga.js"]
  F53_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\api_turnos.js["turnos.js"]
  F54_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src_App.css["App.css"]
  F55_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_Agenda.css["Agenda.css"]
  F56_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_TurnoFormulario.jsx["TurnoFormulario.jsx"]
  F57_c:\Users\emili\Documents\GitHub\kinaStudio-frontend_CONVENCIONES.md["CONVENCIONES.md"]
  F58_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src_index.css["index.css"]
  F59_c:\Users\emili\Documents\GitHub\kinaStudio-frontend_index.html["index.html"]
  F60_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_Clientes.css["Clientes.css"]
  F61_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_Login.css["Login.css"]
  F62_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_Materiales.css["Materiales.css"]
  F63_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_RegistroEsteticista.css["RegistroEsteticista.css"]
  F64_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\components_Panel.css["Panel.css"]
  F65_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\pages_Perfil.css["Perfil.css"]
  F66_c:\Users\emili\Documents\GitHub\kinaStudio-frontend\src\components_MenuLateral.css["MenuLateral.css"]
  F7_c:\Users\emili\Documents\GitHub\kinaStudio-frontend_vite.config.js --> F7_c:\Users\emili\Documents\GitHub\kinaStudio-frontend_vite.config.js
```

### Class Relationships

This diagram shows inheritance and associations between classes.

```mermaid
classDiagram
```


```mermaid
graph LR
A["Main"] --> B["Utils"]
```

<!-- TEST VISUALIZATION MARKER -->

```mermaid
graph LR
A["Main"] --> B["Utils"]
```
