import Link from 'next/link'
import { Container } from '@/shared/ui/container'
import { homeNavigation, institution } from '../content'
import { BrandName } from './brand-name'

export function SiteFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-line bg-canvas">
      <Container className="grid gap-10 py-16 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-7 lg:col-span-6">
          <p className="text-h4 font-bold tracking-tight text-fg">
            <BrandName />
          </p>
          <p className="mt-3 max-w-md text-body-sm text-fg-secondary">{institution.description}</p>
        </div>
        <nav
          aria-labelledby="pie-plataforma"
          className="md:col-span-4 md:col-start-9 lg:col-span-3 lg:col-start-10"
        >
          <h2 id="pie-plataforma" className="font-mono text-overline text-fg-muted uppercase">
            Plataforma
          </h2>
          <ul className="mt-4 space-y-3">
            {homeNavigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-body-sm text-fg-secondary transition-colors duration-120 ease-standard hover:text-fg"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
      <div className="border-t border-line">
        <Container className="py-6">
          <p className="text-caption text-fg-muted">
            © {currentYear} {institution.name}
          </p>
        </Container>
      </div>
    </footer>
  )
}
