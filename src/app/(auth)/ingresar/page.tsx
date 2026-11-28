import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { AuthPanel } from '@/modules/auth/components/auth-panel'
import { GoogleSignIn } from '@/modules/auth/components/google-sign-in'
import { SignInForm } from '@/modules/auth/components/auth-forms'
import { getSession, homePathFor, safeNextPath } from '@/shared/auth/session'
import { getServerEnv } from '@/shared/config/server-env'

export const metadata: Metadata = { title: 'Ingresar' }

type Props = { searchParams: Promise<{ next?: string; error?: string }> }

export default async function SignInPage({ searchParams }: Props) {
  const { next, error } = await searchParams
  const session = await getSession()
  if (session?.profile.isActive) redirect(safeNextPath(next, homePathFor(session.profile.role)))

  const registrationEnabled = getServerEnv().REGISTRATION_ENABLED
  const description =
    error === 'enlace'
      ? 'El enlace no es válido o ya venció. Ingresá con tu correo y contraseña o pedí uno nuevo.'
      : 'Accedé al campus o a la administración con tu cuenta.'

  return (
    <AuthPanel
      title="Ingresar"
      description={description}
      footer={
        registrationEnabled ? (
          <p>
            ¿No tenés cuenta? <Link href="/registro" className="text-link hover:text-link-hover">Creá una</Link>
          </p>
        ) : undefined
      }
    >
      {getServerEnv().GOOGLE_AUTH_ENABLED ? <GoogleSignIn next={next} label="Continuar con Google" /> : null}
      <SignInForm next={next} />
    </AuthPanel>
  )
}
