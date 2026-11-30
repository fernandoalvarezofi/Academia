import Link from 'next/link'
import type { Route } from 'next'
import { academyDateTime } from '@/shared/time/academy-time'
import type { LiveRoom } from '../room'
import { liveStatus } from '../status'
import { LiveRoomLobby } from './live-room-lobby'
import { LiveStatusBadge } from './live-status-badge'

type LiveRoomFrameProps = {
  room: LiveRoom
  backHref: Route
  backLabel: string
  onJoin?: () => Promise<{ recorded: boolean }>
}

export function LiveRoomFrame({ room, backHref, backLabel, onJoin }: LiveRoomFrameProps) {
  const status = liveStatus(room.scheduledAt, new Date())
  return (
    <section aria-labelledby="aula-titulo" className="flex flex-col gap-6">
      <header>
        <Link href={backHref} className="text-body-sm text-link hover:text-link-hover">
          ← {backLabel}
        </Link>
        <p className="mt-3 font-mono text-overline text-fg-accent uppercase">
          Aula virtual · {room.courseTitle}
        </p>
        <h1 id="aula-titulo" className="mt-1 text-h2-mobile text-fg sm:text-h2">
          {room.lessonTitle}
        </h1>
        <p className="mt-2 flex flex-wrap items-center gap-3 text-body-sm text-fg-secondary">
          <LiveStatusBadge status={status} />
          {room.scheduledAt ? academyDateTime.format(new Date(room.scheduledAt)) : null}
        </p>
      </header>
      <LiveRoomLobby
        embedUrl={room.embedUrl}
        lessonTitle={room.lessonTitle}
        moderator={room.moderator}
        status={status}
        onJoin={onJoin}
      />
    </section>
  )
}
