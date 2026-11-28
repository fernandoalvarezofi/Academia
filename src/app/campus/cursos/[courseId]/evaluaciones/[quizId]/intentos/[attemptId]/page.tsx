import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { notFound } from 'next/navigation'
import { z } from 'zod'
import { requireRole } from '@/shared/auth/session'
import { getAttemptView, getStudentQuiz } from '@/modules/assessments/services'
import { QuizRunner } from '@/modules/assessments/components/quiz-runner'

export const metadata: Metadata = { title: 'Evaluación en curso' }

type Props = { params: Promise<{ courseId: string; quizId: string; attemptId: string }> }

export default async function AttemptPage({ params }: Props) {
  const { courseId, quizId, attemptId } = await params
  const session = await requireRole(['student'], `/campus/cursos/${courseId}/evaluaciones/${quizId}/intentos/${attemptId}`)
  if (![courseId, quizId, attemptId].every((value) => z.uuid().safeParse(value).success)) notFound()

  const [quiz, attempt] = await Promise.all([getStudentQuiz(courseId, quizId, session.profile.id), getAttemptView(attemptId)])
  if (!quiz || !attempt || !quiz.attempts.some((item) => item.id === attemptId)) notFound()

  const quizPath = `/campus/cursos/${courseId}/evaluaciones/${quizId}` as Route

  if (attempt.status === 'in_progress') {
    return (
      <div className="mx-auto flex w-full max-w-lesson flex-col gap-6">
        <header>
          <Link href={quizPath} className="text-body-sm text-link hover:text-link-hover">← {quiz.title}</Link>
          <h1 className="mt-2 text-h2">{quiz.title}</h1>
          <p className="mt-1 text-body-sm text-fg-secondary">
            Tus respuestas se guardan a medida que elegís. Podés salir y volver mientras no se cumpla el tiempo.
          </p>
        </header>
        <QuizRunner
          courseId={courseId}
          quizId={quizId}
          attemptId={attemptId}
          deadline={attempt.deadline_at}
          questions={attempt.questions}
        />
      </div>
    )
  }

  const answered = attempt.questions.filter((question) => question.selected).length
  const passed = attempt.passed === true

  return (
    <div className="mx-auto flex w-full max-w-lesson flex-col gap-6">
      <Link href={quizPath} className="text-body-sm text-link hover:text-link-hover">← {quiz.title}</Link>
      <section
        aria-labelledby="resultado"
        className={`flex flex-col items-center gap-3 rounded-xl border p-8 text-center ${passed ? 'border-status-success-fg/40 bg-status-success-bg' : 'border-line bg-surface'}`}
      >
        <p className="font-mono text-overline uppercase text-fg-muted">Resultado</p>
        <p id="resultado" className={`text-display-mobile sm:text-display ${passed ? 'text-status-success-fg' : 'text-fg'}`}>
          {attempt.score ?? 0} %
        </p>
        <p className="text-h4 text-fg">{passed ? '¡Aprobaste la evaluación!' : 'No alcanzaste la nota mínima'}</p>
        <p className="text-body-sm text-fg-secondary">
          Nota mínima {quiz.passing_score} % · respondiste {answered} de {attempt.questions.length} preguntas
          {attempt.status === 'expired' ? ' · entregada fuera de tiempo' : ''}
        </p>
      </section>
      <div className="flex flex-wrap gap-3">
        {passed ? (
          <Link
            href="/campus/certificados"
            className="inline-flex min-h-11 items-center rounded-full bg-action px-5 text-label text-fg-on-action hover:bg-action-hover"
          >
            Ver mis certificados
          </Link>
        ) : null}
        <Link
          href={`/campus/cursos/${courseId}` as Route}
          className="inline-flex min-h-11 items-center rounded-full px-5 text-label text-fg ring-1 ring-line ring-inset hover:bg-raised"
        >
          Volver al curso
        </Link>
      </div>
    </div>
  )
}
