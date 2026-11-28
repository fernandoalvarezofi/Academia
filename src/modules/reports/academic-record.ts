import 'server-only'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import type { Enums } from '@/shared/supabase/database.types'

export type CourseRecord = {
  courseId: string
  title: string
  hours: number | null
  status: Enums<'enrollment_status'>
  enrolledAt: string
  completedAt: string | null
  lessonsCompleted: number
  lessonsPublished: number
  quizzes: { title: string; bestScore: number | null; passed: boolean; attempts: number }[]
  certificateCode: string | null
}

export type ProgramRecord = {
  programId: string
  title: string
  type: Enums<'program_type'>
  status: Enums<'enrollment_status'>
  enrolledAt: string
  completedAt: string | null
}

export type AcademicRecord = {
  courses: CourseRecord[]
  programs: ProgramRecord[]
  totals: { coursesCompleted: number; certifiedHours: number; certificates: number }
}

export async function getAcademicRecord(studentId: string): Promise<AcademicRecord> {
  const supabase = await createSupabaseServerClient()

  const [enrollments, programEnrollments, certificates] = await Promise.all([
    supabase
      .from('enrollments')
      .select('course_id, status, enrolled_at, completed_at, courses ( title, hours )')
      .eq('student_id', studentId)
      .order('enrolled_at', { ascending: false }),
    supabase
      .from('program_enrollments')
      .select('program_id, status, enrolled_at, completed_at, programs ( title, type )')
      .eq('student_id', studentId)
      .order('enrolled_at', { ascending: false }),
    supabase
      .from('certificates')
      .select('course_id, code, course_hours')
      .eq('student_id', studentId),
  ])
  if (enrollments.error || programEnrollments.error || certificates.error) {
    throw new Error('No se pudo cargar el historial académico.')
  }

  const courseIds = (enrollments.data ?? []).map((row) => row.course_id)
  const [lessons, progress, quizzes, attempts] = courseIds.length
    ? await Promise.all([
        supabase
          .from('lessons')
          .select('id, course_id')
          .in('course_id', courseIds)
          .eq('status', 'published'),
        supabase
          .from('lesson_progress')
          .select('lesson_id, course_id')
          .eq('student_id', studentId)
          .in('course_id', courseIds)
          .not('completed_at', 'is', null),
        supabase
          .from('quizzes')
          .select('id, course_id, title')
          .in('course_id', courseIds)
          .eq('status', 'published')
          .order('created_at'),
        supabase.from('quiz_attempts').select('quiz_id, score, passed').eq('student_id', studentId),
      ])
    : [{ data: [] }, { data: [] }, { data: [] }, { data: [] }]

  const publishedLessons = new Set((lessons.data ?? []).map((lesson) => lesson.id))
  const certificateByCourse = new Map((certificates.data ?? []).map((row) => [row.course_id, row]))

  const courses: CourseRecord[] = (enrollments.data ?? []).map((row) => ({
    courseId: row.course_id,
    title: row.courses?.title ?? 'Curso',
    hours: row.courses?.hours ?? null,
    status: row.status,
    enrolledAt: row.enrolled_at,
    completedAt: row.completed_at,
    lessonsPublished: (lessons.data ?? []).filter((lesson) => lesson.course_id === row.course_id)
      .length,
    lessonsCompleted: (progress.data ?? []).filter(
      (item) => item.course_id === row.course_id && publishedLessons.has(item.lesson_id),
    ).length,
    quizzes: (quizzes.data ?? [])
      .filter((quiz) => quiz.course_id === row.course_id)
      .map((quiz) => {
        const own = (attempts.data ?? []).filter((attempt) => attempt.quiz_id === quiz.id)
        const scores = own
          .map((attempt) => attempt.score)
          .filter((score): score is number => score !== null)
        return {
          title: quiz.title,
          attempts: own.length,
          bestScore: scores.length ? Math.max(...scores) : null,
          passed: own.some((attempt) => attempt.passed),
        }
      }),
    certificateCode: certificateByCourse.get(row.course_id)?.code ?? null,
  }))

  const programs: ProgramRecord[] = (programEnrollments.data ?? []).map((row) => ({
    programId: row.program_id,
    title: row.programs?.title ?? 'Programa',
    type: row.programs?.type ?? 'course',
    status: row.status,
    enrolledAt: row.enrolled_at,
    completedAt: row.completed_at,
  }))

  return {
    courses,
    programs,
    totals: {
      coursesCompleted: courses.filter((course) => course.completedAt).length,
      certificates: certificates.data?.length ?? 0,
      certifiedHours: (certificates.data ?? []).reduce(
        (sum, row) => sum + Number(row.course_hours ?? 0),
        0,
      ),
    },
  }
}
