import 'server-only'
import { createSupabasePublicClient, publicAssetUrl } from '@/shared/supabase/public'
import type { PostKind } from './labels'

export type PostSummary = {
  slug: string
  kind: PostKind
  title: string
  summary: string
  authorName: string
  publishedAt: string
  coverUrl: string | null
  coverAlt: string | null
}

export type PostDetail = PostSummary & { body: string }

const SUMMARY_COLUMNS = 'slug, kind, title, summary, author_name, published_at, cover_path, cover_alt'

type PostRow = {
  slug: string
  kind: PostKind
  title: string
  summary: string
  author_name: string
  published_at: string | null
  cover_path: string | null
  cover_alt: string | null
}

function toSummary(row: PostRow): PostSummary {
  return {
    slug: row.slug,
    kind: row.kind,
    title: row.title,
    summary: row.summary,
    authorName: row.author_name,
    publishedAt: row.published_at ?? '',
    coverUrl: publicAssetUrl(row.cover_path),
    coverAlt: row.cover_alt,
  }
}

export async function listPublishedPosts(kind: PostKind, limit = 24): Promise<PostSummary[]> {
  const supabase = createSupabasePublicClient()
  const { data, error } = await supabase
    .from('posts')
    .select(SUMMARY_COLUMNS)
    .eq('kind', kind)
    .eq('status', 'published')
    .order('published_at', { ascending: false })
    .limit(limit)
  if (error) throw new Error('No se pudieron cargar las publicaciones.')
  return (data ?? []).map(toSummary)
}

export async function getPublishedPost(kind: PostKind, slug: string): Promise<PostDetail | null> {
  const supabase = createSupabasePublicClient()
  const { data, error } = await supabase
    .from('posts')
    .select(`${SUMMARY_COLUMNS}, body`)
    .eq('kind', kind)
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle()
  if (error) throw new Error('No se pudo cargar la publicación.')
  return data ? { ...toSummary(data), body: data.body } : null
}
