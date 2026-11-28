'use client'

import { useActionState } from 'react'
import { FormMessage } from '@/shared/ui/form-message'
import { SubmitButton } from '@/shared/ui/submit-button'
import { TextField } from '@/shared/ui/text-field'
import { initialFormState, type FormState } from '@/modules/auth/form-state'
import type { ContentField } from '../fields'
import { ImageField } from './image-field'

const control =
  'min-h-11 rounded-md border border-line-control bg-sunken px-3 text-body text-fg focus-visible:border-focus focus-visible:outline-none aria-[invalid=true]:border-danger-400'

type ContentFormProps = {
  action: (previous: FormState, formData: FormData) => Promise<FormState>
  fields: ContentField[]
  hiddenId?: string
  submitLabel: string
  publicBaseUrl: string
}

export function ContentForm({
  action,
  fields,
  hiddenId,
  submitLabel,
  publicBaseUrl,
}: ContentFormProps) {
  const [state, formAction] = useActionState(action, initialFormState)
  const errorFor = (name: string) => state.fieldErrors?.[name]

  return (
    <form action={formAction} className="flex max-w-2xl flex-col gap-5" noValidate>
      {hiddenId ? <input type="hidden" name="id" value={hiddenId} /> : null}
      <FormMessage status={state.status} message={state.message} />
      {fields.map((field) => {
        const id = `field-${field.name}`
        const error = errorFor(field.name)
        switch (field.kind) {
          case 'text':
            return (
              <TextField
                key={field.name}
                label={field.label}
                name={field.name}
                required={field.required}
                maxLength={field.maxLength}
                hint={field.hint}
                inputMode={field.inputMode}
                defaultValue={field.defaultValue}
                error={error}
              />
            )
          case 'textarea':
            return (
              <div key={field.name} className="flex flex-col gap-1.5">
                <label htmlFor={id} className="text-label text-fg">
                  {field.label}
                </label>
                <textarea
                  id={id}
                  name={field.name}
                  rows={field.rows}
                  required={field.required}
                  maxLength={field.maxLength}
                  defaultValue={field.defaultValue}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={field.hint ? `${id}-hint` : undefined}
                  className={`${control} py-2`}
                />
                {field.hint ? (
                  <p id={`${id}-hint`} className="text-body-sm text-fg-muted">
                    {field.hint}
                  </p>
                ) : null}
                {error ? <p className="text-body-sm text-status-danger-fg">{error}</p> : null}
              </div>
            )
          case 'date':
            return (
              <div key={field.name} className="flex flex-col gap-1.5">
                <label htmlFor={id} className="text-label text-fg">
                  {field.label}
                </label>
                <input
                  id={id}
                  type="date"
                  name={field.name}
                  defaultValue={field.defaultValue}
                  aria-invalid={error ? true : undefined}
                  className={control}
                />
                {error ? <p className="text-body-sm text-status-danger-fg">{error}</p> : null}
              </div>
            )
          case 'select':
            return (
              <div key={field.name} className="flex flex-col gap-1.5">
                <label htmlFor={id} className="text-label text-fg">
                  {field.label}
                </label>
                <select
                  id={id}
                  name={field.name}
                  defaultValue={field.defaultValue}
                  className={control}
                >
                  {field.options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            )
          case 'checkbox':
            return (
              <label key={field.name} className="flex items-start gap-3 text-body text-fg">
                <input
                  type="checkbox"
                  name={field.name}
                  defaultChecked={field.defaultChecked}
                  className="mt-1 size-4 accent-action"
                />
                <span>
                  {field.label}
                  {field.hint ? (
                    <span className="block text-body-sm text-fg-muted">{field.hint}</span>
                  ) : null}
                </span>
              </label>
            )
          case 'image':
            return (
              <ImageField
                key={field.name}
                name={field.name}
                label={field.label}
                folder={field.folder}
                altName={field.altName}
                defaultPath={field.defaultPath}
                defaultAlt={field.defaultAlt}
                previewUrl={field.previewUrl}
                publicBaseUrl={publicBaseUrl}
                error={error ?? (field.altName ? errorFor(field.altName) : undefined)}
              />
            )
        }
      })}
      <SubmitButton pendingLabel="Guardando…" className="self-start">
        {submitLabel}
      </SubmitButton>
    </form>
  )
}
