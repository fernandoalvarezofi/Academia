'use client'

import { useActionState } from 'react'
import { FormMessage } from '@/shared/ui/form-message'
import { SubmitButton } from '@/shared/ui/submit-button'
import { TextField } from '@/shared/ui/text-field'
import { initialFormState } from '@/modules/auth/form-state'
import type { Tables } from '@/shared/supabase/database.types'
import { saveQuizSettingsAction } from '../actions'

type Quiz = Pick<Tables<'quizzes'>, 'id' | 'course_id' | 'title' | 'description' | 'passing_score' | 'max_attempts' | 'time_limit_minutes'>

export function QuizSettingsForm({ quiz }: { quiz: Quiz }) {
  const [state, action] = useActionState(saveQuizSettingsAction, initialFormState)

  return (
    <form action={action} className="flex max-w-2xl flex-col gap-5" noValidate>
      <input type="hidden" name="courseId" value={quiz.course_id} />
      <input type="hidden" name="quizId" value={quiz.id} />
      <FormMessage status={state.status} message={state.message} />
      <TextField label="Título" name="title" required maxLength={200} defaultValue={quiz.title} error={state.fieldErrors?.title} />
      <div className="flex flex-col gap-1.5">
        <label htmlFor="field-description" className="text-label text-fg">Consigna para el alumno</label>
        <textarea
          id="field-description"
          name="description"
          rows={3}
          maxLength={5000}
          defaultValue={quiz.description ?? ''}
          className="min-h-11 rounded-md border border-line-control bg-sunken px-3 py-2 text-body text-fg focus-visible:border-focus focus-visible:outline-none"
        />
      </div>
      <div className="grid gap-5 sm:grid-cols-3">
        <TextField
          label="Nota mínima (%)"
          name="passingScore"
          inputMode="numeric"
          required
          defaultValue={String(quiz.passing_score)}
          error={state.fieldErrors?.passingScore}
        />
        <TextField
          label="Intentos permitidos"
          name="maxAttempts"
          inputMode="numeric"
          defaultValue={quiz.max_attempts?.toString() ?? ''}
          hint="Vacío: ilimitados."
          error={state.fieldErrors?.maxAttempts}
        />
        <TextField
          label="Tiempo límite (min)"
          name="timeLimit"
          inputMode="numeric"
          defaultValue={quiz.time_limit_minutes?.toString() ?? ''}
          hint="Vacío: sin límite."
          error={state.fieldErrors?.timeLimit}
        />
      </div>
      <SubmitButton pendingLabel="Guardando…" className="self-start">Guardar configuración</SubmitButton>
    </form>
  )
}
