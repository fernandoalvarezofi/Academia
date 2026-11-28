import { signOutAction } from '../actions'

export function SignOutButton() {
  return (
    <form action={signOutAction}>
      <button
        type="submit"
        className="min-h-10 rounded-full px-4 text-label text-fg-secondary ring-1 ring-line ring-inset transition-colors duration-120 hover:bg-raised hover:text-fg"
      >
        Cerrar sesión
      </button>
    </form>
  )
}
