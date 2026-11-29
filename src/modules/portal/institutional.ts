import 'server-only'
import { createSupabasePublicClient, publicAssetUrl } from '@/shared/supabase/public'
import type { ProgramSummary } from './services'

export type TeacherSummary = {
  slug: string
  displayName: string
  headline: string | null
  bio: string | null
  photoUrl: string | null
}
export type AuthoritySummary = {
  id: string
  fullName: string
  position: string
  bio: string | null
  photoUrl: string | null
  photoAlt: string | null
}
export type AffiliationSummary = {
  id: string
  kind: 'agreement' | 'certification'
  organizationName: string
  title: string
  description: string | null
  logoUrl: string | null
  logoAlt: string | null
  url: string | null
  validFrom: string | null
  validUntil: string | null
}

function fail(what: string): never {
  throw new Error(`No se pudo cargar ${what}.`)
}

export async function listPublicTeachers(): Promise<TeacherSummary[]> {
  const supabase = createSupabasePublicClient()
  const { data, error } = await supabase
    .from('teacher_profiles')
    .select('slug, display_name, headline, bio, photo_path')
    .eq('is_public', true)
    .order('display_name')
  if (error) fail('el cuerpo docente')
  return (data ?? []).map((row) => ({
    slug: row.slug,
    displayName: row.display_name,
    headline: row.headline,
    bio: row.bio,
    photoUrl: publicAssetUrl(row.photo_path),
  }))
}

export async function listPublicAuthorities(): Promise<AuthoritySummary[]> {
  const supabase = createSupabasePublicClient()
  const { data, error } = await supabase
    .from('authorities')
    .select('id, full_name, position, bio, photo_path, photo_alt')
    .eq('is_public', true)
    .order('position_order')
  if (error) fail('las autoridades')
  return (data ?? []).map((row) => ({
    id: row.id,
    fullName: row.full_name,
    position: row.position,
    bio: row.bio,
    photoUrl: publicAssetUrl(row.photo_path),
    photoAlt: row.photo_alt,
  }))
}

export async function listPublicAffiliations(): Promise<AffiliationSummary[]> {
  const supabase = createSupabasePublicClient()
  const { data, error } = await supabase
    .from('affiliations')
    .select(
      'id, kind, organization_name, title, description, logo_path, logo_alt, url, valid_from, valid_until',
    )
    .eq('is_public', true)
    .order('position_order')
  if (error) fail('los convenios y certificaciones')
  return (data ?? []).map((row) => ({
    id: row.id,
    kind: row.kind,
    organizationName: row.organization_name,
    title: row.title,
    description: row.description,
    logoUrl: publicAssetUrl(row.logo_path),
    logoAlt: row.logo_alt,
    url: row.url,
    validFrom: row.valid_from,
    validUntil: row.valid_until,
  }))
}

export type TeacherDetail = TeacherSummary & { programs: ProgramSummary[] }

export async function getPublicTeacher(slug: string): Promise<TeacherDetail | null> {
  const supabase = createSupabasePublicClient()
  const { data: teacher, error } = await supabase
    .from('teacher_profiles')
    .select('profile_id, slug, display_name, headline, bio, photo_path')
    .eq('slug', slug)
    .eq('is_public', true)
    .maybeSingle()
  if (error) fail('el docente')
  if (!teacher) return null

  const { data: assignments, error: assignmentsError } = await supabase
    .from('course_teachers')
    .select('course_id')
    .eq('teacher_id', teacher.profile_id)
  if (assignmentsError) fail('los cursos del docente')

  const courseIds = (assignments ?? []).map((row) => row.course_id)
  const programs = new Map<string, ProgramSummary>()
  if (courseIds.length > 0) {
    const { data: links, error: linksError } = await supabase
      .from('program_courses')
      .select('programs!inner ( id, slug, type, title, summary, hours, cover_path, status )')
      .in('course_id', courseIds)
      .eq('programs.status', 'published')
    if (linksError) fail('los programas del docente')
    for (const { programs: program } of links ?? []) {
      programs.set(program.id, {
        id: program.id,
        slug: program.slug,
        type: program.type,
        title: program.title,
        summary: program.summary,
        hours: program.hours,
        coverUrl: publicAssetUrl(program.cover_path),
      })
    }
  }

  return {
    slug: teacher.slug,
    displayName: teacher.display_name,
    headline: teacher.headline,
    bio: teacher.bio,
    photoUrl: publicAssetUrl(teacher.photo_path),
    programs: [...programs.values()],
  }
}
