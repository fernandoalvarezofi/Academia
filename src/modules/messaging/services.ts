import 'server-only'
import { createSupabaseServerClient } from '@/shared/supabase/server'

export type ThreadSummary = {
  id: string
  courseTitle: string
  studentName: string | null
  lastMessageAt: string
  preview: string | null
  unread: boolean
}

export type ThreadMessage = {
  id: string
  body: string
  createdAt: string
  authorLabel: string
  own: boolean
}

export type ThreadDetail = {
  id: string
  courseId: string
  courseTitle: string
  studentId: string
  studentName: string | null
  messages: ThreadMessage[]
}

export async function getUnreadThreadIds(): Promise<Set<string>> {
  const supabase = await createSupabaseServerClient()
  const { data, error } = await supabase.rpc('unread_thread_ids')
  if (error) return new Set()
  return new Set(data ?? [])
}

export async function listThreads(): Promise<ThreadSummary[]> {
  const supabase = await createSupabaseServerClient()
  const [{ data, error }, unread] = await Promise.all([
    supabase
      .from('message_threads')
      .select(
        'id, last_message_at, courses ( title ), profiles!message_threads_student_id_fkey ( full_name ), messages ( body, created_at )',
      )
      .order('last_message_at', { ascending: false })
      .order('created_at', { referencedTable: 'messages', ascending: false })
      .limit(1, { referencedTable: 'messages' })
      .limit(100),
    getUnreadThreadIds(),
  ])
  if (error) throw new Error('No se pudieron cargar los mensajes.')

  return (data ?? []).map((row) => ({
    id: row.id,
    courseTitle: row.courses?.title ?? 'Curso',
    studentName: row.profiles?.full_name ?? null,
    lastMessageAt: row.last_message_at,
    preview: row.messages[0]?.body.slice(0, 140) ?? null,
    unread: unread.has(row.id),
  }))
}

export async function getThread(threadId: string, viewerId: string): Promise<ThreadDetail | null> {
  const supabase = await createSupabaseServerClient()
  const { data: thread } = await supabase
    .from('message_threads')
    .select(
      'id, course_id, student_id, courses ( title ), profiles!message_threads_student_id_fkey ( full_name )',
    )
    .eq('id', threadId)
    .maybeSingle()
  if (!thread) return null

  const { data: messages, error } = await supabase
    .from('messages')
    .select('id, body, created_at, author_id')
    .eq('thread_id', threadId)
    .order('created_at')
    .limit(500)
  if (error) throw new Error('No se pudieron cargar los mensajes.')

  const studentName = thread.profiles?.full_name ?? null
  return {
    id: thread.id,
    courseId: thread.course_id,
    courseTitle: thread.courses?.title ?? 'Curso',
    studentId: thread.student_id,
    studentName,
    messages: (messages ?? []).map((message) => ({
      id: message.id,
      body: message.body,
      createdAt: message.created_at,
      own: message.author_id === viewerId,
      authorLabel:
        message.author_id === viewerId
          ? 'Vos'
          : message.author_id === thread.student_id
            ? (studentName ?? 'Alumno')
            : 'Equipo docente',
    })),
  }
}
