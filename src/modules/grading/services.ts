import 'server-only'
import { z } from 'zod'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import { createSupabasePublicClient } from '@/shared/supabase/public'
import {
  parseComponents,
  type AttendanceStatus,
  type ComponentKind,
  type ComponentResult,
  type GradeCondition,
} from './format'

export type GradingScheme = {
  scaleMin: number
  scaleMax: number
  passingGrade: number
  decimals: number
  minAttendancePercent: number | null
}

export type GradeComponent = {
  id: string
  title: string
  kind: ComponentKind
  quizId: string | null
  weight: number
  required: boolean
  publishedAt: string | null
}

export type CourseGrading = {
  courseTitle: string
  scheme: GradingScheme | null
  components: GradeComponent[]
  quizzes: { id: string; title: string }[]
}

export type GradebookRow = {
  studentId: string
  fullName: string
  email: string
  components: ComponentResult[]
  attendancePercent: number | null
  finalGrade: number | null
  condition: GradeCondition
  closedGrade: number | null
  closedCondition: GradeCondition | null
  recordNumber: number | null
}

export type StudentCourseGrades = {
  courseId: string
  courseTitle: string
  scaleMin: number
  scaleMax: number
  passingGrade: number
  minAttendancePercent: number | null
  components: (ComponentResult & { feedback: string | null })[]
  attendancePercent: number | null
  provisionalGrade: number | null
  provisionalCondition: GradeCondition
  finalGrade: number | null
  finalCondition: GradeCondition | null
  recordNumber: number | null
  closedAt: string | null
}

export type GradeRecordLine = {
  studentId: string
  fullName: string
  finalGrade: number | null
  condition: GradeCondition
  attendancePercent: number | null
  correctedAt: string | null
}

export type GradeCorrection = {
  id: string
  courseId: string
  courseTitle: string
  recordNumber: number
  studentId: string
  studentName: string
  previousGrade: number | null
  previousCondition: GradeCondition
  newGrade: number | null
  newCondition: GradeCondition
  reason: string
  status: 'pending' | 'approved' | 'rejected' | 'cancelled'
  requestedBy: string
  requestedByName: string
  requestedAt: string
  reviewNote: string | null
}

export type GradeRecord = {
  id: string
  number: number
  closedAt: string
  scaleMax: number
  passingGrade: number
  decimals: number
  lines: GradeRecordLine[]
}

const LOAD_ERROR = 'No se pudieron cargar las calificaciones.'

function toScheme(row: {
  scale_min: number
  scale_max: number
  passing_grade: number
  decimals: number
  min_attendance_percent: number | null
}): GradingScheme {
  return {
    scaleMin: Number(row.scale_min),
    scaleMax: Number(row.scale_max),
    passingGrade: Number(row.passing_grade),
    decimals: row.decimals,
    minAttendancePercent: row.min_attendance_percent,
  }
}

const nullableNumber = (value: number | null | undefined) =>
  value === null || value === undefined ? null : Number(value)

export async function getCourseGrading(courseId: string): Promise<CourseGrading | null> {
  const supabase = await createSupabaseServerClient()
  const [course, scheme, components, quizzes] = await Promise.all([
    supabase.from('courses').select('title').eq('id', courseId).maybeSingle(),
    supabase
      .from('course_grading')
      .select('scale_min, scale_max, passing_grade, decimals, min_attendance_percent')
      .eq('course_id', courseId)
      .maybeSingle(),
    supabase
      .from('grade_components')
      .select('id, title, kind, quiz_id, weight, required, published_at')
      .eq('course_id', courseId)
      .order('position')
      .order('created_at'),
    supabase.from('quizzes').select('id, title').eq('course_id', courseId).order('created_at'),
  ])
  if (course.error || scheme.error || components.error || quizzes.error) throw new Error(LOAD_ERROR)
  if (!course.data) return null

  return {
    courseTitle: course.data.title,
    scheme: scheme.data ? toScheme(scheme.data) : null,
    components: (components.data ?? []).map((row) => ({
      id: row.id,
      title: row.title,
      kind: row.kind,
      quizId: row.quiz_id,
      weight: Number(row.weight),
      required: row.required,
      publishedAt: row.published_at,
    })),
    quizzes: quizzes.data ?? [],
  }
}

