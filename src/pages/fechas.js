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