import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { notFound } from 'next/navigation'
import { z } from 'zod'
import { requireRole } from '@/shared/auth/session'
import { getStudentQuiz } from '@/modules/assessments/services'
import { startQuizAttemptAction } from '@/modules/assessments/student-actions'
import { SubmitButton } from '@/shared/ui/submit-button'

export const metadata: Metadata = { title: 'Evaluación' }

const dateFormat = new Intl.DateTimeFormat('es-AR', { dateStyle: 'medium', timeStyle: 'short' })

type Props = {
  params: Promise<{ courseId: string; quizId: string }>
  searchParams: Promise<{ aviso?: string }>
}

export default async function StudentQuizPage({ params, searchParams }: Props) {
  const { courseId, quizId } = await params
  const { aviso } = await searchParams
  const session = await requireRole(['student'], `/campus/cursos/${courseId}/evaluaciones/${quizId}`)
  if (!z.uuid().safeParse(courseId).success || !z.uuid().safeParse(quizId).success) notFound()
  const quiz = await getStudentQuiz(courseId, quizId, session.profile.id)
  if (!quiz) notFound()

  const canStart = quiz.openAttemptId === null && (quiz.attemptsLeft === null || quiz.attemptsLeft > 0)
  const facts = [
    { label: 'Nota mínima', value: `${quiz.passing_score} %` },
    { label: 'Intentos', value: quiz.max_attempts === null ? 'Ilimitados' : `${quiz.attempts.length} de ${quiz.max_attempts}` },
    { label: 'Tiempo', value: quiz.time_limit_minutes ? `${quiz.time_limit_minutes} minutos` : 'Sin límite' },
    { label: 'Mejor nota', value: quiz.bestScore === null ? '—' : `${quiz.bestScore} %` },
  ]

  return (
    <div className="mx-auto flex w-full max-w-lesson flex-col gap-8">
      <header>
        <Link href={`/campus/cursos/${courseId}` as Route} className="text-body-sm text-link hover:text-link-hover">
          ← {quiz.courseTitle}
        </Link>
        <h1 className="mt-2 text-h1-mobile sm:text-h1">{quiz.title}</h1>
        {quiz.passed ? (
          <p className="mt-3 inline-flex rounded-full bg-status-success-bg px-3 py-1 text-label text-status-success-fg">Aprobada</p>
        ) : null}
      </header>

      {aviso === 'sin-intentos' ? (
        <p role="alert" className="rounded-md bg-status-danger-bg px-3 py-2.5 text-body-sm text-status-danger-fg">
          No se pudo iniciar un nuevo intento: ya usaste todos los intentos disponibles o la evaluación no está habilitada.
        </p>
      ) : null}

      {quiz.description ? <p className="whitespace-pre-line text-body-lg text-fg-secondary">{quiz.description}</p> : null}

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.label} className="rounded-lg border border-line bg-surface p-4">
            <dt className="text-caption text-fg-muted">{fact.label}</dt>
            <dd className="mt-1 text-h4 text-fg">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap items-center gap-4">
        {quiz.openAttemptId ? (
          <Link
            href={`/campus/cursos/${courseId}/evaluaciones/${quizId}/intentos/${quiz.openAttemptId}` as Route}
            className="inline-flex min-h-11 items-center rounded-full bg-action px-5 text-label text-fg-on-action hover:bg-action-hover"
          >
            Continuar intento en curso
          </Link>
        ) : canStart ? (
          <form action={startQuizAttemptAction}>
            <input type="hidden" name="courseId" value={courseId} />
            <input type="hidden" name="quizId" value={quizId} />
            <SubmitButton pendingLabel="Preparando…">{quiz.attempts.length ? 'Nuevo intento' : 'Comenzar evaluación'}</SubmitButton>
          </form>
        ) : (
          <p className="text-body text-fg-secondary">Ya usaste todos los intentos disponibles.</p>
        )}
        {quiz.time_limit_minutes && canStart ? (
          <p className="text-body-sm text-fg-muted">
            Al comenzar corre el reloj. Si se cumple el tiempo, la evaluación se entrega con lo que hayas respondido.
          </p>
        ) : null}
      </div>

      {quiz.attempts.length > 0 ? (
        <section aria-labelledby="historial" className="flex flex-col gap-3">
          <h2 id="historial" className="text-h3">Tus intentos</h2>
          <ul className="divide-y divide-line rounded-lg border border-line bg-surface">
            {quiz.attempts.map((attempt) => (
              <li key={attempt.id}>
                <Link
                  href={`/campus/cursos/${courseId}/evaluaciones/${quizId}/intentos/${attempt.id}` as Route}
                  className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 text-body-sm hover:bg-raised"
                >
                  <span className="text-fg">
                    Intento {attempt.attempt_number} · {dateFormat.format(new Date(attempt.started_at))}
                  </span>
                  <span
                    className={
                      attempt.status === 'in_progress'
                        ? 'text-fg-muted'
                        : attempt.passed
                          ? 'text-status-success-fg'
                          : 'text-status-danger-fg'
                    }
                  >
                    {attempt.status === 'in_progress'
                      ? 'En curso'
                      : `${attempt.score ?? 0} % · ${attempt.passed ? 'Aprobado' : 'No aprobado'}${attempt.status === 'expired' ? ' (fuera de tiempo)' : ''}`}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  )
}
