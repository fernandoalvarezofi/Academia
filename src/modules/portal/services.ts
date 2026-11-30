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

export type OutlineLesson = {
  title: string
  type: 'video' | 'resource' | 'live_session'
  durationSeconds: number | null
}

export type ProgramCourse = {
  id: string
  title: string
  summary: string | null
  hours: number | null
  modules: { id: string; title: string; lessons: OutlineLesson[] }[]
  lessonCount: number
}

export type ProgramDetail = ProgramSummary & {
  description: string | null
  courses: ProgramCourse[]
  areas: string[]
  teachers: { slug: string; name: string; headline: string | null; photoUrl: string | null }[]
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

  const [{ data: links }, { data: areaLinks }, outline, teachers] = await Promise.all([
    supabase
      .from('program_courses')
      .select('position, courses ( id, title, summary, hours, status )')
      .eq('program_id', program.id)
      .order('position'),
    supabase
      .from('program_subject_areas')
      .select('subject_areas ( name )')
      .eq('program_id', program.id),
    supabase.rpc('public_program_outline', { p_program_id: program.id }),
    supabase.rpc('public_program_teachers', { p_program_id: program.id }),
  ])
  if (outline.error || teachers.error) fail('el programa')

  const modulesByCourse = new Map<string, ProgramCourse['modules']>()
  for (const row of outline.data ?? []) {
    const modules = modulesByCourse.get(row.course_id) ?? []
    let courseModule = modules.find((item) => item.id === row.module_id)
    if (!courseModule) {
      courseModule = { id: row.module_id, title: row.module_title, lessons: [] }
      modules.push(courseModule)
    }
    courseModule.lessons.push({
      title: row.lesson_title,
      type: row.lesson_type,
      durationSeconds: row.duration_seconds ?? null,
    })
    modulesByCourse.set(row.course_id, modules)
  }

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
      .map((course) => {
        const modules = modulesByCourse.get(course.id) ?? []
        return {
          id: course.id,
          title: course.title,
          summary: course.summary,
          hours: course.hours,
          modules,
          lessonCount: modules.reduce((sum, item) => sum + item.lessons.length, 0),
        }
      }),
    areas: (areaLinks ?? []).flatMap((link) =>
      link.subject_areas ? [link.subject_areas.name] : [],
    ),
    teachers: (teachers.data ?? []).map((row) => ({
      slug: row.slug,
      name: row.display_name,
      headline: row.headline,
      photoUrl: publicAssetUrl(row.photo_path),
    })),
  }
}
