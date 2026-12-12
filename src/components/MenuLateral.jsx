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
