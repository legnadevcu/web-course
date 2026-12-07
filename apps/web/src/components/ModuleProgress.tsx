import { percentage } from '../lib/progress';
import { useProgress } from './useProgress';
import ProgressBar from './ProgressBar';

interface ModuleProgressProps {
  /** Nombre visible del módulo, por ejemplo "Módulo 01 · JavaScript". */
  module: string;
  /** IDs de ejercicios del módulo (`01-js/03-funciones/ej-1`). */
  exerciseIds: string[];
  /** IDs de temas del módulo (`01-js/03-funciones`), si se quiere medir también. */
  topicIds?: string[];
}

/**
 * Progreso de un módulo (o del curso) calculado a partir de la lista de IDs.
 * Se hidrata al hacer scroll: no bloquea la carga de la página.
 */
export default function ModuleProgress({ module, exerciseIds, topicIds = [] }: ModuleProgressProps) {
  const { ready, count } = useProgress();

  const exercisesDone = count('exercises', exerciseIds);
  const topicsDone = count('topics', topicIds);

  return (
    <section className="curso-module-progress" aria-label={`Progreso de ${module}`}>
      <h2>{module}</h2>

      {topicIds.length > 0 ? (
        <ProgressBar done={topicsDone} label="Temas leídos" total={topicIds.length} />
      ) : null}

      <ProgressBar done={exercisesDone} label="Ejercicios resueltos" total={exerciseIds.length} />

      {ready && exercisesDone === 0 && topicsDone === 0 ? (
        <p className="curso-module-progress__empty">
          Todavía no marcaste nada. El progreso se guarda en este navegador, sin cuentas ni servidores.
        </p>
      ) : null}

      <p className="curso-module-progress__total">
        Avance general: {percentage(exercisesDone + topicsDone, exerciseIds.length + topicIds.length)}%
      </p>
    </section>
  );
}
