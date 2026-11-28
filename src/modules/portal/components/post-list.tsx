import Link from 'next/link'
import type { Route } from 'next'
import { longDate, postKindLabels } from '../labels'
import type { PostSummary } from '../posts'

export function PostList({ posts }: { posts: PostSummary[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link
            href={`${postKindLabels[post.kind].path}/${post.slug}` as Route}
            className="group grid gap-2 py-6 sm:grid-cols-[12rem_1fr] sm:gap-8"
          >
            <span className="font-mono text-caption text-fg-muted">
              {post.publishedAt ? longDate.format(new Date(post.publishedAt)) : ''}
            </span>
            <span>
              <span className="block text-h3 text-fg group-hover:text-fg-accent">{post.title}</span>
              <span className="mt-2 block text-body text-fg-secondary">{post.summary}</span>
              <span className="mt-3 block text-caption text-fg-muted">{post.authorName}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
