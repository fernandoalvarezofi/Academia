import type { Metadata } from 'next'
import { Container } from '@/shared/ui/container'
import { PageIntro, PortalEmptyState } from '@/modules/portal/components/page-intro'
import { PostList } from '@/modules/portal/components/post-list'
import { listPublishedPosts } from '@/modules/portal/posts'

export const metadata: Metadata = { title: 'Noticias' }

export default async function NewsPage() {
  const posts = await listPublishedPosts('news')

  return (
    <>
      <PageIntro eyebrow="Novedades" title="Noticias" description="Novedades de la academia, actividades y lanzamientos." />
      <Container className="py-12 sm:py-16">
        {posts.length === 0 ? (
          <PortalEmptyState title="Todavía no hay noticias publicadas." description="Las publicaciones aparecen acá cuando la academia las publica." />
        ) : (
          <PostList posts={posts} />
        )}
      </Container>
    </>
  )
}
