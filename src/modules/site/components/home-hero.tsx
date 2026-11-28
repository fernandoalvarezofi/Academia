import { ButtonLink } from '@/shared/ui/button-link'
import { Container } from '@/shared/ui/container'
import { DemoBadge } from '@/shared/ui/demo-label'
import { homeSectionIds } from '../content'
import type { ProgramPreview } from '../home-content'
import { CompactProgramCard } from './program-card'
import { PlatformHighlights } from './platform-highlights'

const MAX_HERO_PROGRAMS = 4

type HomeHeroProps = {
  programs: ProgramPreview[]
  isDemo: boolean
}

function selectHeroPrograms(programs: ProgramPreview[]) {
  const openPrograms = programs.filter((program) => program.isEnrollmentOpen)
  const hasOpenEnrollment = openPrograms.length > 0
  return {
    hasOpenEnrollment,
    heroPrograms: (hasOpenEnrollment ? openPrograms : programs).slice(0, MAX_HERO_PROGRAMS),
  }
}

export function HomeHero({ programs, isDemo }: HomeHeroProps) {
  const { hasOpenEnrollment, heroPrograms } = selectHeroPrograms(programs)
  const hasPrograms = heroPrograms.length > 0
  const hasOddCount = heroPrograms.length % 2 === 1
  return (
    <section aria-labelledby="inicio-titulo" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 left-1/2 size-[42rem] -translate-x-1/2 rounded-full bg-radial from-tone-teal/20 to-transparent to-70% blur-2xl" />
        <div className="absolute top-1/3 -right-40 size-[34rem] rounded-full bg-radial from-tone-indigo/20 to-transparent to-70% blur-2xl" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-line" />
      </div>
      <Container className="grid gap-14 pt-16 pb-20 md:pt-24 md:pb-28 lg:grid-cols-12 lg:items-center lg:gap-6">
        <div className="lg:col-span-6 lg:pr-6">
          <p className="inline-flex items-center gap-2 rounded-full bg-raised px-3 py-1.5 text-label text-fg-secondary ring-1 ring-line">
            <span aria-hidden="true" className="size-2 rounded-full bg-tone-teal" />
            Academia de ciberseguridad
          </p>
          <h1
            id="inicio-titulo"
            className="mt-6 text-h1-mobile sm:text-display-mobile md:text-display lg:text-h1 xl:text-display"
          >
            Formación en ciberseguridad, <span className="text-fg-accent">de punta a punta.</span>
          </h1>
          <p className="mt-6 max-w-xl text-body-lg-mobile text-fg-secondary md:text-body-lg">
            Diplomaturas, especializaciones, cursos y seminarios con clases grabadas y en vivo,
            evaluaciones y certificados verificables.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/programas" variant="primary">
              Ver programas
            </ButtonLink>
            <ButtonLink href="/inscripciones" variant="secondary">
              Cómo inscribirme
            </ButtonLink>
          </div>
        </div>
        {hasPrograms && (
          <div id={homeSectionIds.openPrograms} className="lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-h3 text-fg">
                {hasOpenEnrollment ? 'Inscripciones abiertas' : 'Programas'}
              </h2>
              {isDemo && <DemoBadge />}
            </div>
            <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8">
              {heroPrograms.map((program, index) => {
                const isWide = hasOddCount && index === 0
                return (
                  <li key={program.id} className={isWide ? 'col-span-2' : ''}>
                    <CompactProgramCard
                      program={program}
                      isFeatured={index === 0}
                      isWide={isWide}
                    />
                  </li>
                )
              })}
            </ul>
          </div>
        )}
        {!hasPrograms && <PlatformHighlights />}
      </Container>
    </section>
  )
}
