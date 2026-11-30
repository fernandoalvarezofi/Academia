'use client'

import { useActionState, type ReactNode } from 'react'
import { useFormStatus } from 'react-dom'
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

function Submit({
  label,
  pendingLabel,
  tone,
}: {
  label: string
  pendingLabel: string
  tone: keyof typeof tones
}) {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      aria-disabled={pending}
      className={`inline-flex min-h-10 items-center justify-center rounded-full px-4 text-label transition-colors duration-120 ease-standard disabled:cursor-not-allowed disabled:opacity-60 ${tones[tone]}`}
    >
      {pending ? pendingLabel : label}
    </button>
  )
}

export function ActionForm({
  action,
  children,
  submitLabel,
  pendingLabel,
  tone = 'secondary',
  className = 'flex flex-wrap items-end gap-2',
}: ActionFormProps) {
  const [state, formAction] = useActionState(action, initialFormState)
  const fieldErrors = Object.values(state.fieldErrors ?? {}).filter(Boolean)

  return (
    <div className="flex flex-col gap-2">
      <form action={formAction} className={className} noValidate>
        {children}
        <Submit label={submitLabel} pendingLabel={pendingLabel} tone={tone} />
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