export async function getGradebook(courseId: string): Promise<GradebookRow[] | null> {
  const supabase = await createSupabaseServerClient()
  const { data, error } = await supabase.rpc('get_gradebook', { p_course_id: courseId })
  if (error?.code === '42501') return null
  if (error) throw new Error(LOAD_ERROR)
  return (data ?? []).map((row) => ({
    studentId: row.student_id,
    fullName: row.full_name,
    email: row.email,
    components: parseComponents(row.components),
    attendancePercent: nullableNumber(row.attendance_percent),
    finalGrade: nullableNumber(row.final_grade),
    condition: row.condition,
    closedGrade: nullableNumber(row.closed_grade),
    closedCondition: row.closed_condition ?? null,
    recordNumber: row.record_number ?? null,
  }))
}

export async function getManualGradeSheet(courseId: string, componentId: string) {
  const supabase = await createSupabaseServerClient()
  const [component, enrollments, grades, approved] = await Promise.all([
    supabase
      .from('grade_components')
      .select('id, title, published_at')
      .eq('id', componentId)
      .eq('course_id', courseId)
      .eq('kind', 'manual')
      .maybeSingle(),
    supabase
      .from('enrollments')
      .select('student_id, profiles!enrollments_student_id_fkey ( full_name, email )')
      .eq('course_id', courseId)
      .eq('status', 'active'),
    supabase
      .from('component_grades')
      .select('student_id, percent, feedback')
      .eq('component_id', componentId),
    supabase
      .from('grade_record_lines')
      .select('student_id')
      .eq('course_id', courseId)
      .eq('condition', 'approved'),
  ])
  if (component.error || enrollments.error || grades.error || approved.error) {
    throw new Error(LOAD_ERROR)
  }
  if (!component.data) return null

  const byStudent = new Map((grades.data ?? []).map((row) => [row.student_id, row]))
  const closed = new Set((approved.data ?? []).map((row) => row.student_id))
  return {
    component: component.data,
    students: (enrollments.data ?? [])
      .map((row) => ({
        studentId: row.student_id,
        fullName: row.profiles?.full_name ?? 'Alumno',
        email: row.profiles?.email ?? '',
        percent: nullableNumber(byStudent.get(row.student_id)?.percent),
        feedback: byStudent.get(row.student_id)?.feedback ?? null,
        closed: closed.has(row.student_id),
      }))
      .sort((a, b) => a.fullName.localeCompare(b.fullName, 'es')),
  }
}

export async function getAttendanceSheet(courseId: string, lessonId: string) {
  const supabase = await createSupabaseServerClient()
  const [lesson, enrollments, attendance] = await Promise.all([
    supabase
      .from('lessons')
      .select('id, title, scheduled_at')
      .eq('id', lessonId)
      .eq('course_id', courseId)
      .eq('type', 'live_session')
      .maybeSingle(),
    supabase
      .from('enrollments')
      .select('student_id, profiles!enrollments_student_id_fkey ( full_name )')
      .eq('course_id', courseId)
      .eq('status', 'active'),
    supabase
      .from('lesson_attendance')
      .select('student_id, status, joined_at, recorded_by')
      .eq('lesson_id', lessonId),
  ])
  if (lesson.error || enrollments.error || attendance.error) throw new Error(LOAD_ERROR)
  if (!lesson.data) return null

  const byStudent = new Map((attendance.data ?? []).map((row) => [row.student_id, row]))
  return {
    lesson: lesson.data,
    students: (enrollments.data ?? [])
      .map((row) => {
        const record = byStudent.get(row.student_id)
        return {
          studentId: row.student_id,
          fullName: row.profiles?.full_name ?? 'Alumno',
          status: (record?.status ?? null) as AttendanceStatus | null,
          joinedAt: record?.joined_at ?? null,
          confirmed: Boolean(record?.recorded_by),
        }
      })
      .sort((a, b) => a.fullName.localeCompare(b.fullName, 'es')),
  }
}

export async function listGradeRecords(courseId: string): Promise<GradeRecord[]> {
  const supabase = await createSupabaseServerClient()
  const [records, lines] = await Promise.all([
    supabase
      .from('grade_records')
      .select('id, number, closed_at, scale_max, passing_grade, decimals')
      .eq('course_id', courseId)
      .order('number', { ascending: false }),
    supabase
      .from('grade_record_lines')
      .select(
        'record_id, student_id, final_grade, condition, attendance_percent, corrected_at, profiles ( full_name )',
      )
      .eq('course_id', courseId),
  ])
  if (records.error || lines.error) throw new Error(LOAD_ERROR)

  return (records.data ?? []).map((record) => ({
    id: record.id,
    number: record.number,
    closedAt: record.closed_at,
    scaleMax: Number(record.scale_max),
    passingGrade: Number(record.passing_grade),
    decimals: record.decimals,
    lines: (lines.data ?? [])
      .filter((line) => line.record_id === record.id)
      .map((line) => ({
        studentId: line.student_id,
        fullName: line.profiles?.full_name ?? 'Alumno',
        finalGrade: nullableNumber(line.final_grade),
        condition: line.condition,
        attendancePercent: nullableNumber(line.attendance_percent),
        correctedAt: line.corrected_at,
      }))
      .sort((a, b) => a.fullName.localeCompare(b.fullName, 'es')),
  }))
}

