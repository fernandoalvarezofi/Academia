import type { Route } from 'next'
import { ButtonLink } from './button-link'

type NotFoundMessageProps = { backHref: Route; backLabel: string }

export function NotFoundMessage({ backHref, backLabel }: NotFoundMessageProps) {
  return (
    <div className="flex flex-col items-center gap-5 py-20 text-center sm:py-28">
      <p className="font-mono text-overline text-fg-accent uppercase">Error 404</p>
      <h1 className="max-w-xl text-h1-mobile text-fg sm:text-h1">No encontramos esta página</h1>
      <p className="max-w-prose text-body-lg text-fg-secondary">
        Puede que el enlace esté mal escrito, que el contenido ya no esté publicado o que no tengas
        acceso a él.
      </p>
      <ButtonLink href={backHref} variant="primary">
        {backLabel}
      </ButtonLink>
    </div>
  )
}
