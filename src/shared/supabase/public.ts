import 'server-only'
import { createClient } from '@supabase/supabase-js'
import { getSupabasePublicEnv } from '@/shared/config/public-env'
import type { Database } from './database.types'

export function createSupabasePublicClient() {
  const env = getSupabasePublicEnv()
  return createClient<Database>(env.url, env.publishableKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  })
}

export function publicAssetUrl(path: string | null): string | null {
  if (!path) return null
  const env = getSupabasePublicEnv()
  return `${env.url}/storage/v1/object/public/public-assets/${path.split('/').map(encodeURIComponent).join('/')}`
}
