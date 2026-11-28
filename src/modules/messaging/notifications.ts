import 'server-only'
import { getServerEnv } from '@/shared/config/server-env'
import { createSupabaseAdminClient } from '@/shared/supabase/admin'
import { isEmailConfigured, notifyByEmail } from '@/shared/email/send'

export async function notifyNewMessage(threadId: string, authorId: string): Promise<void> {
  if (!isEmailConfigured() || !getServerEnv().SUPABASE_SECRET_KEY) return

  const admin = createSupabaseAdminClient()
  const { data: thread, error } = await admin
    .from('message_threads')
    .select('student_id, course_id, courses ( title )')
    .eq('id', threadId)
    .maybeSingle()
  if (error || !thread) return

  const authorIsStudent = authorId === thread.student_id
  const recipientIds = authorIsStudent
    ? ((await admin.from('course_teachers').select('teacher_id').eq('course_id', thread.course_id)).data ?? []).map((row) => row.teacher_id)
    : [thread.student_id]
  if (recipientIds.length === 0) return

  const { data: recipients } = await admin.from('profiles').select('email').in('id', recipientIds).eq('is_active', true)
  const courseTitle = thread.courses?.title ?? 'tu curso'
  await notifyByEmail({
    to: (recipients ?? []).map((row) => row.email),
    subject: `Nuevo mensaje en ${courseTitle}`,
    heading: authorIsStudent ? 'Tenés una consulta nueva de un alumno' : 'El equipo docente respondió tu consulta',
    paragraphs: [`Hay un mensaje nuevo en la conversación del curso “${courseTitle}”. Por privacidad, el contenido solo se puede leer dentro de la plataforma.`],
    action: { label: 'Leer el mensaje', path: authorIsStudent ? `/admin/mensajes/${threadId}` : `/campus/mensajes/${threadId}` },
  })
}
