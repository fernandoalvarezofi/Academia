'use client'

import './globals.css'

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="es">
      <body className="flex min-h-dvh items-center justify-center bg-canvas p-6">
        <div role="alert" className="flex max-w-md flex-col items-center gap-4 text-center">
          <h1 className="text-h3 text-fg">La plataforma no está disponible en este momento</h1>
          <p className="text-body text-fg-secondary">Volvé a intentarlo en unos minutos.</p>
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-11 items-center rounded-full bg-action px-5 text-label text-fg-on-action hover:bg-action-hover"
          >
            Reintentar
          </button>
        </div>
      </body>
    </html>
  )
}
