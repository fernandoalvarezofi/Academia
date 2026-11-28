import type { ReactNode } from 'react'
import { Container } from '@/shared/ui/container'

type PageIntroProps = { eyebrow: string; title: string; description?: string; children?: ReactNode }

export function PageIntro({ eyebrow, title, description, children }: PageIntroProps) {
  return (
    <section className="border-b border-line-subtle">
      <Container className="py-14 sm:py-20">
        <p className="font-mono text-overline uppercase text-fg-accent">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-display-mobile text-fg sm:text-display">{title}</h1>
        {description ? <p className="mt-4 max-w-2xl text-body-lg text-fg-secondary">{description}</p> : null}
        {children ? <div className="mt-8">{children}</div> : null}
      </Container>
    </section>
  )
}

export function PortalEmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-xl border border-dashed border-line-strong px-6 py-12 text-center">
      <p className="text-h4 text-fg">{title}</p>
      <p className="mx-auto mt-2 max-w-prose text-body text-fg-secondary">{description}</p>
    </div>
  )
}
