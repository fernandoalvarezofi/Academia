import Link from 'next/link'
import type { Route } from 'next'
import type { ReactNode } from 'react'

const variantClasses = {
  primary: 'bg-action text-fg-on-action hover:bg-action-hover',
  secondary: 'text-fg ring-1 ring-line-strong ring-inset hover:bg-raised hover:ring-fg-secondary',
} as const

const sizeClasses = {
  md: 'min-h-10 px-4',
  lg: 'min-h-12 px-5',
} as const

type ButtonLinkProps = {
  href: Route | `#${string}`
  variant: keyof typeof variantClasses
  size?: keyof typeof sizeClasses
  children: ReactNode
  className?: string
}

export function ButtonLink({
  href,
  variant,
  size = 'lg',
  children,
  className = '',
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full text-label transition-colors duration-120 ease-standard active:translate-y-px ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      {children}
    </Link>
  )
}
