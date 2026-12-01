import { useEffect, useState } from 'react';
import { cerrarSesion, obtenerSesion } from './api/acceso';
import Agenda from './pages/Agenda';
import Clientes from './pages/Clientes';
import Login from './pages/Login';
import Materiales from './pages/Materiales';
import Servicios from './pages/Servicios';
import Perfil from './pages/Perfil';
import RecuperarPassword from './pages/RecuperarPassword';
import RegistroEsteticista from './pages/RegistroEsteticista';
import RestablecerPassword from './pages/RestablecerPassword';
import './App.css';

/** Lee el token del enlace del mail (?token=...). Vacío si no hay. */
function leerTokenDeLaUrl() {
  return new URLSearchParams(window.location.search).get('token') ?? '';
}

export default function App() {
  // undefined = todavía consultando al back, null = sin sesión, objeto = usuario con sesión
  const [sesion, setSesion] = useState(undefined);
  // Pantalla que se está mostrando: 'inicio', 'agenda', 'perfil', 'clientes' o 'materiales'
  const [pantalla, setPantalla] = useState('inicio');
  // Pantalla sin sesión: 'login' o 'recuperar'
  const [pantallaPublica, setPantallaPublica] = useState('login');
  // Token del enlace de recuperación de contraseña, si el usuario llegó desde el mail
  const [tokenRecuperacion, setTokenRecuperacion] = useState(leerTokenDeLaUrl);

  // Al abrir o recargar la página se pregunta si ya hay una sesión iniciada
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

  // El token se saca de la barra de direcciones para que no quede en el historial del navegador
  useEffect(() => {
    if (window.location.search) {
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, []);

  async function alCerrarSesion() {
    try {
      await cerrarSesion();
    } catch {
      // Aunque falle el aviso al back, se vuelve a la pantalla de login
    }
    setPantalla('inicio');
    setSesion(null);
  }

  function terminarRecuperacion() {
    setTokenRecuperacion('');
    setPantallaPublica('login');
  }

  if (sesion === undefined) {
    return <p className="cargando">Cargando…</p>;
  }

  if (sesion === null) {
    if (tokenRecuperacion) {
      return <RestablecerPassword token={tokenRecuperacion} alTerminar={terminarRecuperacion} />;
    }
    if (pantallaPublica === 'recuperar') {
      return <RecuperarPassword alVolver={() => setPantallaPublica('login')} />;
    }
    return (
      <Login
        alIniciarSesion={setSesion}
        alOlvidarPassword={() => setPantallaPublica('recuperar')}
      />
    );
  }

  const esAdmin = sesion.rol === 'ADMINISTRADOR';

  return (
    <>
      <header className="barra-sesion">
        <nav className="navegacion">
          <button type="button" onClick={() => setPantalla('inicio')}>
            Inicio
          </button>
          <button type="button" onClick={() => setPantalla('agenda')}>
            Agenda
          </button>
          <button type="button" onClick={() => setPantalla('perfil')}>
            Mi perfil
          </button>
          {esAdmin && (
            <>
              <button type="button" onClick={() => setPantalla('clientes')}>
                Clientes
              </button>
              <button type="button" onClick={() => setPantalla('materiales')}>
                Materiales
              </button>
              <button type="button" onClick={() => setPantalla('servicios')}>
                Servicios
              </button>
            </>
          )}
        </nav>
        <div className="usuario">
          <span>
            {sesion.nombreUsuario} ({sesion.rol.toLowerCase()})
          </span>
          <button type="button" onClick={alCerrarSesion}>
            Cerrar sesión
          </button>
        </div>
      </header>

      {pantalla === 'agenda' && <Agenda esAdmin={esAdmin} />}

      {pantalla === 'perfil' && <Perfil nombreUsuario={sesion.nombreUsuario} />}

      {esAdmin && pantalla === 'clientes' && <Clientes />}

      {esAdmin && pantalla === 'servicios' && <Servicios />}

      {esAdmin && pantalla === 'materiales' && <Materiales />}

      {pantalla === 'inicio' && esAdmin && <RegistroEsteticista />}

      {pantalla === 'inicio' && !esAdmin && (
        <main className="contenido">
          <p>Todavía no hay pantallas disponibles para tu rol.</p>
        </main>
      )}
    </>
  );
}
