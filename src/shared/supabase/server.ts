import 'server-only'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { getSupabasePublicEnv } from '@/shared/config/public-env'
import type { Database } from './database.types'

export async function createSupabaseServerClient() {
  const env = getSupabasePublicEnv()
  const cookieStore = await cookies()

  return createServerClient<Database>(env.url, env.publishableKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll()
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options))
        } catch {
          // Los Server Components no pueden escribir cookies y Next.js lanza al intentarlo.
          // Es seguro ignorarlo porque proxy.ts ya refrescó la sesión y escribió las cookies
          // en la respuesta; en acciones y route handlers la escritura sí ocurre.
        }
      },
    },
  })
}
