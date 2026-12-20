// Progreso del alumno guardado en el navegador. Si el almacenamiento no está disponible,
// todo sigue funcionando, solo que el progreso no se recuerda.
const PREFIJO = 'webcursos:';

export function leer(clave: string): string | null {
  try {
    return localStorage.getItem(PREFIJO + clave);
  } catch {
    return null;
  }
}

export function escribir(clave: string, valor: string | null): void {
  try {
    if (valor === null) localStorage.removeItem(PREFIJO + clave);
    else localStorage.setItem(PREFIJO + clave, valor);
  } catch {
    /* sin almacenamiento: se ignora */
  }
}

export const leido = (id: string) => leer('leido:' + id) === '1';
export const marcarLeido = (id: string, v: boolean) => escribir('leido:' + id, v ? '1' : null);
