import 'server-only'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import type { Tables } from '@/shared/supabase/database.types'

export type AdminCourse = Pick<
  Tables<'courses'>,
  'id' | 'slug' | 'title' | 'summary' | 'description' | 'level' | 'hours' | 'status' | 'updated_at'
>
export type OutlineLesson = Pick<
  Tables<'lessons'>,
  | 'id'
  | 'title'
  | 'type'
  | 'position'
  | 'status'
  | 'bunny_video_id'
  | 'external_url'
  | 'scheduled_at'
>
export type OutlineModule = {
  id: string
  title: string
  position: number
  lessons: OutlineLesson[]
}
export type CourseOutline = {
  course: AdminCourse
  modules: OutlineModule[]
  teachers: { id: string; fullName: string }[]
  programs: { id: string; title: string }[]
}

const COURSE_COLUMNS = 'id, slug, title, summary, description, level, hours, status, updated_at'

export async function listManageableCourses(): Promise<AdminCourse[]> {
  const supabase = await createSupabaseServerClient()
  const { data, error } = await supabase
    .from('courses')
    .select(COURSE_COLUMNS)
    .order('updated_at', { ascending: false })
  if (error) throw new Error('No se pudieron cargar los cursos.')
  return data ?? []
}

export async function getCourseOutline(courseId: string): Promise<CourseOutline | null> {
  const supabase = await createSupabaseServerClient()
  const { data: course, error } = await supabase
    .from('courses')
    .select(COURSE_COLUMNS)
    .eq('id', courseId)
    .maybeSingle()
  if (error) throw new Error('No se pudo cargar el curso.')
  if (!course) return null

  const [{ data: modules }, { data: lessons }, { data: teachers }, { data: programs }] =
    await Promise.all([
      supabase
        .from('course_modules')
        .select('id, title, position')
        .eq('course_id', courseId)
        .order('position'),
      supabase
        .from('lessons')
        .select(
          'id, module_id, title, type, position, status, bunny_video_id, external_url, scheduled_at',
        )
        .eq('course_id', courseId)
        .order('position'),
      supabase
        .from('course_teachers')
        .select('teacher_id, profiles ( full_name )')
        .eq('course_id', courseId),
      supabase.from('program_courses').select('programs ( id, title )').eq('course_id', courseId),
    ])

  return {
    course,
    modules: (modules ?? []).map((module) => ({
      ...module,
      lessons: (lessons ?? []).filter((lesson) => lesson.module_id === module.id),
    })),
    teachers: (teachers ?? []).map((row) => ({
      id: row.teacher_id,
      fullName: row.profiles?.full_name ?? 'Docente',
    })),
    programs: (programs ?? []).flatMap((row) => (row.programs ? [row.programs] : [])),
  }
}

export async function listTeacherOptions(): Promise<{ id: string; fullName: string }[]> {
  const supabase = await createSupabaseServerClient()
  const { data } = await supabase
    .from('profiles')
    .select('id, full_name')
    .eq('role', 'teacher')
    .eq('is_active', true)
    .order('full_name')
  return (data ?? []).map((row) => ({ id: row.id, fullName: row.full_name }))
}

export async function listProgramOptions(): Promise<{ id: string; title: string }[]> {
  const supabase = await createSupabaseServerClient()
  const { data } = await supabase.from('programs').select('id, title').order('title')
  return data ?? []
}
