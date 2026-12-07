interface ProgressBarProps {
  /** Cantidad de ítems completados. */
  done: number;
  /** Cantidad total de ítems. */
  total: number;
  /** Texto visible que describe qué se está midiendo. */
  label: string;
}

/** Barra de progreso accesible: anuncia el porcentaje a lectores de pantalla. */
export default function ProgressBar({ done, total, label }: ProgressBarProps) {
  const value = total > 0 ? Math.round((done / total) * 100) : 0;
  const safeValue = Math.min(100, Math.max(0, value));

  return (
    <div className="curso-progress">
      <div className="curso-progress__text">
        <span>{label}</span>
        <span className="curso-progress__value">
          {done} de {total} ({safeValue}%)
        </span>
      </div>
      <div
        className="curso-progress__track"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={safeValue}
        aria-label={label}
      >
        <div className="curso-progress__fill" style={{ width: `${safeValue}%` }} />
      </div>
    </div>
  );
}
