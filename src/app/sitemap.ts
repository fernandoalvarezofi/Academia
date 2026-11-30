import type { MetadataRoute } from 'next'
import { getSiteUrl } from '@/shared/config/site-url'
import { listPublicTeachers } from '@/modules/portal/institutional'
import { postKindLabels } from '@/modules/portal/labels'
import { listPublishedPosts } from '@/modules/portal/posts'
import { listPublishedPrograms } from '@/modules/portal/services'

export const revalidate = 3600

const staticPaths = [
  '/',
  '/programas',
  '/inscripciones',
  '/preguntas-frecuentes',
  '/contacto',
  '/docentes',
  '/autoridades',
  '/convenios-y-certificaciones',
  '/noticias',
  '/investigaciones',
  '/certificados',
  '/privacidad',
  '/terminos',
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = getSiteUrl()
  const url = (path: string) => new URL(path, site).toString()
  const [programs, teachers, news, research] = await Promise.all([
    listPublishedPrograms(),
    listPublicTeachers(),
    listPublishedPosts('news', 500),
    listPublishedPosts('research', 500),
  ])

  return [
    ...staticPaths.map((path) => ({ url: url(path) })),
    ...programs.map((program) => ({ url: url(`/programas/${program.slug}`) })),
    ...teachers.map((teacher) => ({ url: url(`/docentes/${teacher.slug}`) })),
    ...[...news, ...research].map((post) => ({
      url: url(`${postKindLabels[post.kind].path}/${post.slug}`),
      lastModified: post.publishedAt || undefined,
    })),
  ]
}
