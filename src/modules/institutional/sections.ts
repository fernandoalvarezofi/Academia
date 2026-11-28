import 'server-only'
import type { Route } from 'next'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import { publicAssetUrl } from '@/shared/supabase/public'
import type { Tables } from '@/shared/supabase/database.types'
import type { FormState } from '@/modules/auth/form-state'
import type { ContentField } from './fields'
import {
  saveAffiliationAction,
  saveAreaAction,
  saveAuthorityAction,
  savePostAction,
  saveTeacherProfileAction,
} from './actions'

export type SectionRow = { id: string; title: string; subtitle: string; visible: boolean }

export type SectionConfig = {
  title: string
  description: string
  singular: string
  publicHref: Route
  creatable: boolean
  deletable: boolean
  action: (previous: FormState, formData: FormData) => Promise<FormState>
  list: () => Promise<SectionRow[]>
  fields: (id?: string) => Promise<ContentField[] | null>
}

async function client() {
  return createSupabaseServerClient()
}

function fail(): never {
  throw new Error('No se pudo cargar el contenido.')
}

const visibility = (defaultChecked: boolean, hint: string): ContentField => ({
  kind: 'checkbox',
  name: 'is_public',
  label: 'Visible en el sitio público',
  hint,
  defaultChecked,
})

const orderField = (value: number | undefined): ContentField => ({
  kind: 'text',
  name: 'position_order',
  label: 'Orden',
  maxLength: 4,
  inputMode: 'numeric',
  hint: 'Los números más bajos aparecen primero.',
  defaultValue: String(value ?? 0),
})

async function loadRow<T>(
  table: 'subject_areas' | 'authorities' | 'affiliations' | 'posts',
  id?: string,
): Promise<T | undefined | null> {
  if (!id) return undefined
  const { data } = await (await client()).from(table).select('*').eq('id', id).maybeSingle()
  return (data as T | null) ?? null
}

const areas: SectionConfig = {
  title: 'Áreas temáticas',
  description: 'Agrupan la oferta académica en la portada y en los programas.',
  singular: 'área',
  publicHref: '/programas',
  creatable: true,
  deletable: true,
  action: saveAreaAction,
  async list() {
    const { data, error } = await (
      await client()
    )
      .from('subject_areas')
      .select('id, name, slug, is_public')
      .order('position_order')
      .order('name')
    if (error) fail()
    return (data ?? []).map((row) => ({
      id: row.id,
      title: row.name,
      subtitle: `/${row.slug}`,
      visible: row.is_public,
    }))
  },
  async fields(id) {
    const row = await loadRow<Tables<'subject_areas'>>('subject_areas', id)
    if (row === null) return null
    return [
      {
        kind: 'text',
        name: 'name',
        label: 'Nombre',
        required: true,
        maxLength: 120,
        defaultValue: row?.name,
      },
      {
        kind: 'text',
        name: 'slug',
        label: 'Dirección web',
        maxLength: 120,
        hint: 'Vacío: se genera a partir del nombre.',
        defaultValue: row?.slug,
      },
      {
        kind: 'textarea',
        name: 'description',
        label: 'Descripción',
        maxLength: 2000,
        rows: 3,
        defaultValue: row?.description ?? '',
      },
      {
        kind: 'image',
        name: 'cover_path',
        label: 'Imagen',
        folder: 'areas',
        altName: 'cover_alt',
        defaultPath: row?.cover_path,
        defaultAlt: row?.cover_alt,
        previewUrl: publicAssetUrl(row?.cover_path ?? null),
      },
      orderField(row?.position_order),
      visibility(row?.is_public ?? false, 'Si no está marcada, el área queda oculta.'),
    ]
  },
}

