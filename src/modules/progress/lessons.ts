import 'server-only'
import { createHash } from 'node:crypto'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import { getServerEnv } from '@/shared/config/server-env'
import type { Tables } from '@/shared/supabase/database.types'

type Lesson = Pick<Tables<'lessons'>, 'id' | 'title' | 'description' | 'type' | 'position' | 'bunny_video_id' | 'external_url' | 'scheduled_at' | 'module_id'>

export type CourseView = {
  id: string
  title: string
  modules: { id: string; title: string; lessons: (Pick<Lesson, 'id' | 'title' | 'type'> & { completed: boolean })[] }[]
}

export type LessonView = {
  lesson: Lesson
  courseTitle: string
  completed: boolean
  videoEmbedUrl: string | null
  videoConfigured: boolean
  materials: { id: string; title: string; href: string | null }[]
  nextLessonId: string | null
}

export async function getCourseView(courseId: string, studentId: string): Promise<CourseView | null> {
  const supabase = await createSupabaseServerClient()
  const { data: course } = await supabase.from('courses').select('id, title').eq('id', courseId).maybeSingle()
  if (!course) return null

  const [{ data: modules }, { data: lessons }, { data: progress }] = await Promise.all([
    supabase.from('course_modules').select('id, title, position').eq('course_id', courseId).order('position'),
    supabase.from('lessons').select('id, module_id, title, type, position').eq('course_id', courseId).eq('status', 'published').order('position'),
    supabase.from('lesson_progress').select('lesson_id, completed_at').eq('course_id', courseId).eq('student_id', studentId),
  ])
  const completed = new Set((progress ?? []).filter((item) => item.completed_at).map((item) => item.lesson_id))

  return {
    id: course.id,
    title: course.title,
    modules: (modules ?? [])
      .map((module) => ({
        id: module.id,
        title: module.title,
        lessons: (lessons ?? [])
          .filter((lesson) => lesson.module_id === module.id)
          .map((lesson) => ({ id: lesson.id, title: lesson.title, type: lesson.type, completed: completed.has(lesson.id) })),
      }))
      .filter((module) => module.lessons.length > 0),
  }
}

function bunnyEmbedUrl(videoId: string): string | null {
  const env = getServerEnv()
  if (!env.BUNNY_STREAM_LIBRARY_ID || !env.BUNNY_STREAM_TOKEN_KEY) return null
  const expires = Math.floor(Date.now() / 1000) + 60 * 60
  const token = createHash('sha256').update(`${env.BUNNY_STREAM_TOKEN_KEY}${videoId}${expires}`).digest('hex')
  const url = new URL(`https://iframe.mediadelivery.net/embed/${env.BUNNY_STREAM_LIBRARY_ID}/${encodeURIComponent(videoId)}`)
  url.searchParams.set('token', token)
  url.searchParams.set('expires', String(expires))
  return url.toString()
}

export async function getLessonView(courseId: string, lessonId: string, studentId: string): Promise<LessonView | null> {
  const supabase = await createSupabaseServerClient()
  const { data: lesson } = await supabase
    .from('lessons')
    .select('id, title, description, type, position, bunny_video_id, external_url, scheduled_at, module_id')
    .eq('id', lessonId)
    .eq('course_id', courseId)
    .eq('status', 'published')
    .maybeSingle()
  if (!lesson) return null

  const [{ data: course }, { data: materials }, { data: progress }, courseView] = await Promise.all([
    supabase.from('courses').select('title').eq('id', courseId).maybeSingle(),
    supabase.from('lesson_materials').select('id, title, kind, storage_path, url').eq('lesson_id', lessonId).order('position'),
    supabase.from('lesson_progress').select('completed_at').eq('lesson_id', lessonId).eq('student_id', studentId).maybeSingle(),
    getCourseView(courseId, studentId),
  ])

  const materialLinks = await Promise.all(
    (materials ?? []).map(async (material) => {
      if (material.kind === 'link') return { id: material.id, title: material.title, href: material.url }
      const { data } = await supabase.storage.from('course-materials').createSignedUrl(material.storage_path ?? '', 300, { download: true })
      return { id: material.id, title: material.title, href: data?.signedUrl ?? null }
    }),
  )

  const ordered = (courseView?.modules ?? []).flatMap((module) => module.lessons)
  const index = ordered.findIndex((item) => item.id === lessonId)
  const videoEmbedUrl = lesson.type === 'video' && lesson.bunny_video_id ? bunnyEmbedUrl(lesson.bunny_video_id) : null

  return {
    lesson,
    courseTitle: course?.title ?? '',
    completed: Boolean(progress?.completed_at),
    videoEmbedUrl,
    videoConfigured: videoEmbedUrl !== null,
    materials: materialLinks,
    nextLessonId: index >= 0 ? (ordered[index + 1]?.id ?? null) : null,
  }
}
