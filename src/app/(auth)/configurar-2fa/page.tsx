import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { AuthPanel } from '@/modules/auth/components/auth-panel'
import { TotpEnrollment } from '@/modules/auth/components/auth-forms'
import { getSession, withNext } from '@/shared/auth/session'

export const metadata: Metadata = { title: 'Autenticación en dos pasos' }

type Props = { searchParams: Promise<{ next?: string }> }

export default async function ConfigureTwoFactorPage({ searchParams }: Props) {
  const { next } = await searchParams
  const session = await getSession()
  if (!session) redirect(withNext('/ingresar', '/configurar-2fa'))
  if (session.hasVerifiedFactor) redirect(withNext('/verificar-2fa', next ?? '/'))

  return (
    <AuthPanel
      title="Activá la autenticación en dos pasos"
      description="Es obligatoria para docentes y administradores: protege los cursos, las notas y los datos de los alumnos."
    >
      <TotpEnrollment next={next} />
    </AuthPanel>
  )
}
