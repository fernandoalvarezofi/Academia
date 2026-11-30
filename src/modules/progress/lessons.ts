import 'server-only'
import { createHash } from 'node:crypto'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import { getServerEnv } from '@/shared/config/server-env'
import type { Tables } from '@/shared/supabase/database.types'

type Lesson = Pick<
  Tables<'lessons'>,
  | 'id'
  | 'title'
  | 'description'
  | 'type'
  | 'position'
  | 'bunny_video_id'
  | 'external_url'
  | 'scheduled_at'
  | 'module_id'
>

export type OutlineLessonItem = Pick<Lesson, 'id' | 'title' | 'type'> & {
  completed: boolean
  durationSeconds: number | null
}

export type CourseView = {
  id: string
  title: string
  summary: string | null
  modules: { id: string; title: string; lessons: OutlineLessonItem[] }[]
  totalLessons: number
  completedLessons: number
  percent: number
  nextPendingLessonId: string | null
}

export type LessonView = {
  lesson: Lesson
  course: CourseView
  moduleTitle: string
  completed: boolean
  videoEmbedUrl: string | null
  materials: { id: string; title: string; href: string | null }[]
  previousLessonId: string | null
  nextLessonId: string | null
}

export async function getCourseView(
  courseId: string,
  studentId: string,
): Promise<CourseView | null> {
  const supabase = await createSupabaseServerClient()
  const { data: course } = await supabase
    .from('courses')
    .select('id, title, summary')
    .eq('id', courseId)
    .maybeSingle()
  if (!course) return null

  const [{ data: modules }, { data: lessons }, { data: progress }] = await Promise.all([
    supabase
      .from('course_modules')
      .select('id, title, position')
      .eq('course_id', courseId)
      .order('position'),
    supabase
      .from('lessons')
      .select('id, module_id, title, type, position, video_duration_seconds')
      .eq('course_id', courseId)
      .eq('status', 'published')
      .order('position'),
    supabase
      .from('lesson_progress')
      .select('lesson_id, completed_at')
      .eq('course_id', courseId)
      .eq('student_id', studentId),
  ])
  const completed = new Set(
    (progress ?? []).filter((item) => item.completed_at).map((item) => item.lesson_id),
  )

  const outline = (modules ?? [])
    .map((module) => ({
      id: module.id,
      title: module.title,
      lessons: (lessons ?? [])
        .filter((lesson) => lesson.module_id === module.id)
        .map((lesson) => ({
          id: lesson.id,
          title: lesson.title,
          type: lesson.type,
          completed: completed.has(lesson.id),
          durationSeconds: lesson.video_duration_seconds,
        })),
    }))
    .filter((module) => module.lessons.length > 0)
  const ordered = outline.flatMap((module) => module.lessons)
  const completedLessons = ordered.filter((lesson) => lesson.completed).length

  return {
    id: course.id,
    title: course.title,
    summary: course.summary,
    modules: outline,
    totalLessons: ordered.length,
    completedLessons,
    percent: ordered.length ? Math.round((completedLessons / ordered.length) * 100) : 0,
    nextPendingLessonId: ordered.find((lesson) => !lesson.completed)?.id ?? null,
  }
}

function bunnyEmbedUrl(videoId: string): string | null {
  const env = getServerEnv()
  if (!env.BUNNY_STREAM_LIBRARY_ID || !env.BUNNY_STREAM_TOKEN_KEY) return null
  const expires = Math.floor(Date.now() / 1000) + 60 * 60
  const token = createHash('sha256')
    .update(`${env.BUNNY_STREAM_TOKEN_KEY}${videoId}${expires}`)
    .digest('hex')
  const url = new URL(
    `https://iframe.mediadelivery.net/embed/${env.BUNNY_STREAM_LIBRARY_ID}/${encodeURIComponent(videoId)}`,
  )
  url.searchParams.set('token', token)
  url.searchParams.set('expires', String(expires))
  return url.toString()
}

export async function getLessonView(
  courseId: string,
  lessonId: string,
  studentId: string,
): Promise<LessonView | null> {
  const supabase = await createSupabaseServerClient()
  const { data: lesson } = await supabase
    .from('lessons')
    .select(
      'id, title, description, type, position, bunny_video_id, external_url, scheduled_at, module_id',
    )
    .eq('id', lessonId)
    .eq('course_id', courseId)
    .eq('status', 'published')
    .maybeSingle()
  if (!lesson) return null

  const [{ data: materials }, course] = await Promise.all([
    supabase
      .from('lesson_materials')
      .select('id, title, kind, storage_path, url')
      .eq('lesson_id', lessonId)
      .order('position'),
    getCourseView(courseId, studentId),
  ])
  if (!course) return null

  const materialLinks = await Promise.all(
    (materials ?? []).map(async (material) => {
      if (material.kind === 'link') {
        return { id: material.id, title: material.title, href: material.url }
      }
      const { data } = await supabase.storage
        .from('course-materials')
        .createSignedUrl(material.storage_path ?? '', 300, { download: true })
      return { id: material.id, title: material.title, href: data?.signedUrl ?? null }
    }),
  )

  const ordered = course.modules.flatMap((module) => module.lessons)
  const index = ordered.findIndex((item) => item.id === lessonId)

  return {
    lesson,
    course,
    moduleTitle: course.modules.find((module) => module.id === lesson.module_id)?.title ?? '',
    completed: ordered[index]?.completed ?? false,
    videoEmbedUrl:
      lesson.type === 'video' && lesson.bunny_video_id
        ? bunnyEmbedUrl(lesson.bunny_video_id)
        : null,
    materials: materialLinks,
    previousLessonId: index > 0 ? (ordered[index - 1]?.id ?? null) : null,
    nextLessonId: index >= 0 ? (ordered[index + 1]?.id ?? null) : null,
  }
}
