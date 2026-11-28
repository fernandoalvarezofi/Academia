import type { Metadata } from 'next'
import { requireRole } from '@/shared/auth/session'
import { listThreads } from '@/modules/messaging/services'
import { ThreadList } from '@/modules/messaging/components/thread-list'

export const metadata: Metadata = { title: 'Consultas de alumnos' }

export default async function StaffMessagesPage() {
  await requireRole(['admin', 'teacher'], '/admin/mensajes')
  const threads = await listThreads()

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-h1-mobile sm:text-h1">Consultas de alumnos</h1>
        <p className="mt-1 text-body text-fg-secondary">Conversaciones de los cursos en los que participás.</p>
      </header>
      <ThreadList threads={threads} basePath="/admin/mensajes" showStudent emptyText="Cuando un alumno haga una consulta en uno de tus cursos, va a aparecer acá." />
    </div>
  )
}
