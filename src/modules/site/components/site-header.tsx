import Link from 'next/link'
import { Container } from '@/shared/ui/container'
import { enrollmentLink, signInLink, type NavigationItem } from '../navigation'
import { BrandName } from './brand-name'
import { ScrollAwareHeader } from './scroll-aware-header'
import { SiteMobileMenu } from './site-mobile-menu'

const onBrand = 'text-white group-data-[scrolled=true]:text-fg'

export function SiteHeader({ navigation }: { navigation: NavigationItem[] }) {
  return (
    <ScrollAwareHeader className="sticky top-0 z-10 border-b border-white/10 bg-glass-brand backdrop-blur-[16px] backdrop-saturate-150 transition-[background-color,border-color,box-shadow] duration-300 ease-standard data-[scrolled=true]:border-line data-[scrolled=true]:bg-glass-header data-[scrolled=true]:shadow-[0_8px_24px_-18px_rgb(21_30_29/0.35)]">
      <Container className="flex h-14 items-center justify-between gap-6 md:h-16">
        <Link
          href="/"
          className={`max-w-32 text-caption leading-tight font-bold tracking-tight sm:max-w-none sm:text-h4 ${onBrand} [&_span]:text-brand-100 group-data-[scrolled=true]:[&_span]:text-fg-accent`}
        >
          <BrandName />
        </Link>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`relative inline-flex min-h-10 items-center text-label ${onBrand} after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-out-quint hover:after:scale-x-100 focus-visible:after:scale-x-100`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href={enrollmentLink.href}
            className="hidden min-h-10 items-center rounded-full px-4 text-label text-white ring-1 ring-white/40 ring-inset transition-colors duration-150 hover:bg-white/10 md:inline-flex group-data-[scrolled=true]:text-fg group-data-[scrolled=true]:ring-line-strong group-data-[scrolled=true]:hover:bg-sunken"
          >
            {enrollmentLink.label}
          </Link>
          <Link
            href={signInLink.href}
            className="hidden min-h-10 items-center rounded-full bg-white px-4 text-label text-brand-900 transition-colors duration-150 hover:bg-brand-50 sm:inline-flex group-data-[scrolled=true]:bg-action group-data-[scrolled=true]:text-fg-on-action group-data-[scrolled=true]:hover:bg-action-hover"
          >
            {signInLink.label}
          </Link>
          <SiteMobileMenu items={[...navigation, enrollmentLink, signInLink]} />
        </div>
      </Container>
    </ScrollAwareHeader>
  )
}
