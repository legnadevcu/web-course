import { useId, useState } from 'react';

export interface QuizQuestion {
  /** Identificador estable dentro del quiz. */
  id: string;
  /** Enunciado. Puede ser una pregunta teórica o "¿qué imprime este código?". */
  question: string;
  /** Bloque de código opcional que acompaña al enunciado. */
  code?: string;
  /** Opciones de respuesta, en orden. */
  options: string[];
  /** Índice (base 0) de la opción correcta dentro de `options`. */
  answer: number;
  /** Explicación que se muestra después de responder. */
  explanation: string;
}

interface QuizProps {
  /** Título visible del quiz. */
  title?: string;
  questions: QuizQuestion[];
}

/**
 * Quiz de comprobación con retroalimentación inmediata.
 *
 * Cada pregunta se bloquea cuando acierta, pero se puede volver a intentar si
 * falla. El resultado se calcula en el momento: no se guarda en el progreso,
 * porque el quiz es para practicar, no para aprobar.
 */
export default function Quiz({ title = 'Quiz de comprobación', questions }: QuizProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const baseId = useId();

  const answered = questions.filter((question) => answers[question.id] !== undefined);
  const correct = answered.filter((question) => answers[question.id] === question.answer);
  const finished = answered.length === questions.length;

  function answer(question: QuizQuestion, optionIndex: number) {
    setAnswers((previous) => {
      if (previous[question.id] === question.answer) return previous;
      return { ...previous, [question.id]: optionIndex };
    });
  }

  function reset() {
    setAnswers({});
  }

  return (
    <section className="curso-quiz" aria-labelledby={`${baseId}-title`}>
      <h2 className="curso-quiz__title" id={`${baseId}-title`}>
        {title}
      </h2>
      <p className="curso-quiz__hint">
        Elegí una opción en cada pregunta. La respuesta correcta se explica al instante.
      </p>

      {questions.map((question, questionIndex) => {
        const selected = answers[question.id];
        const isAnswered = selected !== undefined;
        const isCorrect = selected === question.answer;

        return (
          <fieldset className="curso-quiz__question" key={question.id}>
            <legend>
              <span className="curso-quiz__number">{questionIndex + 1}.</span> {question.question}
            </legend>

            {question.code ? (
              <pre className="curso-quiz__code">
                <code>{question.code}</code>
              </pre>
            ) : null}

            <div className="curso-quiz__options">
              {question.options.map((option, optionIndex) => {
                const optionId = `${baseId}-${question.id}-${optionIndex}`;
                const state =
                  isAnswered && optionIndex === question.answer
                    ? 'correct'
                    : isAnswered && optionIndex === selected
                      ? 'wrong'
                      : 'idle';

                return (
                  <label className={`curso-quiz__option curso-quiz__option--${state}`} htmlFor={optionId} key={optionId}>
                    <input
                      checked={selected === optionIndex}
                      disabled={isAnswered && isCorrect}
                      id={optionId}
                      name={`${baseId}-${question.id}`}
                      onChange={() => answer(question, optionIndex)}
                      type="radio"
                    />
                    <span>{option}</span>
                  </label>
                );
              })}
            </div>

            <div aria-live="polite" className="curso-quiz__feedback">
              {isAnswered && isCorrect ? (
                <p className="curso-quiz__ok">
                  <strong>Correcto.</strong> {question.explanation}
                </p>
              ) : null}
              {isAnswered && !isCorrect ? (
                <p className="curso-quiz__ko">
                  <strong>Todavía no.</strong> Revisá la opción elegida y volvé a intentar.
                </p>
              ) : null}
            </div>
          </fieldset>
        );
      })}

      <div className="curso-quiz__footer">
        <p>
          Acertaste {correct.length} de {questions.length}
          {finished ? ' — quiz completo.' : '.'}
        </p>
        {answered.length > 0 ? (
          <button className="curso-btn" onClick={reset} type="button">
            Reiniciar quiz
          </button>
        ) : null}
      </div>
    </section>
  );
}
