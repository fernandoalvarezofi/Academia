import type { MetadataRoute } from 'next'
import { getSiteUrl } from '@/shared/config/site-url'
import { postKindLabels } from '@/modules/portal/labels'
import { listPublishedPosts } from '@/modules/portal/posts'
import { listPublishedPrograms } from '@/modules/portal/services'

export const revalidate = 3600

const staticPaths = [
  '/',
  '/programas',
  '/inscripciones',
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
  const [programs, news, research] = await Promise.all([
    listPublishedPrograms(),
    listPublishedPosts('news', 500),
    listPublishedPosts('research', 500),
  ])

  return [
    ...staticPaths.map((path) => ({ url: url(path) })),
    ...programs.map((program) => ({ url: url(`/programas/${program.slug}`) })),
    ...[...news, ...research].map((post) => ({
      url: url(`${postKindLabels[post.kind].path}/${post.slug}`),
      lastModified: post.publishedAt || undefined,
    })),
  ]
}
