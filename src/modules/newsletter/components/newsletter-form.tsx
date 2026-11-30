'use client'

import Link from 'next/link'
import { useActionState } from 'react'
import { ArrowRight, CircleCheck } from 'lucide-react'
import { initialFormState } from '@/modules/auth/form-state'
import { SubmitButton } from '@/shared/ui/submit-button'
import { subscribeNewsletterAction } from '../actions'

export function NewsletterForm() {
  const [state, formAction] = useActionState(subscribeNewsletterAction, initialFormState)

  if (state.status === 'success') {
    return (
      <p
        role="status"
        className="flex max-w-md items-start gap-2 rounded-lg bg-white/10 px-4 py-3 text-body-sm text-brand-100 ring-1 ring-white/20"
      >
        <CircleCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-300" />
        {state.message}
      </p>
    )
  }

  return (
    <form action={formAction} className="flex w-full max-w-md flex-col gap-3" noValidate>
      <div className="flex rounded-xl bg-white p-1.5 shadow-raised">
        <label htmlFor="newsletter-email" className="sr-only">
          Tu correo
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          maxLength={254}
          placeholder="Tu correo"
          aria-invalid={state.status === 'error' || undefined}
          aria-describedby={state.status === 'error' ? 'newsletter-error' : undefined}
          className="min-w-0 flex-1 bg-transparent px-3 text-body text-ink-900 placeholder:text-ink-500 focus:outline-none"
        />
        <SubmitButton pendingLabel="Enviando…" className="gap-1.5 rounded-lg">
          <ArrowRight aria-hidden="true" className="size-4" />
          Suscribirme
        </SubmitButton>
      </div>
      <div aria-hidden="true" className="hidden">
        <label htmlFor="newsletter-website">Sitio web</label>
        <input
          id="newsletter-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <label className="flex cursor-pointer items-center gap-2 text-body-sm text-brand-100">
        <input
          name="privacy"
          type="checkbox"
          required
          className="rounded size-4 shrink-0 cursor-pointer accent-white"
        />
        <span>
          Acepto la{' '}
          <Link href="/privacidad" className="text-accent-300 underline-offset-2 hover:underline">
            política de privacidad
          </Link>
        </span>
      </label>
      {state.status === 'error' ? (
        <p id="newsletter-error" role="alert" className="text-body-sm text-danger-300">
          {state.message}
        </p>
      ) : null}
    </form>
  )
}
