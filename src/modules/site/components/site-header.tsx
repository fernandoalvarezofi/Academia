'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Container } from '@/shared/ui/container'
import { HERO_SECTION_ID } from '../constants'
import { institution } from '../content'

const HEADER_HEIGHT_MARGIN = '-64px 0px 0px 0px'

function useIsPastHero(isHome: boolean) {
  const [isPastHero, setIsPastHero] = useState(false)

  useEffect(() => {
    const hero = isHome ? document.getElementById(HERO_SECTION_ID) : null
    if (!hero) return

    const observer = new IntersectionObserver(
      (entries) => {
        const latest = entries.at(-1)
        if (latest) setIsPastHero(!latest.isIntersecting)
      },
      { rootMargin: HEADER_HEIGHT_MARGIN },
    )
    observer.observe(hero)
    return () => observer.disconnect()
  }, [isHome])

  return isPastHero
}

export function SiteHeader() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const isPastHero = useIsPastHero(isHome)
  const isOverHero = isHome && !isPastHero
  const isContact = pathname === '/contacto'

  return (
    <header
      data-surface={isOverHero ? 'inverse' : undefined}
      className={`sticky top-0 z-10 border-b transition-colors duration-180 ease-standard ${
        isOverHero ? 'border-transparent bg-inverse text-fg-inverse' : 'border-line bg-canvas text-fg'
      }`}
    >
      <Container className="flex h-14 items-center justify-between gap-6 md:h-16">
        <Link
          href="/"
          aria-current={isHome ? 'page' : undefined}
          className="font-display text-h4"
        >
          {institution.shortName}
        </Link>
        <nav aria-label="Principal">
          <ul className="flex items-center gap-6">
            <li>
              <Link
                href="/contacto"
                aria-current={isContact ? 'page' : undefined}
                className={`inline-flex min-h-10 items-center border-b-2 text-label hover:underline ${
                  isContact ? 'border-brand-600' : 'border-transparent'
                }`}
              >
                Contacto
              </Link>
            </li>
          </ul>
        </nav>
      </Container>
    </header>
  )
}