const authorities: SectionConfig = {
  title: 'Autoridades académicas',
  description: 'Se muestran en la página de autoridades del portal.',
  singular: 'autoridad',
  publicHref: '/autoridades',
  creatable: true,
  deletable: true,
  action: saveAuthorityAction,
  async list() {
    const { data, error } = await (
      await client()
    )
      .from('authorities')
      .select('id, full_name, position, is_public')
      .order('position_order')
    if (error) fail()
    return (data ?? []).map((row) => ({
      id: row.id,
      title: row.full_name,
      subtitle: row.position,
      visible: row.is_public,
    }))
  },
  async fields(id) {
    const row = await loadRow<Tables<'authorities'>>('authorities', id)
    if (row === null) return null
    return [
      {
        kind: 'text',
        name: 'full_name',
        label: 'Nombre completo',
        required: true,
        maxLength: 160,
        defaultValue: row?.full_name,
      },
      {
        kind: 'text',
        name: 'position',
        label: 'Cargo',
        required: true,
        maxLength: 160,
        defaultValue: row?.position,
      },
      {
        kind: 'textarea',
        name: 'bio',
        label: 'Reseña',
        maxLength: 5000,
        rows: 5,
        defaultValue: row?.bio ?? '',
      },
      {
        kind: 'image',
        name: 'photo_path',
        label: 'Foto',
        folder: 'autoridades',
        altName: 'photo_alt',
        defaultPath: row?.photo_path,
        defaultAlt: row?.photo_alt,
        previewUrl: publicAssetUrl(row?.photo_path ?? null),
      },
      orderField(row?.position_order),
      visibility(row?.is_public ?? false, 'Publicá solo datos confirmados por la institución.'),
    ]
  },
}

const affiliations: SectionConfig = {
  title: 'Convenios y certificaciones',
  description: 'Acuerdos institucionales y certificaciones vigentes.',
  singular: 'convenio o certificación',
  publicHref: '/convenios-y-certificaciones',
  creatable: true,
  deletable: true,
  action: saveAffiliationAction,
  async list() {
    const { data, error } = await (
      await client()
    )
      .from('affiliations')
      .select('id, title, organization_name, kind, is_public')
      .order('kind')
      .order('position_order')
    if (error) fail()
    return (data ?? []).map((row) => ({
      id: row.id,
      title: row.title,
      subtitle: `${row.kind === 'agreement' ? 'Convenio' : 'Certificación'} · ${row.organization_name}`,
      visible: row.is_public,
    }))
  },
  async fields(id) {
    const row = await loadRow<Tables<'affiliations'>>('affiliations', id)
    if (row === null) return null
    return [
      {
        kind: 'select',
        name: 'kind',
        label: 'Tipo',
        options: [
          { value: 'agreement', label: 'Convenio' },
          { value: 'certification', label: 'Certificación' },
        ],
        defaultValue: row?.kind ?? 'agreement',
      },
      {
        kind: 'text',
        name: 'title',
        label: 'Título',
        required: true,
        maxLength: 200,
        defaultValue: row?.title,
      },
      {
        kind: 'text',
        name: 'organization_name',
        label: 'Organización',
        required: true,
        maxLength: 200,
        defaultValue: row?.organization_name,
      },
      {
        kind: 'textarea',
        name: 'description',
        label: 'Descripción',
        maxLength: 5000,
        rows: 4,
        defaultValue: row?.description ?? '',
      },
      {
        kind: 'text',
        name: 'url',
        label: 'Enlace',
        maxLength: 1000,
        inputMode: 'url',
        hint: 'Opcional. Debe empezar con https://',
        defaultValue: row?.url ?? '',
      },
      {
        kind: 'date',
        name: 'valid_from',
        label: 'Vigente desde',
        defaultValue: row?.valid_from ?? '',
      },
      {
        kind: 'date',
        name: 'valid_until',
        label: 'Vigente hasta',
        defaultValue: row?.valid_until ?? '',
      },
      {
        kind: 'image',
        name: 'logo_path',
        label: 'Logo',
        folder: 'convenios',
        altName: 'logo_alt',
        defaultPath: row?.logo_path,
        defaultAlt: row?.logo_alt,
        previewUrl: publicAssetUrl(row?.logo_path ?? null),
      },
      orderField(row?.position_order),
      visibility(row?.is_public ?? false, 'Publicá solo convenios confirmados por la institución.'),
    ]
  },
}

