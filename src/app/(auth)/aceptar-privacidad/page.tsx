import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { AuthPanel } from '@/modules/auth/components/auth-panel'
import { acceptPrivacyAction } from '@/modules/auth/actions'
import { getSession, homePathFor, safeNextPath, withNext } from '@/shared/auth/session'
import { SubmitButton } from '@/shared/ui/submit-button'

export const metadata: Metadata = { title: 'Política de privacidad' }

type Props = { searchParams: Promise<{ next?: string }> }

export default async function AcceptPrivacyPage({ searchParams }: Props) {
  const { next } = await searchParams
  const session = await getSession()
  if (!session) redirect(withNext('/ingresar', '/aceptar-privacidad'))
  if (!session.needsPrivacyAcceptance) redirect(safeNextPath(next, homePathFor(session.profile.role)))

  return (
    <AuthPanel
      title="Antes de continuar"
      description="Para usar el campus necesitamos que aceptes la política de privacidad y el tratamiento de tus datos personales."
    >
      <form action={acceptPrivacyAction} className="flex flex-col gap-5">
        {next ? <input type="hidden" name="next" value={next} /> : null}
        <label className="flex items-start gap-3 text-body-sm text-fg-secondary">
          <input type="checkbox" name="privacy" required className="mt-0.5 size-4 accent-action" />
          <span>
            Acepto la{' '}
            <a href="/privacidad" target="_blank" rel="noopener" className="text-link underline underline-offset-2 hover:text-link-hover">
              política de privacidad
            </a>
            , los{' '}
            <a href="/terminos" target="_blank" rel="noopener" className="text-link underline underline-offset-2 hover:text-link-hover">
              términos de uso
            </a>{' '}
            y el tratamiento de mis datos personales.
          </span>
        </label>
        <SubmitButton pendingLabel="Guardando…">Continuar</SubmitButton>
      </form>
    </AuthPanel>
  )
}
