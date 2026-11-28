import { ButtonLink } from '@/shared/ui/button-link'
import { Container } from '@/shared/ui/container'
import { hero, homeSections } from '../content'
import { BrandName } from './brand-name'
import { CompactProgramCard, type ProgramPreview } from './program-card'

const MAX_HERO_PROGRAMS = 3

export function HomeHero({ openPrograms }: { openPrograms: ProgramPreview[] }) {
  const heroPrograms = openPrograms.slice(0, MAX_HERO_PROGRAMS)

  return (
    <section aria-labelledby="inicio-titulo" className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 -z-10 size-160 translate-x-1/3 rounded-full bg-radial from-selected to-transparent to-70% blur-3xl"
      />
      <Container className="flex min-h-140 flex-col justify-end gap-12 pt-24 pb-16 md:min-h-160 md:pb-20">
        <div className="max-w-4xl">
          <p className="font-mono text-overline text-fg-accent uppercase">{hero.overline}</p>
          <h1 id="inicio-titulo" className="mt-6">
            <span className="block text-h1-mobile break-words sm:text-display-mobile md:text-display">
              <BrandName />
            </span>
            <span className="mt-4 block text-h2-mobile md:mt-6 md:text-h1">
              {hero.valueProposition}
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-body-lg-mobile text-fg-secondary md:text-body-lg">
            {hero.summary}
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={`#${homeSections.platform.id}`} variant="primary">
              Conocé la plataforma
            </ButtonLink>
            <ButtonLink href={`#${homeSections.campus.id}`} variant="secondary">
              Ver el campus
            </ButtonLink>
          </div>
        </div>
        {heroPrograms.length > 0 && (
          <ul
            aria-label="Programas con inscripción abierta"
            className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:px-0"
          >
            {heroPrograms.map((program, index) => (
              <li key={program.id} className="flex">
                <CompactProgramCard program={program} isFeatured={index === 0} />
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  )
}
