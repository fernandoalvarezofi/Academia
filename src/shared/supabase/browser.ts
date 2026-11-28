import { createBrowserClient } from '@supabase/ssr'
import { getSupabasePublicEnv } from '@/shared/config/public-env'
import type { Database } from './database.types'

export function createSupabaseBrowserClient() {
  const env = getSupabasePublicEnv()
  return createBrowserClient<Database>(env.url, env.publishableKey)
}
