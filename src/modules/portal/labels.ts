import type { Enums } from '@/shared/supabase/database.types'

export type ProgramType = Enums<'program_type'>
export type PostKind = Enums<'post_kind'>

export const programTypeLabels: Record<ProgramType, { singular: string; plural: string; slug: string }> = {
  diploma: { singular: 'Diplomatura', plural: 'Diplomaturas', slug: 'diplomaturas' },
  specialization: { singular: 'Especialización', plural: 'Especializaciones', slug: 'especializaciones' },
  course: { singular: 'Curso', plural: 'Cursos', slug: 'cursos' },
  seminar: { singular: 'Seminario', plural: 'Seminarios', slug: 'seminarios' },
}

export const programTypeOrder: ProgramType[] = ['diploma', 'specialization', 'course', 'seminar']

export function programTypeFromSlug(slug: string | undefined): ProgramType | undefined {
  return programTypeOrder.find((type) => programTypeLabels[type].slug === slug)
}

export const postKindLabels: Record<PostKind, { plural: string; path: '/noticias' | '/investigaciones' }> = {
  news: { plural: 'Noticias', path: '/noticias' },
  research: { plural: 'Investigaciones', path: '/investigaciones' },
}

export const longDate = new Intl.DateTimeFormat('es-AR', { dateStyle: 'long' })

export function formatHours(hours: number | null): string | null {
  if (hours === null) return null
  return `${Number.isInteger(hours) ? hours : hours.toFixed(1)} h`
}
