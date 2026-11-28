import 'server-only'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import type { Tables } from '@/shared/supabase/database.types'

export type AdminUser = Pick<Tables<'profiles'>, 'id' | 'full_name' | 'email' | 'role' | 'is_active' | 'created_at'>

export async function listUsers(search?: string): Promise<AdminUser[]> {
  const supabase = await createSupabaseServerClient()
  let query = supabase
    .from('profiles')
    .select('id, full_name, email, role, is_active, created_at')
    .order('created_at', { ascending: false })
    .limit(200)
  const term = search?.trim().replace(/[%_,()]/g, '')
  if (term) query = query.or(`full_name.ilike.%${term}%,email.ilike.%${term}%`)
  const { data, error } = await query
  if (error) throw new Error('No se pudieron cargar los usuarios.')
  return data ?? []
}
