import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { AuthPanel } from '@/modules/auth/components/auth-panel'
import { TotpVerifyForm } from '@/modules/auth/components/auth-forms'
import { getSession, homePathFor, safeNextPath, withNext } from '@/shared/auth/session'

export const metadata: Metadata = { title: 'Verificación en dos pasos' }

type Props = { searchParams: Promise<{ next?: string }> }

export default async function VerifyTwoFactorPage({ searchParams }: Props) {
  const { next } = await searchParams
  const session = await getSession()
  if (!session) redirect(withNext('/ingresar', '/verificar-2fa'))
  if (session.aal === 'aal2') redirect(safeNextPath(next, homePathFor(session.profile.role)))

  return (
    <AuthPanel
      title="Verificación en dos pasos"
      description="Ingresá el código de 6 dígitos que muestra tu aplicación de autenticación."
    >
      <TotpVerifyForm next={next} />
    </AuthPanel>
  )
}
