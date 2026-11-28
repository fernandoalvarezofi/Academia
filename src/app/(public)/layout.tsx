import type { ReactNode } from 'react'
import { SiteFooter } from '@/modules/site/components/site-footer'
import { SiteHeader } from '@/modules/site/components/site-header'
import { getHomeContent } from '@/modules/site/home-content'
import { getFooterColumns, getHeaderNavigation } from '@/modules/site/navigation'

export default function PublicLayout({ children }: { children: ReactNode }) {
  const homeContent = getHomeContent()

  return (
    <>
      <a
        href="#contenido"
        className="sr-only rounded-md bg-canvas px-4 py-3 text-label text-fg focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50"
      >
        Saltar al contenido
      </a>
      <SiteHeader navigation={getHeaderNavigation(homeContent)} />
      <main id="contenido">{children}</main>
      <SiteFooter columns={getFooterColumns(homeContent)} />
    </>
  )
}
