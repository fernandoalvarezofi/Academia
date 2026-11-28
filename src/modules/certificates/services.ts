import 'server-only'
import { z } from 'zod'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import { createSupabasePublicClient } from '@/shared/supabase/public'

export const certificateCodeSchema = z
  .string()
  .trim()
  .toUpperCase()
  .regex(/^[0-9A-F]{4}(-[0-9A-F]{4}){3}$/)

const validatedSchema = z.object({
  code: z.string(),
  student_name: z.string(),
  course_title: z.string(),
  course_hours: z.number().nullable(),
  issued_at: z.string(),
})

export type ValidatedCertificate = z.infer<typeof validatedSchema>

export async function listStudentCertificates(studentId: string) {
  const supabase = await createSupabaseServerClient()
  const { data, error } = await supabase
    .from('certificates')
    .select('code, course_title, course_hours, issued_at')
    .eq('student_id', studentId)
    .order('issued_at', { ascending: false })
  if (error) throw new Error('No se pudieron cargar tus certificados.')
  return data ?? []
}

export async function validateCertificate(code: string): Promise<ValidatedCertificate | null> {
  const parsed = certificateCodeSchema.safeParse(code)
  if (!parsed.success) return null
  const supabase = createSupabasePublicClient()
  const { data, error } = await supabase.rpc('validate_certificate', { p_code: parsed.data })
  if (error) throw new Error('No se pudo validar el certificado.')
  return data ? validatedSchema.parse(data) : null
}