type CorrectionFilter = { courseId: string } | { status: 'pending' }

export async function listGradeCorrections(filter: CorrectionFilter): Promise<GradeCorrection[]> {
  const supabase = await createSupabaseServerClient()
  let query = supabase
    .from('grade_corrections')
    .select(
      'id, course_id, record_id, student_id, previous_grade, previous_condition, new_grade, new_condition, reason, status, requested_by, requested_at, review_note',
    )
    .order('requested_at', { ascending: false })
    .limit(200)
  query =
    'courseId' in filter
      ? query.eq('course_id', filter.courseId)
      : query.eq('status', filter.status)
  const { data: corrections, error } = await query
  if (error) throw new Error(LOAD_ERROR)
  if (!corrections || corrections.length === 0) return []

  const courseIds = [...new Set(corrections.map((row) => row.course_id))]
  const recordIds = [...new Set(corrections.map((row) => row.record_id))]
  const profileIds = [...new Set(corrections.flatMap((row) => [row.student_id, row.requested_by]))]
  const [courses, records, profiles] = await Promise.all([
    supabase.from('courses').select('id, title').in('id', courseIds),
    supabase.from('grade_records').select('id, number').in('id', recordIds),
    supabase.from('profiles').select('id, full_name').in('id', profileIds),
  ])
  if (courses.error || records.error || profiles.error) throw new Error(LOAD_ERROR)
  const courseTitles = new Map((courses.data ?? []).map((row) => [row.id, row.title]))
  const recordNumbers = new Map((records.data ?? []).map((row) => [row.id, row.number]))
  const names = new Map((profiles.data ?? []).map((row) => [row.id, row.full_name]))

  return corrections.map((row) => ({
    id: row.id,
    courseId: row.course_id,
    courseTitle: courseTitles.get(row.course_id) ?? 'Curso',
    recordNumber: recordNumbers.get(row.record_id) ?? 0,
    studentId: row.student_id,
    studentName: names.get(row.student_id) ?? 'Alumno',
    previousGrade: nullableNumber(row.previous_grade),
    previousCondition: row.previous_condition,
    newGrade: nullableNumber(row.new_grade),
    newCondition: row.new_condition,
    reason: row.reason,
    status: row.status,
    requestedBy: row.requested_by,
    requestedByName: names.get(row.requested_by) ?? 'Usuario',
    requestedAt: row.requested_at,
    reviewNote: row.review_note,
  }))
}

export async function getMyCourseGrades(): Promise<StudentCourseGrades[]> {
  const supabase = await createSupabaseServerClient()
  const [{ data, error }, feedback] = await Promise.all([
    supabase.rpc('get_my_course_grades'),
    supabase.from('component_grades').select('component_id, feedback').not('feedback', 'is', null),
  ])
  if (error || feedback.error) throw new Error(LOAD_ERROR)
  const feedbackByComponent = new Map(
    (feedback.data ?? []).map((row) => [row.component_id, row.feedback]),
  )
  return (data ?? []).map((row) => ({
    courseId: row.course_id,
    courseTitle: row.course_title,
    scaleMin: Number(row.scale_min),
    scaleMax: Number(row.scale_max),
    passingGrade: Number(row.passing_grade),
    minAttendancePercent: row.min_attendance_percent ?? null,
    components: parseComponents(row.components).map((component) => ({
      ...component,
      feedback: feedbackByComponent.get(component.id) ?? null,
    })),
    attendancePercent: nullableNumber(row.attendance_percent),
    provisionalGrade: nullableNumber(row.provisional_grade),
    provisionalCondition: row.provisional_condition,
    finalGrade: nullableNumber(row.final_grade),
    finalCondition: row.final_condition ?? null,
    recordNumber: row.record_number ?? null,
    closedAt: row.closed_at ?? null,
  }))
}

