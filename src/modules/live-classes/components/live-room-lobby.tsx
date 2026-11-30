'use client'

import { useState } from 'react'
import { Headphones, LogOut, Mic, MonitorUp, Video } from 'lucide-react'
import type { LiveStatus } from '../status'

type LiveRoomLobbyProps = {
  embedUrl: string
  lessonTitle: string
  moderator: boolean
  status: LiveStatus
  onJoin?: () => Promise<{ recorded: boolean }>
}

const checklist = [
  { icon: Video, text: 'Cámara conectada y con permiso del navegador' },
  { icon: Mic, text: 'Micrófono silenciado al entrar; activalo cuando hables' },
  { icon: Headphones, text: 'Auriculares para evitar eco' },
  { icon: MonitorUp, text: 'Navegador actualizado: Chrome, Edge, Firefox o Safari' },
]

const statusMessages: Record<LiveStatus, string> = {
  unscheduled: 'El horario de esta clase todavía no está confirmado.',
  upcoming: 'La clase todavía no empezó. Podés entrar antes para probar tu equipo.',
  soon: 'La clase está por comenzar.',
  live: 'La clase está en curso.',
  ended: 'El horario de esta clase ya pasó. Si el docente sigue en la sala, podés entrar igual.',
}

export function LiveRoomLobby({
  embedUrl,
  lessonTitle,
  moderator,
  status,
  onJoin,
}: LiveRoomLobbyProps) {
  const [joined, setJoined] = useState(false)
  const [attendanceFailed, setAttendanceFailed] = useState(false)

  const join = () => {
    setJoined(true)
    if (!onJoin) return
    onJoin()
      .then((result) => setAttendanceFailed(!result.recorded))
      .catch(() => setAttendanceFailed(true))
  }

  if (joined) {
    return (
      <div className="flex flex-col gap-3">
        {attendanceFailed ? (
          <p
            role="status"
            className="rounded-md bg-status-warning-bg px-3 py-2.5 text-body-sm text-status-warning-fg"
          >
            No pudimos registrar tu asistencia automáticamente. Avisale al docente para que la
            confirme.
          </p>
        ) : null}
        <div className="h-[75dvh] min-h-[28rem] overflow-hidden rounded-2xl bg-ink-900 shadow-raised">
          <iframe
            src={embedUrl}
            title={`Aula virtual: ${lessonTitle}`}
            allow="camera; microphone; display-capture; fullscreen; autoplay; clipboard-write"
            allowFullScreen
            referrerPolicy="no-referrer"
            className="size-full border-0"
          />
        </div>
        <button
          type="button"
          onClick={() => setJoined(false)}
          className="inline-flex min-h-11 items-center gap-2 self-end rounded-full px-5 text-label text-fg ring-1 ring-line-strong ring-inset hover:bg-raised"
        >
          <LogOut aria-hidden="true" className="size-4" />
          Salir del aula
        </button>
      </div>
    )
  }

  return (
    <div className="grid gap-6 rounded-2xl bg-sunken p-6 sm:p-8 lg:grid-cols-[1fr_20rem]">
      <div className="flex flex-col gap-5">
        <p className="text-body-lg text-fg">{statusMessages[status]}</p>
        <ul className="flex flex-col gap-3">
          {checklist.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3 text-body text-fg-secondary">
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-raised text-fg-accent ring-1 ring-line">
                <Icon aria-hidden="true" className="size-4" />
              </span>
              {text}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col justify-center gap-3 rounded-xl surface-dark p-6 text-fg">
        <p className="text-h4">{moderator ? 'Vas a moderar la clase' : 'Tu lugar está listo'}</p>
        <p className="text-body-sm text-fg-secondary">
          {moderator
            ? 'Podés silenciar participantes, compartir pantalla y cerrar la sala.'
            : 'Vas a ver una pantalla previa para elegir cámara y micrófono.'}
        </p>
        <button
          type="button"
          onClick={join}
          className="mt-2 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-action px-6 text-label text-fg-on-action hover:bg-action-hover"
        >
          <Video aria-hidden="true" className="size-4" />
          Entrar a la clase
        </button>
      </div>
    </div>
  )
}
