'use client'

import { useEffect, useRef, useState, useTransition } from 'react'
import { saveAnswerAction, submitQuizAttemptAction } from '../student-actions'
import { SubmitButton } from '@/shared/ui/submit-button'

type Question = {
  id: string
  prompt: string
  selected: string | null
  options: { id: string; text: string }[] | null
}

type QuizRunnerProps = {
  courseId: string
  quizId: string
  attemptId: string
  deadline: string | null
  questions: Question[]
}

type SaveState = 'idle' | 'saving' | 'saved' | 'error'

function formatRemaining(ms: number) {
  const total = Math.max(Math.ceil(ms / 1000), 0)
  const minutes = Math.floor(total / 60)
  const seconds = total % 60
  return `${minutes}:${String(seconds).padStart(2, '0')}`
}

export function QuizRunner({ courseId, quizId, attemptId, deadline, questions }: QuizRunnerProps) {
  const formRef = useRef<HTMLFormElement>(null)
  const [answers, setAnswers] = useState<Record<string, string | null>>(() =>
    Object.fromEntries(questions.map((question) => [question.id, question.selected])),
  )
  const [saveStates, setSaveStates] = useState<Record<string, SaveState>>({})
  const [remaining, setRemaining] = useState<number | null>(null)
  const [, startTransition] = useTransition()

  useEffect(() => {
    if (!deadline) return
    const end = new Date(deadline).getTime()
    const tick = () => {
      const left = end - Date.now()
      setRemaining(left)
      if (left <= 0) formRef.current?.requestSubmit()
    }
    tick()
    const timer = window.setInterval(tick, 1000)
    return () => window.clearInterval(timer)
  }, [deadline])

  const answered = Object.values(answers).filter(Boolean).length
  const expired = remaining !== null && remaining <= 0

  function choose(questionId: string, optionId: string) {
    const previous = answers[questionId] ?? null
    setAnswers((current) => ({ ...current, [questionId]: optionId }))
    setSaveStates((current) => ({ ...current, [questionId]: 'saving' }))
    startTransition(async () => {
      const result = await saveAnswerAction({ attemptId, questionId, optionId })
      if (!result.ok) setAnswers((current) => ({ ...current, [questionId]: previous }))
      setSaveStates((current) => ({ ...current, [questionId]: result.ok ? 'saved' : 'error' }))
    })
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="sticky top-0 z-10 -mx-4 flex flex-wrap items-center justify-between gap-3 border-b border-line bg-canvas/95 px-4 py-3 backdrop-blur sm:mx-0 sm:rounded-lg sm:border">
        <p className="text-body-sm text-fg-secondary" aria-live="polite">
          {answered} de {questions.length} respondidas
        </p>
        {remaining !== null ? (
          <p
            className={`font-mono text-label ${remaining < 60_000 ? 'text-status-danger-fg' : 'text-fg'}`}
            role="timer"
            aria-label="Tiempo restante"
          >
            {expired ? 'Tiempo cumplido' : formatRemaining(remaining)}
          </p>
        ) : null}
      </div>

      <ol className="flex flex-col gap-5">
        {questions.map((question, index) => (
          <li key={question.id} className="rounded-lg border border-line bg-surface p-5">
            <fieldset disabled={expired} className="flex flex-col gap-3">
              <legend className="text-body-lg text-fg">
                <span className="mr-2 font-mono text-label text-fg-muted">{index + 1}.</span>
                {question.prompt}
              </legend>
              <div className="flex flex-col gap-2 pt-2">
                {(question.options ?? []).map((option) => {
                  const checked = answers[question.id] === option.id
                  return (
                    <label
                      key={option.id}
                      className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-md border px-4 py-2 text-body transition-colors duration-120 ${
                        checked ? 'border-action bg-action/5 text-fg' : 'border-line hover:bg-raised'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`question-${question.id}`}
                        value={option.id}
                        checked={checked}
                        onChange={() => choose(question.id, option.id)}
                        className="size-4 accent-action"
                      />
                      {option.text}
                    </label>
                  )
                })}
              </div>
              <p className="min-h-5 text-caption text-fg-muted" aria-live="polite">
                {saveStates[question.id] === 'saving' ? 'Guardando…' : null}
                {saveStates[question.id] === 'saved' ? 'Respuesta guardada' : null}
                {saveStates[question.id] === 'error' ? (
                  <span className="text-status-danger-fg">No se pudo guardar. Elegí la opción de nuevo.</span>
                ) : null}
              </p>
            </fieldset>
          </li>
        ))}
      </ol>

      <form ref={formRef} action={submitQuizAttemptAction} className="flex flex-col items-start gap-3 border-t border-line pt-6">
        <input type="hidden" name="courseId" value={courseId} />
        <input type="hidden" name="quizId" value={quizId} />
        <input type="hidden" name="attemptId" value={attemptId} />
        {answered < questions.length && !expired ? (
          <p className="text-body-sm text-fg-secondary">
            Te quedan {questions.length - answered} preguntas sin responder. Las que no respondas cuentan como incorrectas.
          </p>
        ) : null}
        <SubmitButton pendingLabel="Entregando…">Entregar evaluación</SubmitButton>
      </form>
    </div>
  )
}
