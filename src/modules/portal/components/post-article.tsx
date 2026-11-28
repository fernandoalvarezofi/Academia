import { Container } from '@/shared/ui/container'
import { longDate, postKindLabels } from '../labels'
import type { PostDetail } from '../posts'

export function PostArticle({ post }: { post: PostDetail }) {
  const paragraphs = post.body.split(/\n{2,}/).map((paragraph) => paragraph.trim()).filter(Boolean)

  return (
    <article>
      <Container className="max-w-editorial py-14 sm:py-20">
        <p className="font-mono text-overline uppercase text-fg-accent">{postKindLabels[post.kind].plural}</p>
        <h1 className="mt-3 text-h1-mobile text-fg sm:text-h1">{post.title}</h1>
        <p className="mt-4 text-body-lg text-fg-secondary">{post.summary}</p>
        <p className="mt-6 text-caption text-fg-muted">
          {post.authorName}
          {post.publishedAt ? ` · ${longDate.format(new Date(post.publishedAt))}` : ''}
        </p>
        {post.coverUrl ? (
          // eslint-disable-next-line @next/next/no-img-element -- imagen del bucket público de Supabase
          <img src={post.coverUrl} alt={post.coverAlt ?? ''} className="mt-10 w-full rounded-xl border border-line object-cover" />
        ) : null}
        <div className="mt-10 flex flex-col gap-5 text-body-lg text-fg-secondary">
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </Container>
    </article>
  )
}
