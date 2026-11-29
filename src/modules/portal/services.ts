import 'server-only'
import { createSupabasePublicClient, publicAssetUrl } from '@/shared/supabase/public'
import type { ProgramType } from './labels'
import { likePattern } from './search'

export type ProgramSummary = {
  id: string
  slug: string
  type: ProgramType
  title: string
  summary: string | null
  hours: number | null
  coverUrl: string | null
}

export type ProgramDetail = ProgramSummary & {
  description: string | null
  courses: { id: string; title: string; summary: string | null; hours: number | null }[]
  areas: string[]
}

function fail(what: string): never {
  throw new Error(`No se pudo cargar ${what}.`)
}

export async function listPublishedPrograms(
  type?: ProgramType,
  search?: string,
): Promise<ProgramSummary[]> {
  const supabase = createSupabasePublicClient()
  let query = supabase
    .from('programs')
    .select('id, slug, type, title, summary, hours, cover_path')
    .eq('status', 'published')
    .order('published_at', { ascending: false })
  if (type) query = query.eq('type', type)
  if (search) query = query.ilike('title', likePattern(search))
  const { data, error } = await query
  if (error) fail('la oferta académica')
  return (data ?? []).map((row) => ({
    id: row.id,
    slug: row.slug,
    type: row.type,
    title: row.title,
    summary: row.summary,
    hours: row.hours,
    coverUrl: publicAssetUrl(row.cover_path),
  }))
}

export async function getPublishedProgram(slug: string): Promise<ProgramDetail | null> {
  const supabase = createSupabasePublicClient()
  const { data: program, error } = await supabase
    .from('programs')
    .select('id, slug, type, title, summary, description, hours, cover_path')
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle()
  if (error) fail('el programa')
  if (!program) return null

  const [{ data: links }, { data: areaLinks }] = await Promise.all([
    supabase
      .from('program_courses')
      .select('position, courses ( id, title, summary, hours, status )')
      .eq('program_id', program.id)
      .order('position'),
    supabase
      .from('program_subject_areas')
      .select('subject_areas ( name )')
      .eq('program_id', program.id),
  ])

  return {
    id: program.id,
    slug: program.slug,
    type: program.type,
    title: program.title,
    summary: program.summary,
    description: program.description,
    hours: program.hours,
    coverUrl: publicAssetUrl(program.cover_path),
    courses: (links ?? [])
      .flatMap((link) =>
        link.courses && link.courses.status === 'published' ? [link.courses] : [],
      )
      .map((course) => ({
        id: course.id,
        title: course.title,
        summary: course.summary,
        hours: course.hours,
      })),
    areas: (areaLinks ?? []).flatMap((link) =>
      link.subject_areas ? [link.subject_areas.name] : [],
    ),
  }
}
