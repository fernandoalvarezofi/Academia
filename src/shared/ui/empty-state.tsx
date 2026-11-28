type EmptyStateProps = { title: string; description: string }

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="rounded-lg border border-dashed border-line-strong bg-surface px-6 py-10 text-center">
      <p className="text-h4 text-fg">{title}</p>
      <p className="mx-auto mt-2 max-w-prose text-body text-fg-secondary">{description}</p>
    </div>
  )
}
