type PersonCardProps = { name: string; role: string | null; bio: string | null; photoUrl: string | null; photoAlt?: string | null }

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

export function PersonCard({ name, role, bio, photoUrl, photoAlt }: PersonCardProps) {
  return (
    <article className="flex h-full flex-col gap-4 rounded-xl border border-line bg-raised p-6">
      {photoUrl ? (
        // eslint-disable-next-line @next/next/no-img-element -- imágenes del bucket público de Supabase, ya optimizadas al subir
        <img src={photoUrl} alt={photoAlt ?? name} width={72} height={72} className="size-18 rounded-full object-cover" />
      ) : (
        <span aria-hidden="true" className="flex size-18 items-center justify-center rounded-full border border-line-strong font-mono text-h4 text-fg-secondary">
          {initials(name)}
        </span>
      )}
      <div>
        <h2 className="text-h4 text-fg">{name}</h2>
        {role ? <p className="mt-1 text-body-sm text-fg-accent">{role}</p> : null}
      </div>
      {bio ? <p className="text-body-sm text-fg-secondary">{bio}</p> : null}
    </article>
  )
}
