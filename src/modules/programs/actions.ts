'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import type { Route } from 'next'
import { z } from 'zod'
import { assertRole, AuthorizationError } from '@/shared/auth/session'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import { invalidFormState, type FormState } from '@/modules/auth/form-state'

const optionalText = (max: number) =>
  z.string().trim().max(max).transform((value) => (value === '' ? null : value))

const programSchema = z.object({
  id: z.uuid().optional().or(z.literal('').transform(() => undefined)),
  title: z.string().trim().min(1, { error: 'Ingresá el título.' }).max(200),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, { error: 'Usá minúsculas, números y guiones (por ejemplo: diplomatura-en-ciberseguridad).' })
    .max(120),
  type: z.enum(['diploma', 'specialization', 'course', 'seminar'], { error: 'Elegí el tipo de programa.' }),
  summary: optionalText(500),
  description: optionalText(20000),
  hours: z
    .string()
    .trim()
    .transform((value) => (value === '' ? null : Number(value.replace(',', '.'))))
    .refine((value) => value === null || (Number.isFinite(value) && value > 0 && value < 100000), {
      error: 'Ingresá una carga horaria válida.',
    }),
  status: z.enum(['draft', 'published']),
})

export async function saveProgramAction(_previous: FormState, formData: FormData): Promise<FormState> {
  try {
    await assertRole(['admin'])
  } catch (error) {
    if (error instanceof AuthorizationError) return { status: 'error', message: error.message }
    throw error
  }

  const parsed = programSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return invalidFormState(parsed.error)

  const { id, ...values } = parsed.data
  const supabase = await createSupabaseServerClient()
  const result = id
    ? await supabase.from('programs').update(values).eq('id', id).select('id').single()
    : await supabase.from('programs').insert(values).select('id').single()

  if (result.error) {
    if (result.error.code === '23505') {
      return { status: 'error', fieldErrors: { slug: 'Ya existe un programa con esa dirección.' } }
    }
    return { status: 'error', message: 'No se pudo guardar el programa. Volvé a intentarlo.' }
  }

  revalidatePath('/admin/programas')
  revalidatePath('/programas')
  revalidatePath(`/programas/${values.slug}`)
  revalidatePath('/inscripciones')
  redirect('/admin/programas' as Route)
}
