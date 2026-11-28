import 'server-only'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import type { Tables } from '@/shared/supabase/database.types'

export type AdminProgram = Pick<Tables<'programs'>, 'id' | 'slug' | 'type' | 'title' | 'summary' | 'description' | 'hours' | 'status' | 'updated_at'>

const COLUMNS = 'id, slug, type, title, summary, description, hours, status, updated_at'

export async function listAdminPrograms(): Promise<AdminProgram[]> {
  const supabase = await createSupabaseServerClient()
  const { data, error } = await supabase.from('programs').select(COLUMNS).order('updated_at', { ascending: false })
  if (error) throw new Error('No se pudieron cargar los programas.')
  return data ?? []
}

export async function getAdminProgram(id: string): Promise<AdminProgram | null> {
  const supabase = await createSupabaseServerClient()
  const { data, error } = await supabase.from('programs').select(COLUMNS).eq('id', id).maybeSingle()
  if (error) throw new Error('No se pudo cargar el programa.')
  return data
}
