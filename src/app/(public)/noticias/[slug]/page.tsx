import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PostArticle } from '@/modules/portal/components/post-article'
import { getPublishedPost } from '@/modules/portal/posts'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPublishedPost('news', slug)
  return post ? { title: post.title, description: post.summary } : { title: 'Publicación no encontrada' }
}

export default async function NewsPostPage({ params }: Props) {
  const { slug } = await params
  const post = await getPublishedPost('news', slug)
  if (!post) notFound()
  return <PostArticle post={post} />
}
