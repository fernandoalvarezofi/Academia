import 'server-only'
import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'
import { getSupabasePublicEnv } from '@/shared/config/public-env'
import type { Database } from './database.types'

export type RefreshedSession = {
  response: NextResponse
  hasVerifiedUser: boolean
}

export async function refreshSession(request: NextRequest): Promise<RefreshedSession> {
  const env = getSupabasePublicEnv()
  let response = NextResponse.next({ request })

  const supabase = createServerClient<Database>(env.url, env.publishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll()
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
        response = NextResponse.next({ request })
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        )
        Object.entries(headers).forEach(([key, value]) => response.headers.set(key, value))
      },
    },
  })

  // getClaims verifica la firma del JWT (o consulta a Auth con claves simétricas) y refresca
  // la sesión si está por vencer. No debe ejecutarse código entre la creación del cliente y esta llamada.
  const { data, error } = await supabase.auth.getClaims()

  return { response, hasVerifiedUser: !error && Boolean(data?.claims.sub) }
}
