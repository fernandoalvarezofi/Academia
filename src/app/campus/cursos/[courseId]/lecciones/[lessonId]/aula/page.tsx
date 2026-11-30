import type { Metadata, Route } from 'next'
import { notFound } from 'next/navigation'
import { z } from 'zod'
import { requireRole } from '@/shared/auth/session'
import { LiveRoomFrame } from '@/modules/live-classes/components/live-room-frame'
import { getLiveRoom } from '@/modules/live-classes/room'
import { recordLiveAttendanceAction } from '@/modules/grading/actions'

export const metadata: Metadata = { title: 'Aula virtual' }

type Props = { params: Promise<{ courseId: string; lessonId: string }> }

export default async function StudentLiveRoomPage({ params }: Props) {
  const { courseId, lessonId } = await params
  const lessonPath = `/campus/cursos/${courseId}/lecciones/${lessonId}`
  const session = await requireRole(['student'], `${lessonPath}/aula`)
  if (!z.uuid().safeParse(courseId).success || !z.uuid().safeParse(lessonId).success) notFound()

  const room = await getLiveRoom(courseId, lessonId, session)
  if (!room) notFound()

  return (
    <LiveRoomFrame
      room={room}
      backHref={lessonPath as Route}
      backLabel="Volver a la lección"
      onJoin={recordLiveAttendanceAction.bind(null, lessonId)}
    />
  )
}
