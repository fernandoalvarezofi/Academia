import Link from 'next/link'
import { Container } from '@/shared/ui/container'
import { enrollmentLink, signInLink, type MenuGroup } from '../navigation'
import { BrandName } from './brand-name'
import { MegaMenu } from './mega-menu'
import { ScrollAwareHeader } from './scroll-aware-header'
import { SiteMobileMenu } from './site-mobile-menu'

const onBrand = 'text-white group-data-[scrolled=true]:text-fg'

export function SiteHeader({ groups }: { groups: MenuGroup[] }) {
  return (
    <ScrollAwareHeader className="sticky top-0 z-10 border-b border-white/10 bg-glass-brand backdrop-blur-[16px] backdrop-saturate-150 transition-[background-color,border-color,box-shadow] duration-300 ease-standard data-[scrolled=true]:border-line data-[scrolled=true]:bg-glass-header data-[scrolled=true]:shadow-[0_8px_24px_-18px_rgb(21_30_29/0.35)]">
      <Container className="flex h-14 items-center justify-between gap-6 md:h-16">
        <Link
          href="/"
          className={`max-w-44 text-caption leading-tight font-semibold tracking-tight sm:max-w-none sm:text-body-sm ${onBrand} [&_b]:text-brand-100 group-data-[scrolled=true]:[&_b]:text-fg-accent`}
        >
          <BrandName />
        </Link>
        <MegaMenu groups={groups} />
        <div className="flex items-center gap-3">
          <Link
            href={enrollmentLink.href}
            className="hidden min-h-10 items-center rounded-full px-4 text-label text-white ring-1 ring-white/40 transition-colors duration-150 ring-inset group-data-[scrolled=true]:text-fg group-data-[scrolled=true]:ring-line-strong hover:bg-white/10 group-data-[scrolled=true]:hover:bg-sunken md:inline-flex"
          >
            {enrollmentLink.label}
          </Link>
          <Link
            href={signInLink.href}
            className="hidden min-h-10 items-center rounded-full bg-white px-4 text-label text-brand-900 transition-colors duration-150 group-data-[scrolled=true]:bg-action group-data-[scrolled=true]:text-fg-on-action hover:bg-brand-50 group-data-[scrolled=true]:hover:bg-action-hover sm:inline-flex"
          >
            {signInLink.label}
          </Link>
          <SiteMobileMenu groups={groups} extraLinks={[enrollmentLink, signInLink]} />
        </div>
      </Container>
    </ScrollAwareHeader>
  )
}
