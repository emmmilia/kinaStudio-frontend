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
