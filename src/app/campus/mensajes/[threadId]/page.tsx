import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { z } from 'zod'
import { requireRole } from '@/shared/auth/session'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import { getThread } from '@/modules/messaging/services'
import { ThreadView } from '@/modules/messaging/components/thread-view'

export const metadata: Metadata = { title: 'Conversación' }

type Props = { params: Promise<{ threadId: string }> }

export default async function StudentThreadPage({ params }: Props) {
  const { threadId } = await params
  const session = await requireRole(['student'], `/campus/mensajes/${threadId}`)
  if (!z.uuid().safeParse(threadId).success) notFound()
  const thread = await getThread(threadId, session.profile.id)
  if (!thread || thread.studentId !== session.profile.id) notFound()

  const supabase = await createSupabaseServerClient()
  await supabase.rpc('mark_thread_read', { p_thread_id: threadId })
  const { data: canReply } = await supabase.rpc('can_post_in_thread', { p_thread_id: threadId })

  return (
    <div className="mx-auto flex w-full max-w-lesson flex-col gap-6">
      <header>
        <Link href="/campus/mensajes" className="text-body-sm text-link hover:text-link-hover">← Mensajes</Link>
        <h1 className="mt-2 text-h2">{thread.courseTitle}</h1>
        <p className="mt-1 text-body-sm text-fg-secondary">Consulta al equipo docente</p>
      </header>
      <ThreadView thread={thread} canReply={canReply === true} placeholder="Escribí tu consulta" />
      {canReply === false ? <p className="text-body-sm text-fg-muted">Ya no estás inscripto en este curso, así que la conversación es de solo lectura.</p> : null}
    </div>
  )
}
