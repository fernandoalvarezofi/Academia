'use client'

type WorkspaceErrorProps = { reset: () => void }

export function WorkspaceError({ reset }: WorkspaceErrorProps) {
  return (
    <div role="alert" className="flex flex-col items-start gap-4 rounded-lg border border-line bg-surface p-6">
      <p className="text-h4 text-fg">No pudimos completar la operación</p>
      <p className="max-w-prose text-body text-fg-secondary">
        Puede ser un problema de conexión o que no tengas permiso para esta acción. Volvé a intentarlo; si el problema sigue,
        comunicate con la administración.
      </p>
      <button
        type="button"
        onClick={reset}
        className="inline-flex min-h-11 items-center rounded-full bg-action px-5 text-label text-fg-on-action hover:bg-action-hover"
      >
        Reintentar
      </button>
    </div>
  )
}

export function WorkspaceLoading() {
  return (
    <div className="flex flex-col gap-4" aria-busy="true" aria-live="polite">
      <span className="sr-only">Cargando…</span>
      <div className="h-9 w-2/3 max-w-md animate-pulse rounded-md bg-subtle" />
      <div className="h-4 w-1/2 max-w-sm animate-pulse rounded-md bg-subtle" />
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="h-32 animate-pulse rounded-lg bg-subtle" />
        <div className="h-32 animate-pulse rounded-lg bg-subtle" />
      </div>
    </div>
  )
}
