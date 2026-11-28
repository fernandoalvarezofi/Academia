import { ButtonLink } from '@/shared/ui/button-link'
import { Container } from '@/shared/ui/container'
import { homeSectionIds, type HomeSectionId } from '../content'

type ClosingCallProps = {
  hasOpenPrograms: boolean
  hasAcademicOffer: boolean
}

type ClosingAction = {
  label: string
  sectionId: HomeSectionId
}

function closingActions({ hasOpenPrograms, hasAcademicOffer }: ClosingCallProps): ClosingAction[] {
  if (!hasOpenPrograms) {
    return [
      { label: 'Conocé el campus', sectionId: homeSectionIds.campus },
      { label: 'Clases en vivo', sectionId: homeSectionIds.live },
    ]
  }
  return [
    { label: 'Ver inscripciones abiertas', sectionId: homeSectionIds.openPrograms },
    ...(hasAcademicOffer ? [{ label: 'Ver la oferta', sectionId: homeSectionIds.offer }] : []),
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
              : 'Las inscripciones se hacen por solicitud. Mientras tanto, conocé cómo se cursa en el campus.'}
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            {primaryAction && (
              <ButtonLink href={`#${primaryAction.sectionId}`} variant="primary">
                {primaryAction.label}
              </ButtonLink>
            )}
            {secondaryActions.map((action) => (
              <ButtonLink key={action.sectionId} href={`#${action.sectionId}`} variant="secondary">
                {action.label}
              </ButtonLink>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
