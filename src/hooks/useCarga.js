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
