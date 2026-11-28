import 'server-only'
import { createSupabaseServerClient } from '@/shared/supabase/server'

export type AdminIndicators = {
  activeStudents: number
  publishedCourses: number
  activeEnrollments: number
  pendingRequests: number
}

export async function getAdminIndicators(): Promise<AdminIndicators> {
  const supabase = await createSupabaseServerClient()

  const [students, courses, enrollments, requests] = await Promise.all([
    supabase.from('profiles').select('id', { count: 'exact', head: true }).eq('role', 'student').eq('is_active', true),
    supabase.from('courses').select('id', { count: 'exact', head: true }).eq('status', 'published'),
    supabase.from('enrollments').select('id', { count: 'exact', head: true }).eq('status', 'active'),
    supabase.from('enrollment_requests').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
  ])

  if (students.error || courses.error || enrollments.error || requests.error) {
    throw new Error('No se pudieron cargar los indicadores.')
  }

  return {
    activeStudents: students.count ?? 0,
    publishedCourses: courses.count ?? 0,
    activeEnrollments: enrollments.count ?? 0,
    pendingRequests: requests.count ?? 0,
  }
}
