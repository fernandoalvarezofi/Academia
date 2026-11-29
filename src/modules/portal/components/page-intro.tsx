import type { ReactNode } from 'react'
import { Container } from '@/shared/ui/container'
import { PageHero } from './page-hero'

type PageIntroProps = { eyebrow: string; title: string; description?: string; children?: ReactNode }

export function PageIntro({ eyebrow, title, description, children }: PageIntroProps) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} />
      {description || children ? (
        <Container className="pt-8 sm:pt-10">
          {description ? (
            <p className="max-w-2xl text-body-lg text-fg-secondary">{description}</p>
          ) : null}
          {children ? <div className="mt-6">{children}</div> : null}
        </Container>
      ) : null}
    </>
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
