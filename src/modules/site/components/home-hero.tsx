import { ButtonLink } from '@/shared/ui/button-link'
import { Container } from '@/shared/ui/container'
import { GridPattern } from '@/shared/ui/grid-pattern'
import { ACTION_AXES_SECTION_ID, HERO_SECTION_ID } from '../constants'
import { heroTitle, institution } from '../content'
import { OpenProgramsPreview, type ProgramPreview } from './open-programs-preview'

type HomeHeroProps = {
  openPrograms: ProgramPreview[]
}

export function HomeHero({ openPrograms }: HomeHeroProps) {
  const hasPrograms = openPrograms.length > 0

  return (
    <section
      id={HERO_SECTION_ID}
      aria-labelledby="inicio-titulo"
      data-surface="inverse"
      className="relative bg-inverse text-fg-inverse"
    >
      <GridPattern className="text-line-inverse" />
      <Container className="relative grid gap-12 py-16 md:py-20 lg:grid-cols-12 lg:gap-6 lg:py-24">
        <div className={hasPrograms ? 'lg:col-span-6' : 'lg:col-span-8 lg:col-start-3'}>
          <p className="font-mono text-overline text-fg-accent uppercase">
            {institution.legalName}
          </p>
          <h1 id="inicio-titulo" className="mt-4 text-display-mobile md:text-display">
            {heroTitle.lead}
            <span className="text-fg-accent">{heroTitle.highlight}</span>
            {heroTitle.trail}
          </h1>
          <p className="mt-6 max-w-editorial text-body-lg-mobile text-fg-inverse-secondary md:text-body-lg">
            {institution.mission}
          </p>
          <div className="mt-10 flex flex-col gap-3 md:flex-row">
            <ButtonLink href="/contacto" variant="primaryInverse" className="w-full md:w-auto">
              Contactanos
            </ButtonLink>
            <ButtonLink
              href={`#${ACTION_AXES_SECTION_ID}`}
              variant="secondaryInverse"
              className="w-full md:w-auto"
            >
              Ver ejes de acción
            </ButtonLink>
          </div>
        </div>
        {hasPrograms && (
          <div className="lg:col-span-5 lg:col-start-8">
            <OpenProgramsPreview programs={openPrograms} />
          </div>
        )}
      </Container>
    </section>
  )
}
