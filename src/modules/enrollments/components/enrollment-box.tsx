import Link from 'next/link'
import type { Route } from 'next'
import { getSession } from '@/shared/auth/session'
import { getServerEnv } from '@/shared/config/server-env'
import { getProgramEnrollmentState } from '../services'
import { RequestEnrollmentForm } from './request-enrollment-form'

export async function EnrollmentBox({ programId, slug }: { programId: string; slug: string }) {
  const session = await getSession()

  if (!session) {
    const next = encodeURIComponent(`/programas/${slug}`)
    return (
      <div className="flex flex-col gap-3 text-body-sm text-fg-secondary">
        <p>Para solicitar la inscripción necesitás una cuenta.</p>
        <Link
          href={`/ingresar?next=${next}` as Route}
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-action px-5 text-label text-fg-on-action hover:bg-action-hover"
        >
          Ingresar
        </Link>
        {getServerEnv().REGISTRATION_ENABLED ? (
          <Link href="/registro" className="text-center text-link hover:text-link-hover">
            Crear cuenta
          </Link>
        ) : null}
      </div>
    )
  }

  if (session.profile.role !== 'student') return null

  const state = await getProgramEnrollmentState(session.profile.id, programId)
  if (state === 'enrolled') {
    return (
      <p className="rounded-md bg-status-success-bg px-3 py-2.5 text-body-sm text-status-success-fg">
        Ya estás inscripto. Encontrás los cursos en tu campus.
      </p>
    )
  }
  if (state === 'pending') {
    return (
      <p className="rounded-md bg-status-info-bg px-3 py-2.5 text-body-sm text-status-info-fg">
        Tu solicitud está en revisión. Podés seguirla en Mis solicitudes.
      </p>
    )
  }
  return <RequestEnrollmentForm programId={programId} slug={slug} />
}
