import Link from 'next/link'
import { Container } from '@/shared/ui/container'
import { institution } from '../content'
import type { NavigationColumn } from '../navigation'
import { BrandName } from './brand-name'

export function SiteFooter({ columns }: { columns: NavigationColumn[] }) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-line bg-canvas">
      <Container className="grid gap-12 py-16 md:grid-cols-12 md:gap-6 md:py-20">
        <div className="md:col-span-12 lg:col-span-4">
          <p className="text-h4 font-bold tracking-tight text-fg">
            <BrandName />
          </p>
          <p className="mt-3 max-w-sm text-body-sm text-fg-secondary">{institution.description}</p>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:col-span-12 lg:col-span-7 lg:col-start-6">
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="font-mono text-overline text-fg-muted uppercase">{column.title}</h2>
              <ul className="mt-4 space-y-3">
                {column.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-body-sm text-fg-secondary underline-offset-4 transition-colors duration-120 ease-standard hover:text-fg hover:underline"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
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
