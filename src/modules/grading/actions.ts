'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import type { Route } from 'next'
import { z } from 'zod'
import { assertRole, AuthorizationError } from '@/shared/auth/session'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import { invalidFormState, type FormState } from '@/modules/auth/form-state'
import { parseGradeInput } from './format'

type DbError = { code?: string; message?: string }

const knownErrors: [string, string][] = [
  [
    'grade already closed',
    'El alumno ya está aprobado en un acta cerrada. Para cambiar la nota, pedí una corrección.',
  ],
  ['grade out of scale', 'La nota está fuera de la escala del curso.'],
  ['no grade components', 'Agregá al menos una instancia de evaluación antes de cerrar el acta.'],
  ['no students to close', 'No hay alumnos pendientes para incluir en una nueva acta.'],
  ['grading not configured', 'Primero configurá la escala de notas del curso.'],
  ['reason required', 'Explicá el motivo de la corrección (entre 10 y 1000 caracteres).'],
  [
    'grade and condition mismatch',
    'La nota y la condición no coinciden: para aprobar, la nota tiene que alcanzar la de aprobación; un ausente no lleva nota.',
  ],
  ['no change requested', 'La corrección no cambia la nota ni la condición.'],
  [
    'cannot review own correction',
    'No podés resolver una corrección que pediste vos. La tiene que revisar otro administrador.',
  ],
  [
    'certificate already issued',
    'El alumno ya tiene certificado de este curso, así que no se le puede quitar la aprobación.',
  ],
  ['pending correction not found', 'La corrección ya fue resuelta o cancelada.'],
  ['prerequisite cycle', 'Esa correlativa formaría un ciclo entre cursos.'],
  ['student not enrolled', 'El alumno no tiene una inscripción activa en el curso.'],
]

function dbErrorMessage(error: DbError, fallback: string): string {
  const known = knownErrors.find(([key]) => error.message?.includes(key))
  if (known) return known[1]
  if (error.code === '42501') return 'No tenés permiso para realizar esta acción.'
  return fallback
}

function failure(message: string): FormState {
  return { status: 'error', message }
}

type Session = Awaited<ReturnType<typeof assertRole>>
type ServerClient = Awaited<ReturnType<typeof createSupabaseServerClient>>

async function run(
  roles: readonly Session['profile']['role'][],
  task: (supabase: ServerClient, session: Session) => Promise<FormState>,
): Promise<FormState> {
  try {
    const session = await assertRole(roles)
    return await task(await createSupabaseServerClient(), session)
  } catch (error) {
    if (error instanceof AuthorizationError) return failure(error.message)
    throw error
  }
}

const gradesPath = (courseId: string) => `/admin/cursos/${courseId}/notas`

const decimalField = (message: string) =>
  z
    .string()
    .trim()
    .transform((value) => Number(value.replace(',', '.')))
    .refine((value) => Number.isFinite(value), { error: message })

const schemeSchema = z
  .object({
    courseId: z.uuid(),
    scaleMin: decimalField('Ingresá un número.'),
    scaleMax: decimalField('Ingresá un número.'),
    passingGrade: decimalField('Ingresá un número.'),
    decimals: z.coerce.number().int().min(0).max(2),
    minAttendance: z
      .string()
      .trim()
      .transform((value) => (value === '' ? null : Number(value)))
      .refine(
        (value) => value === null || (Number.isInteger(value) && value >= 1 && value <= 100),
        {
          error: 'Entre 1 y 100, o vacío si no se exige.',
        },
      ),
  })
  .refine((data) => data.scaleMin >= 0 && data.scaleMax > data.scaleMin && data.scaleMax <= 1000, {
    error: 'La nota máxima tiene que ser mayor que la mínima (hasta 1000).',
    path: ['scaleMax'],
  })
  .refine((data) => data.passingGrade > data.scaleMin && data.passingGrade <= data.scaleMax, {
    error: 'La nota de aprobación tiene que estar dentro de la escala.',
    path: ['passingGrade'],
  })

export async function saveGradingSchemeAction(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = schemeSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return invalidFormState(parsed.error)
  const { courseId, scaleMin, scaleMax, passingGrade, decimals, minAttendance } = parsed.data

  const result = await run(['admin', 'teacher'], async (supabase, session) => {
    const { error } = await supabase.from('course_grading').upsert({
      course_id: courseId,
      scale_min: scaleMin,
      scale_max: scaleMax,
      passing_grade: passingGrade,
      decimals,
      min_attendance_percent: minAttendance,
      updated_by: session.profile.id,
    })
    if (error) return failure(dbErrorMessage(error, 'No se pudo guardar la escala.'))
    return { status: 'success', message: 'Escala guardada.' }
  })
  revalidatePath(gradesPath(courseId))
  return result
}

