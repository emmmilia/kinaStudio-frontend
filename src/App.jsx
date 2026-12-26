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
