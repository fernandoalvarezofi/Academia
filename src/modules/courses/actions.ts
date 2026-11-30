'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import type { Route } from 'next'
import { z } from 'zod'
import { assertRole, AuthorizationError } from '@/shared/auth/session'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import { localInputToIso } from '@/shared/time/academy-time'
import { invalidFormState, type FormState } from '@/modules/auth/form-state'

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .transform((value) => (value === '' ? null : value))

const courseSchema = z.object({
  id: z
    .uuid()
    .optional()
    .or(z.literal('').transform(() => undefined)),
  title: z.string().trim().min(1, { error: 'Ingresá el título.' }).max(200),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, { error: 'Usá minúsculas, números y guiones.' })
    .max(120),
  summary: optionalText(500),
  description: optionalText(20000),
  level: optionalText(60),
  hours: z
    .string()
    .trim()
    .transform((value) => (value === '' ? null : Number(value.replace(',', '.'))))
    .refine((value) => value === null || (Number.isFinite(value) && value > 0 && value < 100000), {
      error: 'Ingresá una carga horaria válida.',
    }),
  status: z.enum(['draft', 'published']),
})

export async function saveCourseAction(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = courseSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return invalidFormState(parsed.error)
  const { id, ...values } = parsed.data

  try {
    await assertRole(id ? ['admin', 'teacher'] : ['admin'])
  } catch (error) {
    if (error instanceof AuthorizationError) return { status: 'error', message: error.message }
    throw error
  }

  const supabase = await createSupabaseServerClient()
  const result = id
    ? await supabase.from('courses').update(values).eq('id', id).select('id').single()
    : await supabase.from('courses').insert(values).select('id').single()

  if (result.error) {
    if (result.error.code === '23505')
      return { status: 'error', fieldErrors: { slug: 'Ya existe un curso con esa dirección.' } }
    return {
      status: 'error',
      message: 'No se pudo guardar el curso. Verificá que tengas permiso sobre él.',
    }
  }

  revalidatePath('/admin/cursos')
  redirect(`/admin/cursos/${result.data.id}` as Route)
}

async function managedCourse(formData: FormData) {
  const courseId = z.uuid().parse(formData.get('courseId'))
  await assertRole(['admin', 'teacher'])
  return { courseId, supabase: await createSupabaseServerClient() }
}

function refresh(courseId: string) {
  revalidatePath(`/admin/cursos/${courseId}`)
}

export async function addModuleAction(formData: FormData): Promise<void> {
  const { courseId, supabase } = await managedCourse(formData)
  const title = z.string().trim().min(1).max(200).parse(formData.get('title'))
  const { count } = await supabase
    .from('course_modules')
    .select('id', { count: 'exact', head: true })
    .eq('course_id', courseId)
  await supabase.from('course_modules').insert({ course_id: courseId, title, position: count ?? 0 })
  refresh(courseId)
}

const lessonSchema = z.object({
  moduleId: z.uuid(),
  title: z.string().trim().min(1).max(200),
  type: z.enum(['video', 'resource', 'live_session']),
  videoId: z.string().trim().max(100).optional(),
  url: z.string().trim().max(1000).optional(),
  scheduledAt: z.string().trim().max(16).optional(),
})

export async function addLessonAction(formData: FormData): Promise<void> {
  const { courseId, supabase } = await managedCourse(formData)
  const parsed = lessonSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return
  const { moduleId, title, type, videoId, url, scheduledAt } = parsed.data
  if (type === 'live_session' && url && !url.startsWith('https://')) return

  const { count } = await supabase
    .from('lessons')
    .select('id', { count: 'exact', head: true })
    .eq('module_id', moduleId)
  await supabase.from('lessons').insert({
    module_id: moduleId,
    course_id: courseId,
    title,
    type,
    position: count ?? 0,
    bunny_video_id: type === 'video' && videoId ? videoId : null,
    external_url: type === 'live_session' && url ? url : null,
    scheduled_at: type === 'live_session' ? localInputToIso(scheduledAt) : null,
  })
  refresh(courseId)
}

export async function setLessonScheduleAction(formData: FormData): Promise<void> {
  const { courseId, supabase } = await managedCourse(formData)
  const lessonId = z.uuid().parse(formData.get('lessonId'))
  const value = z
    .string()
    .trim()
    .max(16)
    .parse(formData.get('scheduledAt') ?? '')
  await supabase
    .from('lessons')
    .update({ scheduled_at: localInputToIso(value) })
    .eq('id', lessonId)
    .eq('course_id', courseId)
    .eq('type', 'live_session')
  refresh(courseId)
}

export async function setLessonStatusAction(formData: FormData): Promise<void> {
  const { courseId, supabase } = await managedCourse(formData)
  const lessonId = z.uuid().parse(formData.get('lessonId'))
  const status = z.enum(['draft', 'published']).parse(formData.get('status'))
  await supabase.from('lessons').update({ status }).eq('id', lessonId).eq('course_id', courseId)
  refresh(courseId)
}

export async function assignTeacherAction(formData: FormData): Promise<void> {
  const courseId = z.uuid().parse(formData.get('courseId'))
  const teacherId = z.uuid().parse(formData.get('teacherId'))
  await assertRole(['admin'])
  const supabase = await createSupabaseServerClient()
  await supabase.from('course_teachers').insert({ course_id: courseId, teacher_id: teacherId })
  refresh(courseId)
}

export async function linkProgramAction(formData: FormData): Promise<void> {
  const courseId = z.uuid().parse(formData.get('courseId'))
  const programId = z.uuid().parse(formData.get('programId'))
  await assertRole(['admin'])
  const supabase = await createSupabaseServerClient()
  const { count } = await supabase
    .from('program_courses')
    .select('course_id', { count: 'exact', head: true })
    .eq('program_id', programId)
  await supabase
    .from('program_courses')
    .insert({ program_id: programId, course_id: courseId, position: count ?? 0 })
  refresh(courseId)
}

const materialSchema = z.object({
  lessonId: z.uuid(),
  title: z.string().trim().min(1).max(200),
  kind: z.enum(['file', 'link']),
  storagePath: z.string().max(500).optional(),
  mimeType: z.string().max(120).optional(),
  sizeBytes: z.coerce.number().int().nonnegative().optional(),
  url: z.string().trim().max(1000).optional(),
})

export async function addMaterialAction(formData: FormData): Promise<{ ok: boolean }> {
  const { courseId, supabase } = await managedCourse(formData)
  const parsed = materialSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { ok: false }
  const { lessonId, title, kind, storagePath, mimeType, sizeBytes, url } = parsed.data

  if (kind === 'file' && !storagePath?.startsWith(`courses/${courseId}/${lessonId}/`))
    return { ok: false }
  if (kind === 'link' && !url?.startsWith('https://')) return { ok: false }

  const { count } = await supabase
    .from('lesson_materials')
    .select('id', { count: 'exact', head: true })
    .eq('lesson_id', lessonId)
  const { error } = await supabase.from('lesson_materials').insert({
    lesson_id: lessonId,
    course_id: courseId,
    kind,
    title,
    position: count ?? 0,
    storage_path: kind === 'file' ? storagePath : null,
    mime_type: kind === 'file' ? (mimeType ?? null) : null,
    size_bytes: kind === 'file' ? (sizeBytes ?? null) : null,
    url: kind === 'link' ? url : null,
  })
  refresh(courseId)
  return { ok: !error }
}
