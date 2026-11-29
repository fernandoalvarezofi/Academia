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
  LIVE_ROOM_DOMAIN: z.preprocess(
    (value) => (value === '' ? undefined : value),
    z
      .string()
      .regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/)
      .optional(),
  ),
  LIVE_ROOM_APP_ID: optionalString,
  LIVE_ROOM_APP_SECRET: z.preprocess(
    (value) => (value === '' ? undefined : value),
    z.string().min(32).optional(),
  ),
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
