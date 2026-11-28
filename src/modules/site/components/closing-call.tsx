import { ButtonLink } from '@/shared/ui/button-link'
import { Container } from '@/shared/ui/container'
import { institution } from '../content'

export function ClosingCall() {
  return (
    <section
      aria-labelledby="cierre-titulo"
      data-surface="brand"
      className="bg-brand-surface py-16 text-fg-inverse md:py-24"
    >
      <Container>
        <div className="mx-auto max-w-160 text-center">
          <p className="font-mono text-overline text-fg-accent uppercase">Contacto</p>
          <h2 id="cierre-titulo" className="mt-4 text-h2-mobile md:text-h2">
            Conocé la propuesta de formación de {institution.shortName}
          </h2>
          <p className="mt-4 text-body-lg-mobile text-fg-on-brand-secondary md:text-body-lg">
            Escribinos o llamanos para consultar sobre la formación y las actividades del
            laboratorio.
          </p>
          <ButtonLink href="/contacto" variant="primaryInverse" className="mt-8 w-full md:w-auto">
            Ver datos de contacto
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
