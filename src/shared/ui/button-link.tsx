import Link from 'next/link'
import type { Route } from 'next'
import type { ReactNode } from 'react'

const variantClasses = {
  primaryInverse: 'bg-action-inverse text-petrol-900 hover:bg-action-inverse-hover',
  secondaryInverse: 'border border-line-inverse-strong text-fg-inverse hover:bg-petrol-700',
} as const

type ButtonLinkProps = {
  href: Route | `#${string}`
  variant: keyof typeof variantClasses
  children: ReactNode
  className?: string
}

export function ButtonLink({ href, variant, children, className = '' }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-5 py-3 text-label transition-colors duration-120 ease-standard ${variantClasses[variant]} ${className}`}
    >
      {children}
    </Link>
  )
}
