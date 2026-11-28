'use client'

import { useActionState } from 'react'
import { FormMessage } from '@/shared/ui/form-message'
import { SubmitButton } from '@/shared/ui/submit-button'
import { TextField } from '@/shared/ui/text-field'
import { initialFormState } from '@/modules/auth/form-state'
import { saveProgramAction } from '../actions'
import type { AdminProgram } from '../admin'

const TYPES = [
  { value: 'diploma', label: 'Diplomatura' },
  { value: 'specialization', label: 'Especialización' },
  { value: 'course', label: 'Curso' },
  { value: 'seminar', label: 'Seminario' },
] as const

const fieldClass = 'min-h-11 rounded-md border border-line-control bg-surface px-3 text-body text-fg focus-visible:border-focus focus-visible:outline-none'

export function ProgramForm({ program }: { program?: AdminProgram }) {
  const [state, action] = useActionState(saveProgramAction, initialFormState)

  return (
    <form action={action} className="flex max-w-2xl flex-col gap-5" noValidate>
      {program ? <input type="hidden" name="id" value={program.id} /> : null}
      <FormMessage status={state.status} message={state.message} />
      <TextField label="Título" name="title" required defaultValue={program?.title} error={state.fieldErrors?.title} />
      <TextField
        label="Dirección web"
        name="slug"
        required
        defaultValue={program?.slug}
        hint="Se usa en la URL pública: /programas/esta-direccion"
        error={state.fieldErrors?.slug}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="field-type" className="text-label text-fg">Tipo</label>
          <select id="field-type" name="type" defaultValue={program?.type ?? 'diploma'} className={fieldClass}>
            {TYPES.map((type) => (
              <option key={type.value} value={type.value}>{type.label}</option>
            ))}
          </select>
        </div>
        <TextField
          label="Carga horaria (horas)"
          name="hours"
          inputMode="decimal"
          defaultValue={program?.hours?.toString() ?? ''}
          error={state.fieldErrors?.hours}
        />
      </div>
      <TextField label="Resumen" name="summary" maxLength={500} defaultValue={program?.summary ?? ''} error={state.fieldErrors?.summary} />
      <div className="flex flex-col gap-1.5">
        <label htmlFor="field-description" className="text-label text-fg">Descripción</label>
        <textarea
          id="field-description"
          name="description"
          rows={8}
          maxLength={20000}
          defaultValue={program?.description ?? ''}
          className={`${fieldClass} py-2`}
        />
        <p className="text-body-sm text-fg-muted">Separá los párrafos con una línea en blanco.</p>
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="field-status" className="text-label text-fg">Estado</label>
        <select id="field-status" name="status" defaultValue={program?.status ?? 'draft'} className={fieldClass}>
          <option value="draft">Borrador (no visible en el sitio)</option>
          <option value="published">Publicado</option>
        </select>
      </div>
      <SubmitButton pendingLabel="Guardando…" className="self-start">
        {program ? 'Guardar cambios' : 'Crear programa'}
      </SubmitButton>
    </form>
  )
}
