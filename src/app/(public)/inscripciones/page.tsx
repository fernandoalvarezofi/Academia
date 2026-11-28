import type { Metadata } from 'next'
import { Container } from '@/shared/ui/container'
import { ButtonLink } from '@/shared/ui/button-link'
import { PageIntro, PortalEmptyState } from '@/modules/portal/components/page-intro'
import { ProgramGrid } from '@/modules/portal/components/program-grid'
import { listPublishedPrograms } from '@/modules/portal/services'
import { getServerEnv } from '@/shared/config/server-env'

export const metadata: Metadata = { title: 'Inscripciones' }

export default async function EnrollmentPage() {
  const programs = await listPublishedPrograms()
  const registrationEnabled = getServerEnv().REGISTRATION_ENABLED

  const steps = registrationEnabled
    ? [
        { title: 'Creá tu cuenta', text: 'Registrate con tu correo y confirmalo desde el enlace que te enviamos.' },
        { title: 'Elegí tu programa', text: 'Revisá la oferta con inscripción abierta y su plan de estudios.' },
        { title: 'Enviá tu solicitud', text: 'Desde el campus pedís la inscripción al programa o curso elegido.' },
        { title: 'Empezá a cursar', text: 'Cuando la academia aprueba tu solicitud, el curso aparece en tu campus.' },
      ]
    : [
        { title: 'Elegí tu programa', text: 'Revisá la oferta con inscripción abierta y su plan de estudios.' },
        { title: 'Contactá a la academia', text: 'La administración crea tu cuenta e inicia tu inscripción.' },
        { title: 'Activá tu acceso', text: 'Vas a recibir un correo para elegir tu contraseña e ingresar al campus.' },
        { title: 'Empezá a cursar', text: 'Tus cursos aparecen en el campus con tu avance y tus materiales.' },
      ]

  return (
    <>
      <PageIntro
        eyebrow="Inscripciones"
        title="Cómo inscribirte"
        description="La inscripción es por solicitud y la confirma la academia. No se realizan pagos en la plataforma."
      >
        <div className="flex flex-wrap gap-3">
          {registrationEnabled ? (
            <ButtonLink href="/registro" variant="primary" size="md">Crear cuenta</ButtonLink>
          ) : null}
          <ButtonLink href="/ingresar" variant="secondary" size="md">Ingresar al campus</ButtonLink>
        </div>
      </PageIntro>
      <Container className="flex flex-col gap-14 py-12 sm:py-16">
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-xl border border-line bg-raised p-6">
              <span className="font-mono text-overline text-fg-accent">{String(index + 1).padStart(2, '0')}</span>
              <p className="mt-3 text-h4 text-fg">{step.title}</p>
              <p className="mt-2 text-body-sm text-fg-secondary">{step.text}</p>
            </li>
          ))}
        </ol>
        <section aria-labelledby="open-title" className="flex flex-col gap-6">
          <h2 id="open-title" className="text-h2-mobile text-fg sm:text-h2">Inscripciones abiertas</h2>
          {programs.length === 0 ? (
            <PortalEmptyState title="No hay inscripciones abiertas por el momento" description="Cuando la academia abra una nueva convocatoria, la vas a ver acá." />
          ) : (
            <ProgramGrid programs={programs} />
          )}
        </section>
      </Container>
    </>
  )
}
