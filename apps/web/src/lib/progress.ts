/**
 * Progreso del estudiante guardado en el navegador.
 *
 * Todo el estado vive bajo una única clave de `localStorage` para que sea fácil
 * de inspeccionar (DevTools), exportar o borrar. Si `localStorage` no está
 * disponible (modo privado, bloqueo de cookies, SSR), las funciones no rompen:
 * devuelven un estado vacío y el guardado falla en silencio.
 */

export const STORAGE_KEY = 'curso:v1:progress';

/** Evento que se dispara al guardar, para que las islas se sincronicen. */
export const CHANGE_EVENT = 'curso:progress-changed';

export interface ProgressState {
  /** Ejercicios completados, por ID (`01-js/03-funciones/ej-1`). */
  exercises: Record<string, boolean>;
  /** Temas completados, por ID (`01-js/03-funciones`). */
  topics: Record<string, boolean>;
}

export type ProgressKind = keyof ProgressState;

export function emptyProgress(): ProgressState {
  return { exercises: {}, topics: {} };
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Normaliza lo leído del almacenamiento: descarta entradas con forma inválida. */
function normalize(raw: unknown): ProgressState {
  const state = emptyProgress();
  if (!isPlainObject(raw)) return state;

  for (const kind of ['exercises', 'topics'] as const) {
    const bucket = raw[kind];
    if (!isPlainObject(bucket)) continue;
    for (const [id, done] of Object.entries(bucket)) {
      if (done === true) state[kind][id] = true;
    }
  }

  return state;
}

/**
 * Lee el progreso guardado. Nunca lanza: si algo falla devuelve un estado vacío.
 * En el servidor (build estático) `window` no existe, así que también devuelve vacío.
 */
export function readProgress(): ProgressState {
  if (typeof window === 'undefined') return emptyProgress();

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyProgress();
    return normalize(JSON.parse(raw));
  } catch {
    // JSON corrupto o almacenamiento bloqueado.
    return emptyProgress();
  }
}

/** Guarda el progreso. Devuelve `false` si el navegador no permitió escribir. */
export function writeProgress(state: ProgressState): boolean {
  if (typeof window === 'undefined') return false;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    window.dispatchEvent(new Event(CHANGE_EVENT));
    return true;
  } catch {
    return false;
  }
}

/** Marca o desmarca un ejercicio o tema. Devuelve el estado resultante. */
export function setItemDone(kind: ProgressKind, id: string, done: boolean): ProgressState {
  const state = readProgress();

  if (done) {
    state[kind][id] = true;
  } else {
    delete state[kind][id];
  }

  writeProgress(state);
  return state;
}

export function isDone(state: ProgressState, kind: ProgressKind, id: string): boolean {
  return state[kind][id] === true;
}

/** Porcentaje entero entre 0 y 100. Con `total` en cero devuelve 0. */
export function percentage(done: number, total: number): number {
  if (total <= 0) return 0;
  const value = Math.round((done / total) * 100);
  return Math.min(100, Math.max(0, value));
}

/** Cuenta cuántos de los IDs indicados están completados. */
export function countDone(state: ProgressState, kind: ProgressKind, ids: string[]): number {
  return ids.filter((id) => isDone(state, kind, id)).length;
}
