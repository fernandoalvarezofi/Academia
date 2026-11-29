import Link from 'next/link'
import type { Route } from 'next'
import { Radio } from 'lucide-react'
import { academyShortDateTime } from '@/shared/time/academy-time'
import type { UpcomingLiveClass } from '../services'
import { liveStatus } from '../status'
import { LiveStatusBadge } from './live-status-badge'

type UpcomingLiveClassesProps = {
  classes: (UpcomingLiveClass & { href: Route })[]
  emptyText: string
}

export function UpcomingLiveClasses({ classes, emptyText }: UpcomingLiveClassesProps) {
  const now = new Date()
  return (
    <section aria-labelledby="clases-en-vivo" className="flex flex-col gap-4">
      <h2 id="clases-en-vivo" className="flex items-center gap-2 text-h3">
        <Radio aria-hidden="true" className="size-5 text-fg-accent" />
        Próximas clases en vivo
      </h2>
      {classes.length === 0 ? (
        <p className="rounded-lg border border-dashed border-line-strong px-5 py-6 text-body-sm text-fg-secondary">
          {emptyText}
        </p>
      ) : (
        <ul className="divide-y divide-line rounded-lg border border-line bg-surface">
          {classes.map((item) => (
            <li key={item.lessonId}>
              <Link
                href={item.href}
                className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 hover:bg-raised"
              >
                <span className="flex flex-col">
                  <span className="text-body font-semibold text-fg">{item.lessonTitle}</span>
                  <span className="text-body-sm text-fg-secondary">
                    {item.courseTitle} · {academyShortDateTime.format(new Date(item.scheduledAt))}
                  </span>
                </span>
                <LiveStatusBadge status={liveStatus(item.scheduledAt, now)} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
