'use client'

import Link from 'next/link'
import type { Route } from 'next'
import { usePathname } from 'next/navigation'

type WorkspaceNavLinkProps = { href: Route; label: string; badge?: number; exact: boolean }

export function WorkspaceNavLink({ href, label, badge, exact }: WorkspaceNavLinkProps) {
  const pathname = usePathname()
  const active = exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`)

  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className="inline-flex min-h-11 items-center border-b-2 border-transparent px-3 text-label whitespace-nowrap text-fg-secondary hover:text-fg aria-[current=page]:border-action aria-[current=page]:text-fg"
    >
      {label}
      {badge ? (
        <span className="ml-2 rounded-full bg-action px-1.5 text-caption text-fg-on-action">
          {badge}
          <span className="sr-only"> sin leer</span>
        </span>
      ) : null}
    </Link>
  )
}
