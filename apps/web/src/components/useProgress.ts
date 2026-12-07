import { useCallback, useEffect, useState } from 'react';

import {
  CHANGE_EVENT,
  countDone,
  emptyProgress,
  percentage,
  readProgress,
  setItemDone,
  type ProgressKind,
  type ProgressState,
} from '../lib/progress';

/**
 * Hook de progreso para las islas de React.
 *
 * Arranca con el estado vacío (igual que el HTML generado en el build) y lee
 * `localStorage` después de montar, para no provocar errores de hidratación.
 */
export function useProgress() {
  const [state, setState] = useState<ProgressState>(emptyProgress);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sync = () => setState(readProgress());

    sync();
    setReady(true);

    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const setDone = useCallback((kind: ProgressKind, id: string, done: boolean) => {
    setState(setItemDone(kind, id, done));
  }, []);

  const toggle = useCallback(
    (kind: ProgressKind, id: string) => {
      setItemDone(kind, id, !(state[kind][id] === true));
      setState(readProgress());
    },
    [state]
  );

  return {
    state,
    /** `true` cuando ya se leyó el almacenamiento del navegador. */
    ready,
    setDone,
    toggle,
    count: (kind: ProgressKind, ids: string[]) => countDone(state, kind, ids),
    percent: (kind: ProgressKind, ids: string[]) => percentage(countDone(state, kind, ids), ids.length),
  };
}