export async function listMyTranscripts(studentId: string) {
  const supabase = await createSupabaseServerClient()
  const { data, error } = await supabase
    .from('transcripts')
    .select('code, issued_at')
    .eq('student_id', studentId)
    .order('issued_at', { ascending: false })
    .limit(5)
  if (error) throw new Error(LOAD_ERROR)
  return data ?? []
}

export async function getPrerequisites(courseId: string) {
  const supabase = await createSupabaseServerClient()
  const [links, courses] = await Promise.all([
    supabase.from('course_prerequisites').select('required_course_id').eq('course_id', courseId),
    supabase.from('courses').select('id, title').neq('id', courseId).order('title'),
  ])
  if (links.error || courses.error) throw new Error(LOAD_ERROR)
  const required = new Set((links.data ?? []).map((row) => row.required_course_id))
  return {
    required: (courses.data ?? []).filter((course) => required.has(course.id)),
    options: (courses.data ?? []).filter((course) => !required.has(course.id)),
  }
}

export async function getMissingPrerequisites(
  courseId: string,
  studentId: string,
): Promise<string[]> {
  const supabase = await createSupabaseServerClient()
  const { data: links, error } = await supabase
    .from('course_prerequisites')
    .select('required_course_id')
    .eq('course_id', courseId)
  if (error) throw new Error(LOAD_ERROR)
  const requiredIds = (links ?? []).map((row) => row.required_course_id)
  if (requiredIds.length === 0) return []

  const [certificates, courses] = await Promise.all([
    supabase
      .from('certificates')
      .select('course_id')
      .eq('student_id', studentId)
      .in('course_id', requiredIds),
    supabase.from('courses').select('id, title').in('id', requiredIds),
  ])
  if (certificates.error || courses.error) throw new Error(LOAD_ERROR)
  const passed = new Set((certificates.data ?? []).map((row) => row.course_id))
  const titles = new Map((courses.data ?? []).map((row) => [row.id, row.title]))
  return requiredIds
    .filter((id) => !passed.has(id))
    .map((id) => titles.get(id) ?? 'Curso correlativo')
}

export async function getLockedCourses(
  courseIds: string[],
  studentId: string,
): Promise<Map<string, string[]>> {
  const locked = new Map<string, string[]>()
  if (courseIds.length === 0) return locked
  const supabase = await createSupabaseServerClient()
  const { data: links, error } = await supabase
    .from('course_prerequisites')
    .select('course_id, required_course_id')
    .in('course_id', courseIds)
  if (error) throw new Error(LOAD_ERROR)
  if (!links || links.length === 0) return locked

  const requiredIds = [...new Set(links.map((row) => row.required_course_id))]
  const [certificates, courses] = await Promise.all([
    supabase
      .from('certificates')
      .select('course_id')
      .eq('student_id', studentId)
      .in('course_id', requiredIds),
    supabase.from('courses').select('id, title').in('id', requiredIds),
  ])
  if (certificates.error || courses.error) throw new Error(LOAD_ERROR)
  const passed = new Set((certificates.data ?? []).map((row) => row.course_id))
  const titles = new Map((courses.data ?? []).map((row) => [row.id, row.title]))
  for (const link of links) {
    if (passed.has(link.required_course_id)) continue
    const missing = locked.get(link.course_id) ?? []
    missing.push(titles.get(link.required_course_id) ?? 'Curso correlativo')
    locked.set(link.course_id, missing)
  }
  return locked
}

export const transcriptCodeSchema = z
  .string()
  .trim()
  .toUpperCase()
  .regex(/^AN(-[0-9A-F]{4}){4}$/)

const transcriptSchema = z.object({
  code: z.string(),
  student_name: z.string(),
  issued_at: z.string(),
  content: z.object({
    hours: z.number(),
    courses: z.array(
      z.object({
        course_title: z.string(),
        hours: z.number().nullable(),
        final_grade: z.number(),
        scale_max: z.number(),
        record_number: z.number(),
        closed_at: z.string(),
      }),
    ),
  }),
})

export type ValidatedTranscript = z.infer<typeof transcriptSchema>

export async function validateTranscript(code: string): Promise<ValidatedTranscript | null> {
  const parsed = transcriptCodeSchema.safeParse(code)
  if (!parsed.success) return null
  const supabase = createSupabasePublicClient()
  const { data, error } = await supabase.rpc('validate_transcript', { p_code: parsed.data })
  if (error) throw new Error('No se pudo validar el analítico.')
  return data ? transcriptSchema.parse(data) : null
}
