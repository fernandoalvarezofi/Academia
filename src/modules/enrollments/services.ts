import 'server-only'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import type { Enums } from '@/shared/supabase/database.types'

export type RequestStatus = Enums<'request_status'>

export type MyRequest = {
  id: string
  status: RequestStatus
  targetTitle: string
  targetKind: 'program' | 'course'
  requestedAt: string
  reviewNote: string | null
}

export type ProgramEnrollmentState = 'enrolled' | 'pending' | 'available'

export async function getMyRequests(studentId: string): Promise<MyRequest[]> {
  const supabase = await createSupabaseServerClient()
  const { data, error } = await supabase
    .from('enrollment_requests')
    .select('id, status, requested_at, review_note, programs ( title ), courses ( title )')
    .eq('student_id', studentId)
    .order('requested_at', { ascending: false })
  if (error) throw new Error('No se pudieron cargar tus solicitudes.')

  return (data ?? []).map((row) => ({
    id: row.id,
    status: row.status,
    targetTitle: row.programs?.title ?? row.courses?.title ?? 'Oferta no disponible',
    targetKind: row.programs ? 'program' : 'course',
    requestedAt: row.requested_at,
    reviewNote: row.review_note,
  }))
}

export async function getProgramEnrollmentState(studentId: string, programId: string): Promise<ProgramEnrollmentState> {
  const supabase = await createSupabaseServerClient()
  const [{ data: enrollment }, { data: pending }] = await Promise.all([
    supabase
      .from('program_enrollments')
      .select('id')
      .eq('student_id', studentId)
      .eq('program_id', programId)
      .eq('status', 'active')
      .maybeSingle(),
    supabase
      .from('enrollment_requests')
      .select('id')
      .eq('student_id', studentId)
      .eq('program_id', programId)
      .eq('status', 'pending')
      .maybeSingle(),
  ])
  if (enrollment) return 'enrolled'
  if (pending) return 'pending'
  return 'available'
}
