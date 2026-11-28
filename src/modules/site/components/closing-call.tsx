import type { Route } from 'next'
import { ButtonLink } from '@/shared/ui/button-link'
import { Container } from '@/shared/ui/container'
import { homeSectionIds } from '../content'

type ClosingCallProps = {
  hasOpenPrograms: boolean
  hasAcademicOffer: boolean
}

type ClosingAction = { label: string; href: Route }

function closingActions({ hasOpenPrograms }: ClosingCallProps): ClosingAction[] {
  return hasOpenPrograms
    ? [
        { label: 'Ver inscripciones abiertas', href: '/inscripciones' },
        { label: 'Ver programas', href: '/programas' },
      ]
    : [
        { label: 'Cómo inscribirme', href: '/inscripciones' },
        { label: 'Crear cuenta', href: '/registro' },
      ]
}

export function ClosingCall(props: ClosingCallProps) {
  const [primaryAction, ...secondaryActions] = closingActions(props)

  return (
    <section
      id={homeSectionIds.enrollment}
      aria-labelledby="inscripciones-titulo"
      className="border-t border-line py-20 md:py-32"
    >
      <Container>
        <div className="mx-auto max-w-editorial text-center">
          <p className="font-mono text-overline text-fg-accent uppercase">Inscripciones</p>
          <h2
            id="inscripciones-titulo"
            className="mt-6 text-h1-mobile sm:text-display-mobile md:text-display"
          >
            Empezá tu formación <span className="text-fg-accent">hoy.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-body-lg-mobile text-fg-secondary md:text-body-lg">
            {props.hasOpenPrograms
              ? 'Creá tu cuenta, elegí un programa con inscripción abierta y enviá tu solicitud.'
              : 'Creá tu cuenta y, cuando abra la convocatoria, solicitá tu inscripción desde la ficha del programa.'}
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            {primaryAction && (
              <ButtonLink href={primaryAction.href} variant="primary">
                {primaryAction.label}
              </ButtonLink>
            )}
            {secondaryActions.map((action) => (
              <ButtonLink key={action.href} href={action.href} variant="secondary">
                {action.label}
              </ButtonLink>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
