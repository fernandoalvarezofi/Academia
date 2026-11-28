import type { ReactNode } from 'react'
import { DEMO_CAPTION, DemoBadge } from './demo-label'

type ViewFrameProps = {
  label: string
  viewName: string
  path: string
  children: ReactNode
}

export function ViewFrame({ label, viewName, path, children }: ViewFrameProps) {
  return (
    <figure
      data-theme="light"
      className="overflow-hidden rounded-lg bg-surface text-fg shadow-raised"
    >
      <div className="flex h-10 items-center gap-4 border-b border-line px-4">
        <span className="font-mono text-overline text-fg uppercase">{viewName}</span>
        <span className="hidden truncate font-mono text-caption text-fg-muted sm:block">
          {path}
        </span>
        <DemoBadge className="ml-auto" />
      </div>
      <div role="img" aria-label={label}>
        <div aria-hidden="true">{children}</div>
      </div>
      <figcaption className="flex min-h-8 items-center border-t border-line px-4 py-2 font-mono text-caption text-fg-muted">
        {DEMO_CAPTION}
      </figcaption>
    </figure>
  )
}
