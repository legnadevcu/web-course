import { useState } from 'react';

import { isDone, readProgress } from '../lib/progress';
import { useProgress } from './useProgress';

interface DoneToggleProps {
  /** ID del ejercicio: `01-js/03-funciones/ej-1`. */
  id: string;
}

/**
 * Casilla "Completado" de un ejercicio. Es la única parte del ejercicio que
 * necesita JavaScript: guarda el avance en `localStorage` bajo `curso:v1:progress`.
 */
export default function DoneToggle({ id }: DoneToggleProps) {
  const { state, ready, setDone } = useProgress();
  const done = isDone(state, 'exercises', id);
  const [warning, setWarning] = useState(false);

  function toggle() {
    const next = !done;
    setDone('exercises', id, next);

    // Si pedimos guardar y el almacenamiento no lo refleja, no hay persistencia.
    if (next && !isDone(readProgress(), 'exercises', id)) {
      setWarning(true);
    } else {
      setWarning(false);
    }
  }

  return (
    <>
      <label className="curso-exercise__done">
        <input checked={done} disabled={!ready} onChange={toggle} type="checkbox" />
        <span>Completado</span>
      </label>
      {warning ? (
        <p className="curso-warning" role="status">
          Tu navegador no permitió guardar el progreso. El ejercicio queda marcado solo en esta página.
        </p>
      ) : null}
    </>
  );
}
