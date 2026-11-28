import 'server-only'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import type { Json } from '@/shared/supabase/database.types'

export const AUDIT_PAGE_SIZE = 50

export const auditActionLabels: Record<string, string> = {
  'certificate.issued': 'Certificado emitido',
  'enrollment.created': 'Inscripción a curso',
  'enrollment.cancelled': 'Baja de curso',
  'enrollment_request.approved': 'Solicitud aprobada',
  'enrollment_request.rejected': 'Solicitud rechazada',
  'program_enrollment.created': 'Inscripción a programa',
  'program_enrollment.cancelled': 'Baja de programa',
  'user.role_changed': 'Cambio de rol',
  'user.activated': 'Cuenta activada',
  'user.deactivated': 'Cuenta desactivada',
}

export type AuditEntry = {
  id: number
  action: string
  entityType: string
  entityId: string | null
  createdAt: string
  actorName: string | null
  metadata: Json
}

export async function listAuditEntries(page: number, action?: string): Promise<{ entries: AuditEntry[]; hasMore: boolean }> {
  const supabase = await createSupabaseServerClient()
  const from = (page - 1) * AUDIT_PAGE_SIZE
  let query = supabase
    .from('audit_log')
    .select('id, action, entity_type, entity_id, created_at, metadata, profiles!audit_log_actor_id_fkey ( full_name )')
    .order('created_at', { ascending: false })
    .order('id', { ascending: false })
    .range(from, from + AUDIT_PAGE_SIZE)
  if (action) query = query.eq('action', action)

  const { data, error } = await query
  if (error) throw new Error('No se pudo cargar el registro de auditoría.')
  const rows = data ?? []
  return {
    hasMore: rows.length > AUDIT_PAGE_SIZE,
    entries: rows.slice(0, AUDIT_PAGE_SIZE).map((row) => ({
      id: row.id,
      action: row.action,
      entityType: row.entity_type,
      entityId: row.entity_id,
      createdAt: row.created_at,
      actorName: row.profiles?.full_name ?? null,
      metadata: row.metadata,
    })),
  }
}
