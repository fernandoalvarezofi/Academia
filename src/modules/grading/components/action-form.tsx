'use client'

import { useActionState, useEffect, useRef, startTransition, type ReactNode } from 'react'
import { FormMessage } from '@/shared/ui/form-message'
import { initialFormState, type FormState } from '@/modules/auth/form-state'

type ActionFormProps = {
  action: (previous: FormState, formData: FormData) => Promise<FormState>
  children?: ReactNode
  submitLabel: string
  pendingLabel: string
  tone?: 'primary' | 'secondary' | 'danger'
  className?: string
}

const tones = {
  primary: 'bg-action text-fg-on-action hover:bg-action-hover',
  secondary: 'text-fg ring-1 ring-line ring-inset hover:bg-raised',
  danger: 'text-status-danger-fg ring-1 ring-line ring-inset hover:bg-status-danger-bg',
} as const

export function ActionForm({
  action,
  children,
  submitLabel,
  pendingLabel,
  tone = 'secondary',
  className = 'flex flex-wrap items-end gap-2',
}: ActionFormProps) {
  const [state, formAction, pending] = useActionState(action, initialFormState)
  const formRef = useRef<HTMLFormElement>(null)
  const fieldErrors = Object.values(state.fieldErrors ?? {}).filter(Boolean)

  useEffect(() => {
    if (state.status === 'success') formRef.current?.reset()
  }, [state])

  return (
    <div className="flex flex-col gap-2">
      <form
        ref={formRef}
        noValidate
        className={className}
        onSubmit={(event) => {
          event.preventDefault()
          const formData = new FormData(event.currentTarget)
          startTransition(() => formAction(formData))
        }}
      >
        {children}
        <button
          type="submit"
          disabled={pending}
          aria-disabled={pending}
          className={`inline-flex min-h-10 items-center justify-center rounded-full px-4 text-label transition-colors duration-120 ease-standard disabled:cursor-not-allowed disabled:opacity-60 ${tones[tone]}`}
        >
          {pending ? pendingLabel : submitLabel}
        </button>
      </form>
      <FormMessage
        status={state.status}
        message={
          fieldErrors.length > 0 ? `${state.message} ${fieldErrors.join(' ')}` : state.message
        }
      />
    </div>
  )
}
