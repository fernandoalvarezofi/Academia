import type { Metadata } from 'next'
import Link from 'next/link'
import { AuthPanel } from '@/modules/auth/components/auth-panel'
import { GoogleSignIn } from '@/modules/auth/components/google-sign-in'
import { SignUpForm } from '@/modules/auth/components/auth-forms'
import { getServerEnv } from '@/shared/config/server-env'

export const metadata: Metadata = { title: 'Crear cuenta' }

export default function SignUpPage() {
  if (!getServerEnv().REGISTRATION_ENABLED) {
    return (
      <AuthPanel
        title="Registro no disponible"
        description="Por el momento las cuentas las crea la administración de la academia."
        footer={
          <Link href="/ingresar" className="text-link hover:text-link-hover">
            Ir a ingresar
          </Link>
        }
      />
    )
  }

  return (
    <AuthPanel
      title="Crear cuenta"
      description="Con tu cuenta vas a poder solicitar la inscripción a cursos y programas."
      footer={
        <p>
          ¿Ya tenés cuenta? <Link href="/ingresar" className="text-link hover:text-link-hover">Ingresá</Link>
        </p>
      }
    >
      {getServerEnv().GOOGLE_AUTH_ENABLED ? <GoogleSignIn label="Registrarme con Google" /> : null}
      <SignUpForm />
    </AuthPanel>
  )
}
