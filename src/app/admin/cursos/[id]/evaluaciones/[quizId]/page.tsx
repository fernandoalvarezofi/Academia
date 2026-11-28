import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { notFound } from 'next/navigation'
import { z } from 'zod'
import { requireRole } from '@/shared/auth/session'
import { getQuizEditor } from '@/modules/assessments/admin'
import {
  addMultipleChoiceQuestionAction,
  addTrueFalseQuestionAction,
  deleteQuestionAction,
  setQuizStatusAction,
} from '@/modules/assessments/actions'
import { QuizSettingsForm } from '@/modules/assessments/components/quiz-settings-form'
import { SubmitButton } from '@/shared/ui/submit-button'
import { EmptyState } from '@/shared/ui/empty-state'

export const metadata: Metadata = { title: 'Editar evaluación' }

const field = 'min-h-11 w-full rounded-md border border-line-control bg-sunken px-3 text-body text-fg focus-visible:border-focus focus-visible:outline-none'
const card = 'flex flex-col gap-4 rounded-lg border border-line bg-surface p-5'

type Props = { params: Promise<{ id: string; quizId: string }> }

export default async function QuizEditorPage({ params }: Props) {
  const { id, quizId } = await params
  await requireRole(['admin', 'teacher'], `/admin/cursos/${id}/evaluaciones/${quizId}`)
  if (!z.uuid().safeParse(id).success || !z.uuid().safeParse(quizId).success) notFound()
  const editor = await getQuizEditor(id, quizId)
  if (!editor) notFound()

  const { quiz, questions, attemptCount } = editor
  const locked = attemptCount > 0
  const totalPoints = questions.reduce((sum, question) => sum + question.points, 0)
  const hidden = (
    <>
      <input type="hidden" name="courseId" value={id} />
      <input type="hidden" name="quizId" value={quizId} />
    </>
  )

  return (
    <div className="flex flex-col gap-10">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link href={`/admin/cursos/${id}` as Route} className="text-body-sm text-link hover:text-link-hover">
            ← Volver al curso
          </Link>
          <h1 className="mt-2 text-h1-mobile sm:text-h1">{quiz.title}</h1>
          <p className="mt-1 text-body-sm text-fg-secondary">
            {quiz.status === 'published' ? 'Publicada' : 'Borrador'} · {questions.length} preguntas · {totalPoints} puntos ·{' '}
            {attemptCount} intentos de alumnos
          </p>
        </div>
        {questions.length > 0 ? (
          <form action={setQuizStatusAction}>
            {hidden}
            <input type="hidden" name="status" value={quiz.status === 'published' ? 'draft' : 'published'} />
            <SubmitButton pendingLabel="Guardando…">
              {quiz.status === 'published' ? 'Pasar a borrador' : 'Publicar evaluación'}
            </SubmitButton>
          </form>
        ) : null}
      </header>

      <section aria-labelledby="configuracion" className="flex flex-col gap-4">
        <h2 id="configuracion" className="text-h3">Configuración</h2>
        <QuizSettingsForm quiz={quiz} />
      </section>

      <section aria-labelledby="preguntas" className="flex flex-col gap-4">
        <h2 id="preguntas" className="text-h3">Preguntas</h2>
        {locked ? (
          <p className="rounded-md bg-status-info-bg px-3 py-2.5 text-body-sm text-status-info-fg">
            Esta evaluación ya tiene intentos de alumnos. Para no alterar notas ya registradas, las preguntas quedan bloqueadas.
          </p>
        ) : null}
        {questions.length === 0 ? (
          <EmptyState title="Todavía no hay preguntas" description="Agregá preguntas de opción múltiple o de verdadero/falso. La corrección es automática." />
        ) : (
          <ol className="flex flex-col gap-3">
            {questions.map((question, index) => (
              <li key={question.id} className={card}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <p className="text-body-lg text-fg">
                    <span className="mr-2 font-mono text-label text-fg-muted">{index + 1}.</span>
                    {question.prompt}
                  </p>
                  <span className="text-caption text-fg-muted">
                    {question.type === 'true_false' ? 'Verdadero/Falso' : 'Opción múltiple'} · {question.points} pt
                  </span>
                </div>
                <ul className="flex flex-col gap-1.5">
                  {question.options.map((option) => (
                    <li
                      key={option.id}
                      className={`rounded-md px-3 py-2 text-body-sm ${option.is_correct ? 'bg-status-success-bg text-status-success-fg' : 'bg-subtle text-fg-secondary'}`}
                    >
                      {option.is_correct ? '✓ ' : ''}
                      {option.text}
                    </li>
                  ))}
                </ul>
                {!locked ? (
                  <form action={deleteQuestionAction} className="self-end">
                    {hidden}
                    <input type="hidden" name="questionId" value={question.id} />
                    <button type="submit" className="text-body-sm text-status-danger-fg hover:underline">
                      Eliminar pregunta
                    </button>
                  </form>
                ) : null}
              </li>
            ))}
          </ol>
        )}

        {!locked ? (
          <div className="grid gap-4 lg:grid-cols-2">
            <form action={addMultipleChoiceQuestionAction} className={card}>
              {hidden}
              <h3 className="text-h4">Nueva pregunta de opción múltiple</h3>
              <label className="flex flex-col gap-1.5 text-label text-fg">
                Enunciado
                <textarea name="prompt" required maxLength={2000} rows={2} className={`${field} py-2`} />
              </label>
              <fieldset className="flex flex-col gap-2">
                <legend className="mb-1 text-label text-fg">Opciones (marcá la correcta)</legend>
                {[0, 1, 2, 3, 4].map((index) => (
                  <div key={index} className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="correct"
                      value={index}
                      defaultChecked={index === 0}
                      aria-label={`La opción ${index + 1} es la correcta`}
                      className="size-4 accent-action"
                    />
                    <input
                      name={`option_${index}`}
                      required={index < 2}
                      maxLength={500}
                      placeholder={index < 2 ? `Opción ${index + 1}` : `Opción ${index + 1} (opcional)`}
                      aria-label={`Texto de la opción ${index + 1}`}
                      className={field}
                    />
                  </div>
                ))}
              </fieldset>
              <label className="flex max-w-40 flex-col gap-1.5 text-label text-fg">
                Puntos
                <input name="points" type="number" min={1} max={100} defaultValue={1} required className={field} />
              </label>
              <SubmitButton pendingLabel="Agregando…" className="self-start">Agregar pregunta</SubmitButton>
            </form>

            <form action={addTrueFalseQuestionAction} className={card}>
              {hidden}
              <h3 className="text-h4">Nueva pregunta de verdadero o falso</h3>
              <label className="flex flex-col gap-1.5 text-label text-fg">
                Afirmación
                <textarea name="prompt" required maxLength={2000} rows={2} className={`${field} py-2`} />
              </label>
              <fieldset className="flex gap-6">
                <legend className="mb-2 text-label text-fg">Respuesta correcta</legend>
                <label className="flex items-center gap-2 text-body">
                  <input type="radio" name="answer" value="true" defaultChecked className="size-4 accent-action" /> Verdadero
                </label>
                <label className="flex items-center gap-2 text-body">
                  <input type="radio" name="answer" value="false" className="size-4 accent-action" /> Falso
                </label>
              </fieldset>
              <label className="flex max-w-40 flex-col gap-1.5 text-label text-fg">
                Puntos
                <input name="points" type="number" min={1} max={100} defaultValue={1} required className={field} />
              </label>
              <SubmitButton pendingLabel="Agregando…" className="self-start">Agregar pregunta</SubmitButton>
            </form>
          </div>
        ) : null}
      </section>
    </div>
  )
}
