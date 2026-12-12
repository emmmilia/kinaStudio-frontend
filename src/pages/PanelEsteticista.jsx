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
