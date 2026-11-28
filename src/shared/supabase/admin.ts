import 'server-only'
import { createClient } from '@supabase/supabase-js'
import { getSupabasePublicEnv } from '@/shared/config/public-env'
import { requireServerEnv } from '@/shared/config/server-env'
import type { Database } from './database.types'

// Saltea RLS. Solo para los usos enumerados en arquitectura.md §5 y plan-de-seguridad.md §4.3,
// siempre después de que el servicio verificó el rol de quien origina la operación.
export function createSupabaseAdminClient() {
  return createClient<Database>(
    getSupabasePublicEnv().url,
    requireServerEnv('SUPABASE_SECRET_KEY'),
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    },
  )
}
