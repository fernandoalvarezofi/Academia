import type { ReactNode } from 'react'
import { DEMO_CAPTION, DemoBadge } from './demo-label'

type PhoneFrameProps = {
  label: string
  children: ReactNode
}

export function PhoneFrame({ label, children }: PhoneFrameProps) {
  return (
    <figure className="mx-auto w-full max-w-72">
      <div className="flex justify-center pb-4">
        <DemoBadge />
      </div>
      <div
        role="img"
        aria-label={label}
        className="aspect-9/19 rounded-xl bg-raised p-2 shadow-raised ring-1 ring-line-strong"
      >
        <div
          aria-hidden="true"
          data-theme="light"
          className="flex size-full flex-col overflow-hidden rounded-lg bg-subtle text-fg"
        >
          <span className="mx-auto mt-2 h-2 w-7 shrink-0 rounded-full bg-inverse" />
          {children}
        </div>
      </div>
      <figcaption className="mt-4 text-center text-caption text-fg-muted">
        {DEMO_CAPTION}
      </figcaption>
    </figure>
  )
}
