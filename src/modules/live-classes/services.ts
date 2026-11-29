import 'server-only'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import { LIVE_WINDOW_MINUTES } from './status'

export type UpcomingLiveClass = {
  lessonId: string
  courseId: string
  courseTitle: string
  lessonTitle: string
  scheduledAt: string
}

const LOAD_ERROR = 'No se pudieron cargar las próximas clases en vivo.'

export async function listUpcomingLiveClasses(limit = 5): Promise<UpcomingLiveClass[]> {
  const supabase = await createSupabaseServerClient()
  const since = new Date(Date.now() - LIVE_WINDOW_MINUTES * 60 * 1000).toISOString()
  const { data: lessons, error } = await supabase
    .from('lessons')
    .select('id, course_id, title, scheduled_at')
    .eq('type', 'live_session')
    .eq('status', 'published')
    .gte('scheduled_at', since)
    .order('scheduled_at')
    .limit(limit)
  if (error) throw new Error(LOAD_ERROR)
  if (!lessons || lessons.length === 0) return []

  const courseIds = [...new Set(lessons.map((lesson) => lesson.course_id))]
  const { data: courses, error: coursesError } = await supabase
    .from('courses')
    .select('id, title')
    .in('id', courseIds)
  if (coursesError) throw new Error(LOAD_ERROR)
  const titles = new Map((courses ?? []).map((course) => [course.id, course.title]))

  return lessons.flatMap((lesson) =>
    lesson.scheduled_at
      ? [
          {
            lessonId: lesson.id,
            courseId: lesson.course_id,
            courseTitle: titles.get(lesson.course_id) ?? '',
            lessonTitle: lesson.title,
            scheduledAt: lesson.scheduled_at,
          },
        ]
      : [],
  )
}
