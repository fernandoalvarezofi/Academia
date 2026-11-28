import type { Metadata } from 'next'
import Link from 'next/link'
import { AuthPanel } from '@/modules/auth/components/auth-panel'
import { RecoverPasswordForm } from '@/modules/auth/components/auth-forms'

export const metadata: Metadata = { title: 'Recuperar contraseña' }

export default function RecoverPasswordPage() {
  return (
    <AuthPanel
      title="Recuperar contraseña"
      description="Ingresá el correo de tu cuenta y te enviamos un enlace para crear una contraseña nueva."
      footer={
        <Link href="/ingresar" className="text-link hover:text-link-hover">
          Volver a ingresar
        </Link>
      }
    >
      <RecoverPasswordForm />
    </AuthPanel>
  )
}
