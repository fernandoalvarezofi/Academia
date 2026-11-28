import { z } from 'zod'
import { formatEnvIssues, optionalString, requiredString, requiredUrl } from './schema-helpers'

const supabasePublicEnvSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: requiredUrl,
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: requiredString,
})

export type SupabasePublicEnv = {
  url: string
  publishableKey: string
}

let cachedSupabasePublicEnv: SupabasePublicEnv | undefined

// Next.js solo inyecta en el bundle del navegador los accesos literales a process.env.NEXT_PUBLIC_*;
// por eso cada variable se lee por nombre y no iterando process.env.
export function getSupabasePublicEnv(): SupabasePublicEnv {
  if (cachedSupabasePublicEnv) return cachedSupabasePublicEnv

  const result = supabasePublicEnvSchema.safeParse({
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  })
  if (!result.success) throw formatEnvIssues('públicas de Supabase', result.error)

  cachedSupabasePublicEnv = {
    url: result.data.NEXT_PUBLIC_SUPABASE_URL,
    publishableKey: result.data.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  }
  return cachedSupabasePublicEnv
}

export function getCaptchaSiteKey(): string | undefined {
  return optionalString.parse(process.env.NEXT_PUBLIC_CAPTCHA_SITE_KEY)
}
