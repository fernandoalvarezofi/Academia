'use client'

import { useActionState, useEffect, useRef } from 'react'
import { FormMessage } from '@/shared/ui/form-message'
import { SubmitButton } from '@/shared/ui/submit-button'
import { initialFormState } from '@/modules/auth/form-state'
import { postMessageAction } from '../actions'

export function ReplyForm({ threadId, placeholder }: { threadId: string; placeholder: string }) {
  const [state, action] = useActionState(postMessageAction, initialFormState)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.status === 'success') formRef.current?.reset()
  }, [state])

  return (
    <form ref={formRef} action={action} className="flex flex-col gap-3">
      <input type="hidden" name="threadId" value={threadId} />
      {state.status === 'error' ? <FormMessage status="error" message={state.message ?? state.fieldErrors?.body} /> : null}
      <label htmlFor="message-body" className="sr-only">Mensaje</label>
      <textarea
        id="message-body"
        name="body"
        required
        rows={4}
        maxLength={5000}
        placeholder={placeholder}
        className="min-h-24 rounded-md border border-line-control bg-sunken px-3 py-2 text-body text-fg focus-visible:border-focus focus-visible:outline-none"
      />
      <SubmitButton pendingLabel="Enviando…" className="self-end">Enviar</SubmitButton>
    </form>
  )
}
