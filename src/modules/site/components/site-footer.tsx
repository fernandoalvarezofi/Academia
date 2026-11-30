import Link from 'next/link'
import { Container } from '@/shared/ui/container'
import { institution } from '../content'
import type { NavigationColumn } from '../navigation'
import { BrandName } from './brand-name'

export function SiteFooter({ columns }: { columns: NavigationColumn[] }) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-brand-900 text-white">
      <Container className="grid gap-12 py-16 md:grid-cols-12 md:gap-6 md:py-20">
        <div className="md:col-span-12 lg:col-span-4">
          <p className="text-h4 font-bold tracking-tight text-white [&_b]:text-brand-100">
            <BrandName />
          </p>
          <p className="mt-3 max-w-sm text-body-sm text-white/70">{institution.description}</p>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:col-span-12 lg:col-span-7 lg:col-start-6">
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="font-mono text-overline text-brand-100 uppercase">{column.title}</h2>
              <ul className="mt-4 space-y-3">
                {column.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-body-sm text-white/75 underline-offset-4 transition-colors duration-120 ease-standard hover:text-white hover:underline"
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
      <div className="border-t border-white/10">
        <Container className="flex flex-wrap items-center justify-between gap-4 py-6">
          <p className="text-caption text-white/60">
            © {currentYear} {institution.name}
          </p>
          <ul className="flex gap-6 text-caption">
            <li>
              <Link href="/privacidad" className="text-white/70 hover:text-white hover:underline">
                Política de privacidad
              </Link>
            </li>
            <li>
              <Link href="/terminos" className="text-white/70 hover:text-white hover:underline">
                Términos de uso
              </Link>
            </li>
          </ul>
        </Container>
      </div>
    </footer>
  )
}
