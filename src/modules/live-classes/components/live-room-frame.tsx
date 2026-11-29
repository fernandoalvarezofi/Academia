import Link from 'next/link'
import type { Route } from 'next'
import type { LiveRoom } from '../room'

const scheduleFormat = new Intl.DateTimeFormat('es-AR', { dateStyle: 'full', timeStyle: 'short' })

type LiveRoomFrameProps = { room: LiveRoom; backHref: Route; backLabel: string }

export function LiveRoomFrame({ room, backHref, backLabel }: LiveRoomFrameProps) {
  return (
    <section aria-labelledby="aula-titulo" className="flex flex-col gap-5">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link href={backHref} className="text-body-sm text-link hover:text-link-hover">
            ← {backLabel}
          </Link>
          <p className="mt-3 font-mono text-overline text-fg-accent uppercase">
            Aula virtual · {room.courseTitle}
          </p>
          <h1 id="aula-titulo" className="mt-1 text-h2-mobile text-fg sm:text-h2">
            {room.lessonTitle}
          </h1>
          {room.scheduledAt ? (
            <p className="mt-1 text-body-sm text-fg-secondary">
              {scheduleFormat.format(new Date(room.scheduledAt))}
            </p>
          ) : null}
        </div>
        <p className="max-w-sm text-body-sm text-fg-secondary">
          {room.moderator
            ? 'Entrás como moderador: podés silenciar participantes, compartir pantalla y cerrar la sala.'
            : 'Al entrar, tu navegador te va a pedir permiso para usar la cámara y el micrófono.'}
        </p>
      </header>
      <div className="h-[75dvh] min-h-[28rem] overflow-hidden rounded-2xl bg-ink-900 shadow-raised">
        <iframe
          src={room.embedUrl}
          title={`Aula virtual: ${room.lessonTitle}`}
          allow="camera; microphone; display-capture; fullscreen; autoplay; clipboard-write"
          allowFullScreen
          referrerPolicy="no-referrer"
          className="size-full border-0"
        />
      </div>
    </section>
  )
}