const componentSchema = z
  .object({
    courseId: z.uuid(),
    title: z.string().trim().min(1, { error: 'Ingresá un nombre.' }).max(120),
    kind: z.enum(['quiz', 'manual', 'attendance']),
    quizId: z.string().trim(),
    weight: decimalField('Ingresá el peso.').refine((value) => value > 0 && value <= 100, {
      error: 'El peso va de 1 a 100.',
    }),
    required: z.string().optional(),
  })
  .refine((data) => data.kind !== 'quiz' || z.uuid().safeParse(data.quizId).success, {
    error: 'Elegí el cuestionario.',
    path: ['quizId'],
  })

export async function addGradeComponentAction(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = componentSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return invalidFormState(parsed.error)
  const { courseId, title, kind, quizId, weight, required } = parsed.data

  const result = await run(['admin', 'teacher'], async (supabase) => {
    const { count } = await supabase
      .from('grade_components')
      .select('id', { count: 'exact', head: true })
      .eq('course_id', courseId)
    const { error } = await supabase.from('grade_components').insert({
      course_id: courseId,
      title,
      kind,
      quiz_id: kind === 'quiz' ? quizId : null,
      weight,
      required: required === 'on',
      position: count ?? 0,
    })
    if (error?.code === '23505') {
      return failure(
        kind === 'attendance'
          ? 'El curso ya tiene una instancia de asistencia.'
          : 'Ese cuestionario ya forma parte de la nota.',
      )
    }
    if (error) return failure(dbErrorMessage(error, 'No se pudo agregar la instancia.'))
    return { status: 'success', message: 'Instancia agregada.' }
  })
  revalidatePath(gradesPath(courseId))
  return result
}

const componentIds = z.object({ courseId: z.uuid(), componentId: z.uuid() })

export async function deleteGradeComponentAction(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = componentIds.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return failure('Datos inválidos.')
  const { courseId, componentId } = parsed.data

  const result = await run(['admin', 'teacher'], async (supabase) => {
    const { error } = await supabase
      .from('grade_components')
      .delete()
      .eq('id', componentId)
      .eq('course_id', courseId)
    if (error?.code === '23503') {
      return failure('La instancia ya tiene notas cargadas. Borrá esas notas antes de quitarla.')
    }
    if (error) return failure(dbErrorMessage(error, 'No se pudo quitar la instancia.'))
    return { status: 'success', message: 'Instancia quitada.' }
  })
  revalidatePath(gradesPath(courseId))
  return result
}

export async function setComponentPublishedAction(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = componentIds
    .extend({ publish: z.enum(['true', 'false']) })
    .safeParse(Object.fromEntries(formData))
  if (!parsed.success) return failure('Datos inválidos.')
  const { courseId, componentId, publish } = parsed.data

  const result = await run(['admin', 'teacher'], async (supabase) => {
    const { error } = await supabase
      .from('grade_components')
      .update({ published_at: publish === 'true' ? new Date().toISOString() : null })
      .eq('id', componentId)
      .eq('course_id', courseId)
      .eq('kind', 'manual')
    if (error) return failure(dbErrorMessage(error, 'No se pudo cambiar la publicación.'))
    return {
      status: 'success',
      message:
        publish === 'true'
          ? 'Notas publicadas para los alumnos.'
          : 'Notas ocultas para los alumnos.',
    }
  })
  revalidatePath(gradesPath(courseId))
  return result
}

export async function saveManualGradesAction(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = componentIds
    .extend({ scaleMin: z.coerce.number(), scaleMax: z.coerce.number() })
    .safeParse(Object.fromEntries(formData))
  if (!parsed.success) return failure('Datos inválidos.')
  const { courseId, componentId, scaleMin, scaleMax } = parsed.data

  const studentIds = formData.getAll('studentId').map(String)
  if (!studentIds.every((id) => z.uuid().safeParse(id).success)) return failure('Datos inválidos.')

  const entries = studentIds.map((studentId) => ({
    studentId,
    grade: parseGradeInput(formData.get(`grade_${studentId}`), scaleMin, scaleMax),
    feedback: String(formData.get(`feedback_${studentId}`) ?? '')
      .trim()
      .slice(0, 2000),
    changed: formData.get(`changed_${studentId}`) === '1',
  }))
  const fieldErrors = Object.fromEntries(
    entries
      .filter((entry) => entry.grade === 'invalid')
      .map((entry) => [`grade_${entry.studentId}`, `Entre ${scaleMin} y ${scaleMax}.`]),
  )
  if (Object.keys(fieldErrors).length > 0) {
    return { status: 'error', message: 'Revisá las notas marcadas.', fieldErrors }
  }

  const result = await run(['admin', 'teacher'], async (supabase) => {
    let saved = 0
    for (const entry of entries.filter((item) => item.changed)) {
      const { error } = await supabase.rpc('set_manual_grade', {
        p_component_id: componentId,
        p_student_id: entry.studentId,
        // Los tipos generados no marcan como opcionales los argumentos SQL que aceptan null:
        // null borra la nota del alumno.
        p_grade: entry.grade as number,
        p_feedback: entry.feedback,
      })
      if (error) {
        return failure(
          `${dbErrorMessage(error, 'No se pudieron guardar todas las notas.')} Se guardaron ${saved} antes del error.`,
        )
      }
      saved += 1
    }
    return {
      status: 'success',
      message: saved === 0 ? 'No había cambios para guardar.' : `Se guardaron ${saved} notas.`,
    }
  })
  revalidatePath(gradesPath(courseId))
  revalidatePath(`${gradesPath(courseId)}/${componentId}`)
  return result
}

