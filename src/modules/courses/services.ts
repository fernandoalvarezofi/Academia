import 'server-only'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import type { Enums } from '@/shared/supabase/database.types'

export type ManagedCourse = {
  id: string
  title: string
  status: Enums<'publication_status'>
  updatedAt: string
}

export async function getTeacherCourses(teacherId: string): Promise<ManagedCourse[]> {
  const supabase = await createSupabaseServerClient()
  const { data, error } = await supabase
    .from('course_teachers')
    .select('courses ( id, title, status, updated_at )')
    .eq('teacher_id', teacherId)
  if (error) throw new Error('No se pudieron cargar tus cursos.')

  return (data ?? [])
    .flatMap((row) => (row.courses ? [row.courses] : []))
    .map((course) => ({ id: course.id, title: course.title, status: course.status, updatedAt: course.updated_at }))
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
}
