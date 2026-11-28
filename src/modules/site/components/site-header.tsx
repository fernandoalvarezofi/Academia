import Link from 'next/link'
import { Container } from '@/shared/ui/container'
import { homeNavigation } from '../content'
import { BrandName } from './brand-name'
import { SiteMobileMenu } from './site-mobile-menu'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-line-subtle glass-header">
      <Container className="flex h-14 items-center justify-between gap-6 md:h-16">
        <Link
          href="/"
          className="max-w-32 text-caption leading-tight font-bold tracking-tight text-fg sm:max-w-none sm:text-h4"
        >
          <BrandName />
        </Link>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {homeNavigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="relative inline-flex min-h-10 items-center text-label text-fg after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-fg after:transition-transform after:duration-300 after:ease-out-quint hover:after:scale-x-100 focus-visible:after:scale-x-100"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <SiteMobileMenu items={homeNavigation} />
      </Container>
    </header>
  )
}
