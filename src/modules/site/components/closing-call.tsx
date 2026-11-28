import { ButtonLink } from '@/shared/ui/button-link'
import { Container } from '@/shared/ui/container'
import { homeSections } from '../content'

export function ClosingCall() {
  return (
    <section aria-labelledby="cierre-titulo" className="border-t border-line py-20 md:py-32">
      <Container className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <h2
          id="cierre-titulo"
          className="max-w-3xl text-h1-mobile break-words sm:text-display-mobile md:text-display"
        >
          Tu formación en ciberseguridad <span className="block text-fg-accent">empieza acá.</span>
        </h2>
        <ButtonLink href={`#${homeSections.platform.id}`} variant="primary" className="shrink-0">
          Conocé la plataforma
        </ButtonLink>
      </Container>
    </section>
  )
}
