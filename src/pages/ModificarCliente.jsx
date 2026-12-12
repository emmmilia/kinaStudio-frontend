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