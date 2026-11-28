import { Container } from '@/shared/ui/container'
import { SectionIntro } from '@/shared/ui/section-intro'
import { ProgramCard, type ProgramPreview } from './program-card'

const MAX_OFFER_PROGRAMS = 6

export function ProgramOffer({ programs }: { programs: ProgramPreview[] }) {
  if (programs.length === 0) return null

  const hasOpenEnrollment = programs.some((program) => program.isEnrollmentOpen)

  return (
    <section aria-labelledby="oferta-titulo" className="py-16 md:py-24">
      <Container>
        <SectionIntro
          overline="Oferta académica"
          titleId="oferta-titulo"
          title={hasOpenEnrollment ? 'Inscripciones abiertas' : 'Programas'}
          className="border-b border-line pb-8"
        />
        <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {programs.slice(0, MAX_OFFER_PROGRAMS).map((program) => (
            <li key={program.id}>
              <ProgramCard program={program} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
