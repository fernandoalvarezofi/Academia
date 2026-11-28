import type { Metadata } from 'next'
import { AuthPanel } from '@/modules/auth/components/auth-panel'
import { ResetPasswordForm } from '@/modules/auth/components/auth-forms'
import { getSession } from '@/shared/auth/session'

export const metadata: Metadata = { title: 'Nueva contraseña' }

export default async function ResetPasswordPage() {
  const session = await getSession()

  if (!session) {
    return (
      <AuthPanel
        title="El enlace venció"
        description="Pedí un enlace nuevo desde la opción para recuperar tu contraseña."
      />
    )
  }

  return (
    <AuthPanel title="Elegí una contraseña nueva" description="Vas a usarla para ingresar de ahora en adelante.">
      <ResetPasswordForm />
    </AuthPanel>
  )
}
