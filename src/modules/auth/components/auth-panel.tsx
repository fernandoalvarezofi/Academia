import type { ReactNode } from 'react'

type AuthPanelProps = {
  title: string
  description?: string
  children?: ReactNode
  footer?: ReactNode
}

export function AuthPanel({ title, description, children, footer }: AuthPanelProps) {
  return (
    <section className="glass w-full max-w-md rounded-xl border border-line p-6 sm:p-8">
      <h1 className="text-h2-mobile text-fg sm:text-h2">{title}</h1>
      {description ? <p className="mt-3 text-body text-fg-secondary">{description}</p> : null}
      {children ? <div className="mt-6">{children}</div> : null}
      {footer ? <div className="mt-6 border-t border-line-subtle pt-5 text-body-sm text-fg-muted">{footer}</div> : null}
    </section>
  )
}
