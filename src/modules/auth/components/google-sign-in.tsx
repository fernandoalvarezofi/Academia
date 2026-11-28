import { signInWithGoogleAction } from '../actions'

export function GoogleSignIn({ next, label }: { next?: string; label: string }) {
  return (
    <form action={signInWithGoogleAction} className="flex flex-col gap-4">
      {next ? <input type="hidden" name="next" value={next} /> : null}
      <button
        type="submit"
        className="inline-flex min-h-11 items-center justify-center gap-3 rounded-full px-5 text-label text-fg ring-1 ring-line-strong ring-inset transition-colors duration-120 hover:bg-raised"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4">
          <path fill="currentColor" d="M21.35 11.1H12v2.98h5.35c-.23 1.4-1.66 4.1-5.35 4.1-3.22 0-5.85-2.67-5.85-5.96S8.78 6.26 12 6.26c1.83 0 3.06.78 3.76 1.45l2.57-2.47C16.68 3.7 14.55 2.75 12 2.75 6.9 2.75 2.75 6.9 2.75 12S6.9 21.25 12 21.25c5.34 0 8.88-3.75 8.88-9.04 0-.6-.07-1.06-.15-1.11Z" />
        </svg>
        {label}
      </button>
      <div className="flex items-center gap-3 text-caption text-fg-muted">
        <span className="h-px flex-1 bg-line" />
        o con tu correo
        <span className="h-px flex-1 bg-line" />
      </div>
    </form>
  )
}
