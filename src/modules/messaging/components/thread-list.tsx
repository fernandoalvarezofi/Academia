import Link from 'next/link'
import type { Route } from 'next'
import { EmptyState } from '@/shared/ui/empty-state'
import type { ThreadSummary } from '../services'

const dateFormat = new Intl.DateTimeFormat('es-AR', { dateStyle: 'medium', timeStyle: 'short' })

type ThreadListProps = { threads: ThreadSummary[]; basePath: '/campus/mensajes' | '/admin/mensajes'; showStudent: boolean; emptyText: string }

export function ThreadList({ threads, basePath, showStudent, emptyText }: ThreadListProps) {
  if (threads.length === 0) return <EmptyState title="No hay conversaciones" description={emptyText} />

  return (
    <ul className="divide-y divide-line rounded-lg border border-line bg-surface">
      {threads.map((thread) => (
        <li key={thread.id}>
          <Link href={`${basePath}/${thread.id}` as Route} className="flex items-start justify-between gap-4 px-5 py-4 hover:bg-raised">
            <span className="flex min-w-0 flex-col gap-0.5">
              <span className={`text-body ${thread.unread ? 'font-semibold text-fg' : 'text-fg'}`}>
                {showStudent ? `${thread.studentName ?? 'Alumno'} · ${thread.courseTitle}` : thread.courseTitle}
              </span>
              <span className="truncate text-body-sm text-fg-secondary">{thread.preview ?? 'Sin mensajes todavía'}</span>
            </span>
            <span className="flex shrink-0 flex-col items-end gap-1">
              <span className="text-caption text-fg-muted">{dateFormat.format(new Date(thread.lastMessageAt))}</span>
              {thread.unread ? <span className="rounded-full bg-action px-2 py-0.5 text-caption text-fg-on-action">Nuevo</span> : null}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
