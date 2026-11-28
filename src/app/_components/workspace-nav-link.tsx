'use client'

import Link from 'next/link'
import type { Route } from 'next'
import { usePathname } from 'next/navigation'

export function WorkspaceNavLink({ href, label, exact }: { href: Route; label: string; exact: boolean }) {
  const pathname = usePathname()
  const active = exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`)

  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className="inline-flex min-h-11 items-center border-b-2 border-transparent px-3 text-label whitespace-nowrap text-fg-secondary hover:text-fg aria-[current=page]:border-action aria-[current=page]:text-fg"
    >
      {label}
    </Link>
  )
}
