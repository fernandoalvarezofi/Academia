import 'server-only'
import { createSupabasePublicClient } from '@/shared/supabase/public'
import { listPublishedPrograms } from '@/modules/portal/services'
import { listPublicTeachers } from '@/modules/portal/institutional'
import { listPublishedPosts } from '@/modules/portal/posts'
import { formatHours, programTypeLabels, programTypeOrder } from '@/modules/portal/labels'

export type ProgramPreview = {
  id: string
  typeLabel: string
  title: string
  durationLabel?: string
  coordinationLabel?: string
  isEnrollmentOpen: boolean
}

export type OfferTypePreview = {
  id: string
  label: string
  programCount: number
}

export type AreaPreview = {
  id: string
  name: string
  programCount: number
}

export type TeacherPreview = {
  id: string
  name: string
  specialty: string
}

export type PublicationPreview = {
  id: string
  href: string
  coverUrl: string | null
  coverAlt: string | null
  typeLabel: string
  title: string
  summary: string
  publishedAt: string
}

export type HomeContent = {
  isDemo: boolean
  programs: ProgramPreview[]
  offerTypes: OfferTypePreview[]
  areas: AreaPreview[]
  teachers: TeacherPreview[]
  publications: PublicationPreview[]
}

async function listPublicAreas(): Promise<AreaPreview[]> {
  const supabase = createSupabasePublicClient()
  const [{ data: areas }, { data: links }] = await Promise.all([
    supabase.from('subject_areas').select('id, name').eq('is_public', true).order('position_order'),
    supabase.from('program_subject_areas').select('subject_area_id'),
  ])
  return (areas ?? []).map((area) => ({
    id: area.id,
    name: area.name,
    programCount: (links ?? []).filter((link) => link.subject_area_id === area.id).length,
  }))
}

export async function getHomeContent(): Promise<HomeContent> {
  const [programs, teachers, news, research, areas] = await Promise.all([
    listPublishedPrograms(),
    listPublicTeachers(),
    listPublishedPosts('news', 3),
    listPublishedPosts('research', 3),
    listPublicAreas(),
  ])

  const offerTypes = programTypeOrder
    .map((type) => ({
      id: type,
      label: programTypeLabels[type].plural,
      programCount: programs.filter((program) => program.type === type).length,
    }))
    .filter((offer) => offer.programCount > 0)

  const publications = [...news, ...research]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, 3)
    .map((post) => ({
      id: `${post.kind}-${post.slug}`,
      href: `${post.kind === 'news' ? '/noticias' : '/investigaciones'}/${post.slug}`,
      coverUrl: post.coverUrl,
      coverAlt: post.coverAlt,
      typeLabel: post.kind === 'news' ? 'Noticia' : 'Investigación',
      title: post.title,
      summary: post.summary,
      publishedAt: post.publishedAt,
    }))

  return {
    isDemo: false,
    programs: programs.slice(0, 4).map((program) => ({
      id: program.id,
      typeLabel: programTypeLabels[program.type].singular,
      title: program.title,
      durationLabel: formatHours(program.hours) ?? undefined,
      isEnrollmentOpen: true,
    })),
    offerTypes,
    areas: areas.filter((area) => area.programCount > 0),
    teachers: teachers.slice(0, 6).map((teacher) => ({
      id: teacher.slug,
      name: teacher.displayName,
      specialty: teacher.headline ?? '',
    })),
    publications,
  }
}

export function hasAcademicOffer(content: HomeContent) {
  return content.areas.length > 0 || content.offerTypes.length > 0
}
