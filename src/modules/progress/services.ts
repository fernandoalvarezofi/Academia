import 'server-only'
import { createSupabaseServerClient } from '@/shared/supabase/server'

export type StudentCourseProgress = {
  courseId: string
  slug: string
  title: string
  summary: string | null
  publishedLessons: number
  completedLessons: number
  percent: number
  completedAt: string | null
}

export type ResumePoint = {
  courseId: string
  lessonId: string
  courseTitle: string
  lessonTitle: string
  lastViewedAt: string
}

export type StudentDashboard = {
  courses: StudentCourseProgress[]
  resume: ResumePoint | null
}

export async function getStudentDashboard(studentId: string): Promise<StudentDashboard> {
  const supabase = await createSupabaseServerClient()

  const { data: enrollments, error } = await supabase
    .from('enrollments')
    .select('course_id, completed_at, courses ( id, slug, title, summary, status )')
    .eq('student_id', studentId)
    .eq('status', 'active')
    .order('enrolled_at', { ascending: false })
  if (error) throw new Error('No se pudieron cargar tus cursos.')

  const visible = (enrollments ?? []).filter((row) => row.courses?.status === 'published')
  const courseIds = visible.map((row) => row.course_id)
  if (courseIds.length === 0) return { courses: [], resume: null }

  const [{ data: lessons }, { data: progress }] = await Promise.all([
    supabase
      .from('lessons')
      .select('id, course_id, title')
      .in('course_id', courseIds)
      .eq('status', 'published'),
    supabase
      .from('lesson_progress')
      .select('lesson_id, course_id, completed_at, last_viewed_at')
      .eq('student_id', studentId)
      .in('course_id', courseIds)
      .order('last_viewed_at', { ascending: false }),
  ])

  const publishedLessonIds = new Set((lessons ?? []).map((lesson) => lesson.id))
  const courses = visible.map((row) => {
    const published = (lessons ?? []).filter((lesson) => lesson.course_id === row.course_id).length
    const completed = (progress ?? []).filter(
      (item) =>
        item.course_id === row.course_id &&
        item.completed_at &&
        publishedLessonIds.has(item.lesson_id),
    ).length
    return {
      courseId: row.course_id,
      slug: row.courses?.slug ?? '',
      title: row.courses?.title ?? '',
      summary: row.courses?.summary ?? null,
      publishedLessons: published,
      completedLessons: completed,
      percent: published === 0 ? 0 : Math.round((completed / published) * 100),
      completedAt: row.completed_at,
    }
  })

  const latest = (progress ?? []).find((item) => publishedLessonIds.has(item.lesson_id))
  const latestLesson = latest
    ? (lessons ?? []).find((lesson) => lesson.id === latest.lesson_id)
    : undefined
  const latestCourse = latest
    ? courses.find((course) => course.courseId === latest.course_id)
    : undefined

  return {
    courses,
    resume:
      latest && latestLesson && latestCourse
        ? {
            courseId: latest.course_id,
            lessonId: latest.lesson_id,
            courseTitle: latestCourse.title,
            lessonTitle: latestLesson.title,
            lastViewedAt: latest.last_viewed_at,
          }
        : null,
  }
}
