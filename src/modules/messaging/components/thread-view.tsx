import type { ThreadDetail } from '../services'
import { ReplyForm } from './reply-form'

const dateFormat = new Intl.DateTimeFormat('es-AR', { dateStyle: 'medium', timeStyle: 'short' })

export function ThreadView({ thread, canReply, placeholder }: { thread: ThreadDetail; canReply: boolean; placeholder: string }) {
  return (
    <div className="flex flex-col gap-6">
      {thread.messages.length === 0 ? (
        <p className="rounded-lg border border-dashed border-line-strong px-5 py-8 text-center text-body text-fg-secondary">
          Todavía no hay mensajes. Escribí tu consulta y el equipo docente del curso la va a responder por acá.
        </p>
      ) : (
        <ol className="flex flex-col gap-4" aria-label="Mensajes">
          {thread.messages.map((message) => (
            <li key={message.id} className={`flex flex-col gap-1 ${message.own ? 'items-end' : 'items-start'}`}>
              <div
                className={`max-w-[85%] rounded-xl px-4 py-3 text-body whitespace-pre-line ${
                  message.own ? 'bg-action text-fg-on-action' : 'border border-line bg-surface text-fg'
                }`}
              >
                {message.body}
              </div>
              <p className="text-caption text-fg-muted">
                {message.authorLabel} · {dateFormat.format(new Date(message.createdAt))}
              </p>
            </li>
          ))}
        </ol>
      )}
      {canReply ? (
        <div className="rounded-lg border border-line bg-surface p-4">
          <ReplyForm threadId={thread.id} placeholder={placeholder} />
        </div>
      ) : null}
    </div>
  )
}
