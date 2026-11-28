'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import type { Route } from 'next'
import type { PostgrestError } from '@supabase/supabase-js'
import { z } from 'zod'
import { assertRole, AuthorizationError } from '@/shared/auth/session'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import { invalidFormState, type FormState } from '@/modules/auth/form-state'
import { slugify } from './slug'

type ServerClient = Awaited<ReturnType<typeof createSupabaseServerClient>>
type Mutation = (
  supabase: ServerClient,
  actorId: string,
) => PromiseLike<{ error: PostgrestError | null }>

const optional = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .transform((value) => (value === '' ? null : value))
const required = (max: number, message: string) =>
  z.string().trim().min(1, { error: message }).max(max)
const checkbox = z
  .string()
  .optional()
  .transform((value) => value === 'on')
const order = z
  .string()
  .trim()
  .transform((value) => (value === '' ? 0 : Number(value)))
  .refine((value) => Number.isInteger(value) && value >= 0 && value <= 9999, {
    error: 'Ingresá un número entre 0 y 9999.',
  })
const slugInput = z
  .string()
  .trim()
  .toLowerCase()
  .max(120)
  .refine((value) => value === '' || /^[a-z0-9]+(-[a-z0-9]+)*$/.test(value), {
    error: 'Usá minúsculas, números y guiones.',
  })
const imagePath = (folder: string) =>
  z
    .string()
    .trim()
    .refine(
      (value) =>
        value === '' || new RegExp(`^${folder}/[0-9a-f-]{36}\\.(png|jpg|webp)$`).test(value),
      {
        error: 'La imagen no es válida. Volvé a subirla.',
      },
    )
    .transform((value) => (value === '' ? null : value))
function resolveSlug(slug: string, source: string): string {
  return slug || slugify(source) || `item-${Date.now().toString(36)}`
}

const optionalId = z
  .uuid()
  .optional()
  .or(z.literal('').transform(() => undefined))
const httpsUrl = optional(1000).refine((value) => value === null || /^https:\/\/\S+$/.test(value), {
  error: 'Ingresá un enlace que empiece con https://',
})
const optionalDate = z
  .string()
  .trim()
  .refine((value) => value === '' || /^\d{4}-\d{2}-\d{2}$/.test(value), {
    error: 'Fecha inválida.',
  })
  .transform((value) => (value === '' ? null : value))

async function persist(
  section: string,
  mutation: Mutation,
  slugField = 'slug',
): Promise<FormState> {
  try {
    const session = await assertRole(['admin'])
    const { error } = await mutation(await createSupabaseServerClient(), session.profile.id)
    if (error) {
      if (error.code === '23505')
        return {
          status: 'error',
          fieldErrors: { [slugField]: 'Ya existe un elemento con ese valor.' },
        }
      return { status: 'error', message: 'No se pudieron guardar los cambios.' }
    }
  } catch (error) {
    if (error instanceof AuthorizationError) return { status: 'error', message: error.message }
    throw error
  }
  revalidatePath('/', 'layout')
  redirect(`/admin/contenidos/${section}?guardado=1` as Route)
}

const areaSchema = z.object({
  id: optionalId,
  name: required(120, 'Ingresá el nombre.'),
  slug: slugInput,
  description: optional(2000),
  cover_path: imagePath('areas'),
  cover_alt: optional(300),
  position_order: order,
  is_public: checkbox,
})

export async function saveAreaAction(_previous: FormState, formData: FormData): Promise<FormState> {
  const parsed = areaSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return invalidFormState(parsed.error)
  const { id, ...values } = parsed.data
  const row = { ...values, slug: resolveSlug(values.slug, values.name) }
  return persist('areas', (supabase) =>
    id
      ? supabase.from('subject_areas').update(row).eq('id', id)
      : supabase.from('subject_areas').insert(row),
  )
}

const authoritySchema = z.object({
  id: optionalId,
  full_name: required(160, 'Ingresá el nombre.'),
  position: required(160, 'Ingresá el cargo.'),
  bio: optional(5000),
  photo_path: imagePath('autoridades'),
  photo_alt: optional(300),
  position_order: order,
  is_public: checkbox,
})