export async function saveAttendanceAction(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = z
    .object({ courseId: z.uuid(), lessonId: z.uuid() })
    .safeParse(Object.fromEntries(formData))
  if (!parsed.success) return failure('Datos inválidos.')
  const { courseId, lessonId } = parsed.data
  const status = z.enum(['present', 'absent', 'excused'])

  const changes = formData
    .getAll('studentId')
    .map(String)
    .filter((studentId) => z.uuid().safeParse(studentId).success)
    .flatMap((studentId) => {
      const parsedStatus = status.safeParse(formData.get(`status_${studentId}`))
      return parsedStatus.success ? [{ studentId, status: parsedStatus.data }] : []
    })

  const result = await run(['admin', 'teacher'], async (supabase) => {
    for (const entry of changes) {
      const { error } = await supabase.rpc('set_attendance', {
        p_lesson_id: lessonId,
        p_student_id: entry.studentId,
        p_status: entry.status,
      })
      if (error) return failure(dbErrorMessage(error, 'No se pudo guardar la asistencia.'))
    }
    return { status: 'success', message: `Asistencia guardada para ${changes.length} alumnos.` }
  })
  revalidatePath(`/admin/cursos/${courseId}/asistencia/${lessonId}`)
  revalidatePath(gradesPath(courseId))
  return result
}

export async function closeGradeRecordAction(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = z
    .object({
      courseId: z.uuid(),
      confirm: z.literal('on', { error: 'Confirmá que revisaste la planilla.' }),
    })
    .safeParse(Object.fromEntries(formData))
  if (!parsed.success) return invalidFormState(parsed.error)
  const { courseId } = parsed.data

  const result = await run(['admin', 'teacher'], async (supabase) => {
    const { data, error } = await supabase.rpc('close_grade_record', { p_course_id: courseId })
    if (error) return failure(dbErrorMessage(error, 'No se pudo cerrar el acta.'))
    return { status: 'success', message: `Acta N.º ${data} cerrada.` }
  })
  revalidatePath(gradesPath(courseId))
  revalidatePath(`${gradesPath(courseId)}/actas`)
  return result
}

const correctionSchema = z
  .object({
    courseId: z.uuid(),
    recordId: z.uuid(),
    studentId: z.uuid(),
    newCondition: z.enum(['approved', 'failed', 'absent']),
    newGrade: z.string().trim(),
    reason: z.string().trim().min(10, { error: 'Mínimo 10 caracteres.' }).max(1000),
  })
  .refine((data) => data.newCondition === 'absent' || data.newGrade !== '', {
    error: 'Ingresá la nota corregida.',
    path: ['newGrade'],
  })

export async function requestGradeCorrectionAction(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = correctionSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return invalidFormState(parsed.error)
  const { courseId, recordId, studentId, newCondition, newGrade, reason } = parsed.data
  const grade = newCondition === 'absent' ? null : Number(newGrade.replace(',', '.'))
  if (grade !== null && !Number.isFinite(grade)) {
    return {
      status: 'error',
      message: 'Revisá los datos marcados.',
      fieldErrors: { newGrade: 'Ingresá un número.' },
    }
  }

  const result = await run(['admin', 'teacher'], async (supabase) => {
    const { error } = await supabase.rpc('request_grade_correction', {
      p_record_id: recordId,
      p_student_id: studentId,
      // null corresponde a un alumno ausente; los tipos generados no lo admiten.
      p_new_grade: grade as number,
      p_new_condition: newCondition,
      p_reason: reason,
    })
    if (error?.code === '23505')
      return failure('Ya hay una corrección pendiente para este alumno en esta acta.')
    if (error) return failure(dbErrorMessage(error, 'No se pudo pedir la corrección.'))
    return {
      status: 'success',
      message: 'Corrección enviada. Queda pendiente de aprobación de un administrador.',
    }
  })
  revalidatePath(`${gradesPath(courseId)}/actas`)
  revalidatePath('/admin/correcciones')
  return result
}

