import type { Metadata, Route } from 'next'
import { notFound } from 'next/navigation'
import { z } from 'zod'
import { requireRole } from '@/shared/auth/session'
import { LiveRoomFrame } from '@/modules/live-classes/components/live-room-frame'
import { getLiveRoom } from '@/modules/live-classes/room'

export const metadata: Metadata = { title: 'Aula virtual' }

type Props = { params: Promise<{ id: string; lessonId: string }> }

export default async function StaffLiveRoomPage({ params }: Props) {
  const { id, lessonId } = await params
  const session = await requireRole(['admin', 'teacher'], `/admin/cursos/${id}/aula/${lessonId}`)
  if (!z.uuid().safeParse(id).success || !z.uuid().safeParse(lessonId).success) notFound()

  const room = await getLiveRoom(id, lessonId, session)
  if (!room) notFound()

  return (
    <LiveRoomFrame
      room={room}
      backHref={`/admin/cursos/${id}` as Route}
      backLabel="Volver al curso"
    />
  )
}
