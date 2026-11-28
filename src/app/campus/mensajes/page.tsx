import type { Metadata } from 'next'
import { requireRole } from '@/shared/auth/session'
import { listThreads } from '@/modules/messaging/services'
import { ThreadList } from '@/modules/messaging/components/thread-list'

export const metadata: Metadata = { title: 'Mensajes' }

export default async function StudentMessagesPage() {
  await requireRole(['student'], '/campus/mensajes')
  const threads = await listThreads()

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-h1-mobile sm:text-h1">Mensajes</h1>
        <p className="mt-1 text-body text-fg-secondary">Tus consultas al equipo docente de cada curso.</p>
      </header>
      <ThreadList
        threads={threads}
        basePath="/campus/mensajes"
        showStudent={false}
        emptyText="Para hacer una consulta, entrá a un curso y elegí “Consultar al equipo docente”."
      />
    </div>
  )
}
