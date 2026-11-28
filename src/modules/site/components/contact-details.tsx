import { Breadcrumbs } from '@/shared/ui/breadcrumbs'
import { Container } from '@/shared/ui/container'
import { TextLink } from '@/shared/ui/text-link'
import { institution } from '../content'

export function ContactDetails() {
  return (
    <Container className="py-12 md:py-16">
      <Breadcrumbs ancestors={[{ label: 'Inicio', href: '/' }]} currentLabel="Contacto" />
      <div className="mt-8 max-w-editorial">
        <h1 className="text-h1-mobile md:text-h1">Contacto</h1>
        <p className="mt-4 text-body-lg-mobile text-fg-secondary md:text-body-lg">
          Para consultas sobre la formación y las actividades de {institution.shortName}, escribinos
          o llamanos.
        </p>
        <dl className="mt-10 divide-y divide-line border-y border-line">
          <div className="grid gap-2 py-6 md:grid-cols-3 md:gap-6">
            <dt className="text-label text-fg-secondary">Correo electrónico</dt>
            <dd className="md:col-span-2">
              <TextLink href={`mailto:${institution.email}`} className="break-all">
                {institution.email}
              </TextLink>
            </dd>
          </div>
          <div className="grid gap-2 py-6 md:grid-cols-3 md:gap-6">
            <dt className="text-label text-fg-secondary">Teléfonos</dt>
            <dd className="md:col-span-2">
              <ul className="space-y-2">
                {institution.phones.map((phone) => (
                  <li key={phone.uri}>
                    <TextLink href={phone.uri}>{phone.label}</TextLink>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </div>
    </Container>
  )
}
