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