export async function cancelGradeCorrectionAction(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = z
    .object({ courseId: z.uuid(), correctionId: z.uuid() })
    .safeParse(Object.fromEntries(formData))
  if (!parsed.success) return failure('Datos inválidos.')
  const { courseId, correctionId } = parsed.data

  const result = await run(['admin', 'teacher'], async (supabase) => {
    const { error } = await supabase.rpc('cancel_grade_correction', {
      p_correction_id: correctionId,
    })
    if (error) return failure(dbErrorMessage(error, 'No se pudo cancelar la corrección.'))
    return { status: 'success', message: 'Corrección cancelada.' }
  })
  revalidatePath(`${gradesPath(courseId)}/actas`)
  revalidatePath('/admin/correcciones')
  return result
}

export async function reviewGradeCorrectionAction(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = z
    .object({
      correctionId: z.uuid(),
      courseId: z.uuid(),
      decision: z.enum(['approve', 'reject']),
      note: z.string().trim().max(1000),
    })
    .safeParse(Object.fromEntries(formData))
  if (!parsed.success) return failure('Datos inválidos.')
  const { correctionId, courseId, decision, note } = parsed.data

  const result = await run(['admin'], async (supabase) => {
    const { error } = await supabase.rpc('admin_review_grade_correction', {
      p_correction_id: correctionId,
      p_approve: decision === 'approve',
      p_note: note,
    })
    if (error) return failure(dbErrorMessage(error, 'No se pudo resolver la corrección.'))
    return {
      status: 'success',
      message:
        decision === 'approve'
          ? 'Corrección aprobada y aplicada al acta.'
          : 'Corrección rechazada.',
    }
  })
  revalidatePath('/admin/correcciones')
  revalidatePath(`${gradesPath(courseId)}/actas`)
  return result
}

const prerequisiteSchema = z.object({ courseId: z.uuid(), requiredCourseId: z.uuid() })

export async function addPrerequisiteAction(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = prerequisiteSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return failure('Elegí un curso.')
  const { courseId, requiredCourseId } = parsed.data

  const result = await run(['admin'], async (supabase) => {
    const { error } = await supabase
      .from('course_prerequisites')
      .insert({ course_id: courseId, required_course_id: requiredCourseId })
    if (error?.code === '23505') return failure('Ese curso ya es correlativo.')
    if (error) return failure(dbErrorMessage(error, 'No se pudo agregar la correlativa.'))
    return { status: 'success', message: 'Correlativa agregada.' }
  })
  revalidatePath(`/admin/cursos/${courseId}`)
  return result
}

export async function removePrerequisiteAction(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = prerequisiteSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return failure('Datos inválidos.')
  const { courseId, requiredCourseId } = parsed.data

  const result = await run(['admin'], async (supabase) => {
    const { error } = await supabase
      .from('course_prerequisites')
      .delete()
      .eq('course_id', courseId)
      .eq('required_course_id', requiredCourseId)
    if (error) return failure(dbErrorMessage(error, 'No se pudo quitar la correlativa.'))
    return { status: 'success', message: 'Correlativa quitada.' }
  })
  revalidatePath(`/admin/cursos/${courseId}`)
  return result
}

export async function issueTranscriptAction(_previous: FormState): Promise<FormState> {
  let code: string | null = null
  const result = await run(['student'], async (supabase) => {
    const { data, error } = await supabase.rpc('issue_transcript')
    if (error?.message?.includes('no approved courses')) {
      return failure('Todavía no tenés cursos aprobados en un acta cerrada.')
    }
    if (error) return failure(dbErrorMessage(error, 'No se pudo emitir el analítico.'))
    code = data
    return { status: 'success' }
  })
  if (code) redirect(`/analiticos/${code}` as Route)
  return result
}

export async function recordLiveAttendanceAction(lessonId: string): Promise<{ recorded: boolean }> {
  if (!z.uuid().safeParse(lessonId).success) return { recorded: false }
  const session = await assertRole(['student'])
  const supabase = await createSupabaseServerClient()
  const { error } = await supabase.rpc('record_live_attendance', { p_lesson_id: lessonId })
  if (error) {
    console.error('record_live_attendance failed', {
      lessonId,
      studentId: session.profile.id,
      code: error.code,
    })
    return { recorded: false }
  }
  return { recorded: true }
}