export async function saveAuthorityAction(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = authoritySchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return invalidFormState(parsed.error)
  const { id, ...row } = parsed.data
  return persist('autoridades', (supabase) =>
    id
      ? supabase.from('authorities').update(row).eq('id', id)
      : supabase.from('authorities').insert(row),
  )
}

const affiliationSchema = z
  .object({
    id: optionalId,
    kind: z.enum(['agreement', 'certification']),
    title: required(200, 'Ingresá el título.'),
    organization_name: required(200, 'Ingresá la organización.'),
    description: optional(5000),
    url: httpsUrl,
    valid_from: optionalDate,
    valid_until: optionalDate,
    logo_path: imagePath('convenios'),
    logo_alt: optional(300),
    position_order: order,
    is_public: checkbox,
  })
  .refine(
    (value) => !value.valid_from || !value.valid_until || value.valid_until >= value.valid_from,
    {
      path: ['valid_until'],
      error: 'La fecha de fin no puede ser anterior a la de inicio.',
    },
  )

export async function saveAffiliationAction(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = affiliationSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return invalidFormState(parsed.error)
  const { id, ...row } = parsed.data
  return persist('convenios', (supabase) =>
    id
      ? supabase.from('affiliations').update(row).eq('id', id)
      : supabase.from('affiliations').insert(row),
  )
}

const postSchema = z
  .object({
    id: optionalId,
    kind: z.enum(['news', 'research']),
    title: required(200, 'Ingresá el título.'),
    slug: slugInput,
    summary: required(500, 'Ingresá un resumen.'),
    body: z.string().trim().max(50000),
    author_name: required(200, 'Ingresá el autor.'),
    cover_path: imagePath('publicaciones'),
    cover_alt: optional(300),
    status: z.enum(['draft', 'published']),
  })
  .refine((value) => !value.cover_path || value.cover_alt, {
    path: ['cover_alt'],
    error: 'Describí la imagen de portada para lectores de pantalla.',
  })

export async function savePostAction(_previous: FormState, formData: FormData): Promise<FormState> {
  const parsed = postSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return invalidFormState(parsed.error)
  const { id, ...values } = parsed.data
  const row = { ...values, slug: resolveSlug(values.slug, values.title) }
  return persist('publicaciones', (supabase, actorId) =>
    id
      ? supabase.from('posts').update(row).eq('id', id)
      : supabase.from('posts').insert({ ...row, created_by: actorId }),
  )
}

const teacherSchema = z.object({
  id: z.uuid(),
  display_name: required(160, 'Ingresá el nombre público.'),
  slug: slugInput,
  headline: optional(200),
  bio: optional(5000),
  photo_path: imagePath('docentes'),
  is_public: checkbox,
})

export async function saveTeacherProfileAction(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = teacherSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return invalidFormState(parsed.error)
  const { id, ...values } = parsed.data
  const row = { ...values, profile_id: id, slug: resolveSlug(values.slug, values.display_name) }

  return persist('docentes', async (supabase) => {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', id)
      .maybeSingle()
    if (profile?.role !== 'teacher')
      throw new AuthorizationError('Solo los usuarios con rol docente tienen perfil público.')
    return supabase.from('teacher_profiles').upsert(row, { onConflict: 'profile_id' })
  })
}

const deletableTables = {
  areas: 'subject_areas',
  autoridades: 'authorities',
  convenios: 'affiliations',
  publicaciones: 'posts',
} as const

export async function deleteContentAction(formData: FormData): Promise<void> {
  const section = z
    .enum(['areas', 'autoridades', 'convenios', 'publicaciones'])
    .parse(formData.get('section'))
  const id = z.uuid().parse(formData.get('id'))
  await assertRole(['admin'])
  const supabase = await createSupabaseServerClient()
  const { error } = await supabase.from(deletableTables[section]).delete().eq('id', id)
  if (error) throw new Error('No se pudo eliminar el elemento.')
  revalidatePath('/', 'layout')
  redirect(`/admin/contenidos/${section}` as Route)
}
