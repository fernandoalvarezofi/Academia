import 'server-only'
import { createSupabasePublicClient, publicAssetUrl } from '@/shared/supabase/public'

export type TeacherSummary = { slug: string; displayName: string; headline: string | null; bio: string | null; photoUrl: string | null }
export type AuthoritySummary = { id: string; fullName: string; position: string; bio: string | null; photoUrl: string | null; photoAlt: string | null }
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
    .select('id, kind, organization_name, title, description, logo_path, logo_alt, url, valid_from, valid_until')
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

