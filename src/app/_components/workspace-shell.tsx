import Link from 'next/link'
import type { Route } from 'next'
import type { ReactNode } from 'react'
import { BrandName } from '@/modules/site/components/brand-name'
import { SignOutButton } from '@/modules/auth/components/sign-out-button'

export type WorkspaceNavItem = { href: Route; label: string }

type WorkspaceShellProps = {
  areaLabel: string
  userName: string
  roleLabel: string
  navigation: WorkspaceNavItem[]
  children: ReactNode
}

export function WorkspaceShell({ areaLabel, userName, roleLabel, navigation, children }: WorkspaceShellProps) {
  return (
    <div data-theme="light" className="min-h-dvh bg-canvas text-fg">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex min-h-16 w-full max-w-admin flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-4">
            <Link href="/" aria-label="Ir al sitio público">
              <BrandName />
            </Link>
            <span className="hidden font-mono text-overline uppercase text-fg-muted sm:inline">{areaLabel}</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-label text-fg">{userName}</p>
              <p className="text-caption text-fg-muted">{roleLabel}</p>
            </div>
            <SignOutButton />
          </div>
        </div>
        <nav aria-label={`Navegación de ${areaLabel}`} className="mx-auto w-full max-w-admin px-4 sm:px-6">
          <ul className="flex gap-1 overflow-x-auto">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center border-b-2 border-transparent px-3 text-label text-fg-secondary hover:text-fg aria-[current=page]:border-action aria-[current=page]:text-fg"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main id="contenido" className="mx-auto w-full max-w-admin px-4 py-8 sm:px-6 sm:py-10">
        {children}
      </main>
    </div>
  )
}
