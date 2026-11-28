'use client'

import { useActionState } from 'react'
import { FormMessage } from '@/shared/ui/form-message'
import { SubmitButton } from '@/shared/ui/submit-button'
import { TextField } from '@/shared/ui/text-field'
import { initialFormState } from '@/modules/auth/form-state'
import { saveCourseAction } from '../actions'
import type { AdminCourse } from '../admin'

const fieldClass = 'min-h-11 rounded-md border border-line-control bg-surface px-3 text-body text-fg focus-visible:border-focus focus-visible:outline-none'

export function CourseForm({ course }: { course?: AdminCourse }) {
  const [state, action] = useActionState(saveCourseAction, initialFormState)

  return (
    <form action={action} className="flex max-w-2xl flex-col gap-5" noValidate>
      {course ? <input type="hidden" name="id" value={course.id} /> : null}
      <FormMessage status={state.status} message={state.message} />
      <TextField label="Título" name="title" required defaultValue={course?.title} error={state.fieldErrors?.title} />
      <TextField label="Dirección web" name="slug" required defaultValue={course?.slug} hint="Minúsculas, números y guiones." error={state.fieldErrors?.slug} />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Nivel" name="level" defaultValue={course?.level ?? ''} hint="Por ejemplo: Inicial, Intermedio, Avanzado." />
        <TextField label="Carga horaria (horas)" name="hours" inputMode="decimal" defaultValue={course?.hours?.toString() ?? ''} error={state.fieldErrors?.hours} />
      </div>
      <TextField label="Resumen" name="summary" maxLength={500} defaultValue={course?.summary ?? ''} />
      <div className="flex flex-col gap-1.5">
        <label htmlFor="field-description" className="text-label text-fg">Descripción</label>
        <textarea id="field-description" name="description" rows={6} maxLength={20000} defaultValue={course?.description ?? ''} className={`${fieldClass} py-2`} />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="field-status" className="text-label text-fg">Estado</label>
        <select id="field-status" name="status" defaultValue={course?.status ?? 'draft'} className={fieldClass}>
          <option value="draft">Borrador</option>
          <option value="published">Publicado</option>
        </select>
      </div>
      <SubmitButton pendingLabel="Guardando…" className="self-start">{course ? 'Guardar cambios' : 'Crear curso'}</SubmitButton>
    </form>
  )
}
