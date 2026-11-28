import type { Metadata } from 'next'
import { Container } from '@/shared/ui/container'
import { PageIntro, PortalEmptyState } from '@/modules/portal/components/page-intro'
import { PostList } from '@/modules/portal/components/post-list'
import { listPublishedPosts } from '@/modules/portal/posts'

export const metadata: Metadata = { title: 'Investigaciones' }

export default async function ResearchPage() {
  const posts = await listPublishedPosts('research')

  return (
    <>
      <PageIntro eyebrow="Novedades" title="Investigaciones" description="Trabajos e investigaciones del equipo académico." />
      <Container className="py-12 sm:py-16">
        {posts.length === 0 ? (
          <PortalEmptyState title="Todavía no hay investigaciones publicadas." description="Las publicaciones aparecen acá cuando la academia las publica." />
        ) : (
          <PostList posts={posts} />
        )}
      </Container>
    </>
  )
}
