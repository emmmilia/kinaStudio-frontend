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
      <Agenda esAdmin />
    </>
  );
}
