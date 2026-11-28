import Link from 'next/link'
import { Container } from '@/shared/ui/container'
import { institution } from '../content'

export function SiteFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer data-surface="inverse" className="bg-inverse text-fg-inverse">
      <Container className="grid gap-10 py-16 md:grid-cols-8 md:gap-6 lg:grid-cols-12">
        <div className="md:col-span-8 lg:col-span-4">
          <p className="font-display text-h4">{institution.shortName}</p>
          <p className="mt-3 max-w-editorial text-body-sm text-fg-inverse-secondary">
            {institution.mission}
          </p>
        </div>
        <nav aria-labelledby="pie-ayuda" className="md:col-span-3 lg:col-span-3 lg:col-start-10">
          <h2
            id="pie-ayuda"
            className="font-mono text-overline text-fg-inverse-secondary uppercase"
          >
            Ayuda
          </h2>
          <ul className="mt-4 space-y-3">
            <li>
              <Link href="/contacto" className="text-body-sm hover:underline">
                Contacto
              </Link>
            </li>
          </ul>
        </nav>
      </Container>
      <div className="border-t border-line-inverse">
        <Container className="py-6">
          <p className="text-caption text-fg-inverse-secondary">
            © {currentYear} {institution.legalName}
          </p>
        </Container>
      </div>
    </footer>
  )
}
