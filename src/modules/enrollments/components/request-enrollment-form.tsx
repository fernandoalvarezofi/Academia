'use client'

import { useActionState } from 'react'
import { FormMessage } from '@/shared/ui/form-message'
import { SubmitButton } from '@/shared/ui/submit-button'
import { initialFormState } from '@/modules/auth/form-state'
import { requestProgramEnrollmentAction } from '../actions'

export function RequestEnrollmentForm({ programId, slug }: { programId: string; slug: string }) {
  const [state, action] = useActionState(requestProgramEnrollmentAction, initialFormState)

  if (state.status === 'success') return <FormMessage status="success" message={state.message} />

  return (
    <form action={action} className="flex flex-col gap-3">
      <input type="hidden" name="programId" value={programId} />
      <input type="hidden" name="slug" value={slug} />
      <FormMessage status={state.status} message={state.message} />
      <SubmitButton pendingLabel="Enviando…">Solicitar inscripción</SubmitButton>
    </form>
  )
}
