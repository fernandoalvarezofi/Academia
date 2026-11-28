import 'server-only'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import type { Enums } from '@/shared/supabase/database.types'
import { toCsv } from './csv'

export type CourseStudentRow = {
  studentId: string
  fullName: string
  email: string
  status: Enums<'enrollment_status'>
  enrolledAt: string
  lessonsCompleted: number
  percent: number
  lastActivityAt: string | null
  quizzesPassed: number
  certificateCode: string | null
}

export type CourseReport = {
  courseTitle: string
  lessonsPublished: number
  quizzesPublished: number
  rows: CourseStudentRow[]
}

export async function getCourseReport(courseId: string): Promise<CourseReport | null> {
  const supabase = await createSupabaseServerClient()
  const { data: course } = await supabase
    .from('courses')
    .select('title')
    .eq('id', courseId)
    .maybeSingle()
  if (!course) return null

  const [enrollments, lessons, progress, quizzes, certificates] = await Promise.all([
    supabase
      .from('enrollments')
      .select(
        'student_id, status, enrolled_at, profiles!enrollments_student_id_fkey ( full_name, email )',
      )
      .eq('course_id', courseId)
      .order('enrolled_at'),
    supabase.from('lessons').select('id').eq('course_id', courseId).eq('status', 'published'),
    supabase
      .from('lesson_progress')
      .select('student_id, lesson_id, completed_at, last_viewed_at')
      .eq('course_id', courseId),
    supabase.from('quizzes').select('id').eq('course_id', courseId).eq('status', 'published'),
    supabase.from('certificates').select('student_id, code').eq('course_id', courseId),
  ])
  if (enrollments.error || lessons.error || progress.error || quizzes.error || certificates.error) {
    throw new Error('No se pudo cargar el reporte del curso.')
  }

  const quizIds = (quizzes.data ?? []).map((quiz) => quiz.id)
  const { data: passedAttempts, error: attemptsError } = quizIds.length
    ? await supabase
        .from('quiz_attempts')
        .select('student_id, quiz_id')
        .in('quiz_id', quizIds)
        .eq('passed', true)
    : { data: [], error: null }
  if (attemptsError) throw new Error('No se pudo cargar el reporte del curso.')

  const publishedIds = new Set((lessons.data ?? []).map((lesson) => lesson.id))
  const lessonsPublished = publishedIds.size
  const certificateByStudent = new Map(
    (certificates.data ?? []).map((row) => [row.student_id, row.code]),
  )

  const rows = (enrollments.data ?? []).map((row) => {
    const own = (progress.data ?? []).filter((item) => item.student_id === row.student_id)
    const completed = own.filter(
      (item) => item.completed_at && publishedIds.has(item.lesson_id),
    ).length
    const lastActivityAt = own.reduce<string | null>(
      (latest, item) => (!latest || item.last_viewed_at > latest ? item.last_viewed_at : latest),
      null,
    )
    const passed = new Set(
      (passedAttempts ?? [])
        .filter((item) => item.student_id === row.student_id)
        .map((item) => item.quiz_id),
    )
    return {
      studentId: row.student_id,
      fullName: row.profiles?.full_name ?? 'Alumno',
      email: row.profiles?.email ?? '',
      status: row.status,
      enrolledAt: row.enrolled_at,
      lessonsCompleted: completed,
      percent: lessonsPublished ? Math.round((completed / lessonsPublished) * 100) : 0,
      lastActivityAt,
      quizzesPassed: passed.size,
      certificateCode: certificateByStudent.get(row.student_id) ?? null,
    }
  })

  return { courseTitle: course.title, lessonsPublished, quizzesPublished: quizIds.length, rows }
}

export function courseReportCsv(report: CourseReport): string {
  const header = [
    'Alumno',
    'Correo',
    'Estado',
    'Inscripción',
    'Lecciones completadas',
    'Avance %',
    'Evaluaciones aprobadas',
    'Última actividad',
    'Certificado',
  ]
  return toCsv([
    header,
    ...report.rows.map((row) => [
      row.fullName,
      row.email,
      row.status === 'active' ? 'Activa' : 'Baja',
      row.enrolledAt.slice(0, 10),
      `${row.lessonsCompleted}/${report.lessonsPublished}`,
      row.percent,
      `${row.quizzesPassed}/${report.quizzesPublished}`,
      row.lastActivityAt?.slice(0, 10) ?? null,
      row.certificateCode,
    ]),
  ])
}