const posts: SectionConfig = {
  title: 'Noticias e investigaciones',
  description: 'Publicaciones del portal. Los borradores no se muestran.',
  singular: 'publicación',
  publicHref: '/noticias',
  creatable: true,
  deletable: true,
  action: savePostAction,
  async list() {
    const { data, error } = await (
      await client()
    )
      .from('posts')
      .select('id, title, kind, status, published_at')
      .order('created_at', { ascending: false })
      .limit(200)
    if (error) fail()
    return (data ?? []).map((row) => ({
      id: row.id,
      title: row.title,
      subtitle: row.kind === 'news' ? 'Noticia' : 'Investigación',
      visible: row.status === 'published',
    }))
  },
  async fields(id) {
    const row = await loadRow<Tables<'posts'>>('posts', id)
    if (row === null) return null
    return [
      {
        kind: 'select',
        name: 'kind',
        label: 'Tipo',
        options: [
          { value: 'news', label: 'Noticia' },
          { value: 'research', label: 'Investigación' },
        ],
        defaultValue: row?.kind ?? 'news',
      },
      {
        kind: 'text',
        name: 'title',
        label: 'Título',
        required: true,
        maxLength: 200,
        defaultValue: row?.title,
      },
      {
        kind: 'text',
        name: 'slug',
        label: 'Dirección web',
        maxLength: 120,
        hint: 'Vacío: se genera a partir del título.',
        defaultValue: row?.slug,
      },
      {
        kind: 'text',
        name: 'author_name',
        label: 'Autor',
        required: true,
        maxLength: 200,
        defaultValue: row?.author_name,
      },
      {
        kind: 'textarea',
        name: 'summary',
        label: 'Resumen',
        required: true,
        maxLength: 500,
        rows: 2,
        defaultValue: row?.summary,
      },
      {
        kind: 'textarea',
        name: 'body',
        label: 'Contenido',
        maxLength: 50000,
        rows: 14,
        hint: 'Separá los párrafos con una línea en blanco.',
        defaultValue: row?.body ?? '',
      },
      {
        kind: 'image',
        name: 'cover_path',
        label: 'Imagen de portada',
        folder: 'publicaciones',
        altName: 'cover_alt',
        defaultPath: row?.cover_path,
        defaultAlt: row?.cover_alt,
        previewUrl: publicAssetUrl(row?.cover_path ?? null),
      },
      {
        kind: 'select',
        name: 'status',
        label: 'Estado',
        options: [
          { value: 'draft', label: 'Borrador' },
          { value: 'published', label: 'Publicada' },
        ],
        defaultValue: row?.status ?? 'draft',
      },
    ]
  },
}

const teachers: SectionConfig = {
  title: 'Cuerpo docente',
  description:
    'Perfil público de cada usuario con rol docente. Para sumar docentes, asigná el rol en Usuarios.',
  singular: 'perfil docente',
  publicHref: '/docentes',
  creatable: false,
  deletable: false,
  action: saveTeacherProfileAction,
  async list() {
    const { data, error } = await (
      await client()
    )
      .from('profiles')
      .select('id, full_name, email, teacher_profiles ( is_public, slug )')
      .eq('role', 'teacher')
      .order('full_name')
    if (error) fail()
    return (data ?? []).map((row) => ({
      id: row.id,
      title: row.full_name,
      subtitle: row.teacher_profiles
        ? `/docentes · ${row.teacher_profiles.slug}`
        : 'Sin perfil público',
      visible: row.teacher_profiles?.is_public ?? false,
    }))
  },
  async fields(id) {
    if (!id) return null
    const supabase = await client()
    const { data: profile } = await supabase
      .from('profiles')
      .select('full_name, role')
      .eq('id', id)
      .maybeSingle()
    if (!profile || profile.role !== 'teacher') return null
    const { data: row } = await supabase
      .from('teacher_profiles')
      .select('*')
      .eq('profile_id', id)
      .maybeSingle()
    return [
      {
        kind: 'text',
        name: 'display_name',
        label: 'Nombre público',
        required: true,
        maxLength: 160,
        defaultValue: row?.display_name ?? profile.full_name,
      },
      {
        kind: 'text',
        name: 'slug',
        label: 'Dirección web',
        maxLength: 120,
        hint: 'Vacío: se genera a partir del nombre.',
        defaultValue: row?.slug ?? '',
      },
      {
        kind: 'text',
        name: 'headline',
        label: 'Especialidad o título',
        maxLength: 200,
        defaultValue: row?.headline ?? '',
      },
      {
        kind: 'textarea',
        name: 'bio',
        label: 'Reseña',
        maxLength: 5000,
        rows: 5,
        defaultValue: row?.bio ?? '',
      },
      {
        kind: 'image',
        name: 'photo_path',
        label: 'Foto',
        folder: 'docentes',
        defaultPath: row?.photo_path,
        previewUrl: publicAssetUrl(row?.photo_path ?? null),
      },
      visibility(row?.is_public ?? false, 'Se muestra en el cuerpo docente del portal.'),
    ]
  },
}

export const sections = {
  docentes: teachers,
  autoridades: authorities,
  convenios: affiliations,
  publicaciones: posts,
  areas,
} as const

export type SectionKey = keyof typeof sections

export function isSectionKey(value: string): value is SectionKey {
  return Object.hasOwn(sections, value)
}
