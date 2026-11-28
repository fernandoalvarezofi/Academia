import { z } from 'zod'

const emptyToUndefined = (value: unknown) => (value === '' ? undefined : value)

export const optionalString = z.preprocess(emptyToUndefined, z.string().trim().min(1).optional())

export const requiredString = z.preprocess(emptyToUndefined, z.string().trim().min(1))

export const requiredUrl = z.preprocess(emptyToUndefined, z.url())

export const booleanFlag = z.preprocess(
  emptyToUndefined,
  z
    .enum(['true', 'false'])
    .default('false')
    .transform((value) => value === 'true'),
)

export function formatEnvIssues(scope: string, error: z.ZodError): Error {
  const variables = [...new Set(error.issues.map((issue) => issue.path.join('.')))]
  return new Error(`Variables de entorno ${scope} inválidas o ausentes: ${variables.join(', ')}`)
}
