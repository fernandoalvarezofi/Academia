import type { z } from 'zod'

export type FormState = {
  status: 'idle' | 'error' | 'success'
  message?: string
  fieldErrors?: Partial<Record<string, string>>
}

export type TotpEnrollmentState = FormState & {
  factorId?: string
  qrCode?: string
  secret?: string
}

export const initialFormState: FormState = { status: 'idle' }

export function invalidFormState(error: z.ZodError): FormState {
  const fieldErrors: Partial<Record<string, string>> = {}
  for (const issue of error.issues) {
    const field = String(issue.path[0] ?? 'form')
    fieldErrors[field] ??= issue.message
  }
  return { status: 'error', message: 'Revisá los datos marcados.', fieldErrors }
}
