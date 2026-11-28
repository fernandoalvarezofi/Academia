import 'server-only'
import { createSupabaseServerClient } from '@/shared/supabase/server'

export type PendingRequest = {
  id: string
  studentName: string
  studentEmail: string
  targetTitle: string
  requestedAt: string
}

export async function listPendingRequests(): Promise<PendingRequest[]> {
  const supabase = await createSupabaseServerClient()
  const { data, error } = await supabase
    .from('enrollment_requests')
    .select(
      'id, requested_at, profiles!enrollment_requests_student_id_fkey ( full_name, email ), programs ( title ), courses ( title )',
    )
    .eq('status', 'pending')
    .order('requested_at', { ascending: true })
  if (error) throw new Error('No se pudieron cargar las solicitudes.')

  return (data ?? []).map((row) => ({
    id: row.id,
    studentName: row.profiles?.full_name ?? 'Alumno',
    studentEmail: row.profiles?.email ?? '',
    targetTitle: row.programs?.title ?? row.courses?.title ?? 'Oferta no disponible',
    requestedAt: row.requested_at,
  }))
}
