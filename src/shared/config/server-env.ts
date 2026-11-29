import 'server-only'
import { z } from 'zod'
import { booleanFlag, formatEnvIssues, optionalString } from './schema-helpers'

const serverEnvSchema = z.object({
  SUPABASE_SECRET_KEY: optionalString,
  REGISTRATION_ENABLED: booleanFlag,
  GOOGLE_AUTH_ENABLED: booleanFlag,
  SITE_INDEXING_ENABLED: booleanFlag,
  BUNNY_STREAM_LIBRARY_ID: optionalString,
  BUNNY_STREAM_API_KEY: optionalString,
  BUNNY_STREAM_TOKEN_KEY: optionalString,
  EMAIL_API_KEY: optionalString,
  EMAIL_FROM: optionalString,
})

export type ServerEnv = z.infer<typeof serverEnvSchema>

type OptionalServerEnvKey = {
  [K in keyof ServerEnv]-?: undefined extends ServerEnv[K] ? K : never
}[keyof ServerEnv]

let cachedServerEnv: ServerEnv | undefined

export function getServerEnv(): ServerEnv {
  if (cachedServerEnv) return cachedServerEnv

  const result = serverEnvSchema.safeParse(process.env)
  if (!result.success) throw formatEnvIssues('de servidor', result.error)

  cachedServerEnv = result.data
  return cachedServerEnv
}

export function requireServerEnv<K extends OptionalServerEnvKey>(
  name: K,
): NonNullable<ServerEnv[K]> {
  const value = getServerEnv()[name]
  if (value === undefined)
    throw new Error(`Variable de entorno de servidor no configurada: ${name}`)
  return value as NonNullable<ServerEnv[K]>
}
