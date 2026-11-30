import type { ReactNode } from 'react'
import { CircuitBackground } from '@/modules/site/components/circuit-background'
import { SiteFooter } from '@/modules/site/components/site-footer'
import { SiteHeader } from '@/modules/site/components/site-header'
import { footerColumns, menuGroups } from '@/modules/site/navigation'
import { SpotlightTracker } from '@/shared/ui/spotlight-tracker'

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only rounded-md bg-canvas px-4 py-3 text-label text-fg focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50"
      >
        Saltar al contenido
      </a>
      <div className="contents print:hidden">
        <SiteHeader groups={menuGroups} />
      </div>
      <CircuitBackground />
      <SpotlightTracker />
      <main
        id="contenido"
        className="[--color-canvas:transparent] [--color-subtle:rgb(246_249_248/0.72)]"
      >
        {children}
      </main>
      <div className="contents print:hidden">
        <SiteFooter columns={footerColumns} />
      </div>
    </>
  )
}
