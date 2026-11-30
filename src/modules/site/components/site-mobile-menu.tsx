'use client'

import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useRef, useState } from 'react'
import type { MenuGroup, NavigationItem } from '../navigation'

const MENU_ID = 'menu-movil'
const menuButtonBase =
  'inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-label ring-1 ring-inset transition-colors duration-120 ease-standard'
const openButtonClasses = `${menuButtonBase} text-white ring-white/40 hover:bg-white/10 group-data-[scrolled=true]:text-fg group-data-[scrolled=true]:ring-line-strong group-data-[scrolled=true]:hover:bg-sunken`
const closeButtonClasses = `${menuButtonBase} text-fg ring-line-strong hover:bg-sunken`

type SiteMobileMenuProps = { groups: readonly MenuGroup[]; extraLinks: readonly NavigationItem[] }

export function SiteMobileMenu({ groups, extraLinks }: SiteMobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [isOpen, setIsOpen] = useState(false)

  function openMenu() {
    dialogRef.current?.showModal()
    setIsOpen(true)
  }

  function closeMenu() {
    dialogRef.current?.close()
  }

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={MENU_ID}
        onClick={openMenu}
        className={openButtonClasses}
      >
        <Menu aria-hidden="true" size={18} strokeWidth={1.5} />
        Menú
      </button>
      <dialog
        id={MENU_ID}
        ref={dialogRef}
        aria-label="Menú"
        onClose={() => setIsOpen(false)}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-canvas p-0 text-fg backdrop:bg-overlay open:flex open:flex-col"
      >
        <div className="flex h-14 items-center justify-end px-4 md:h-16 md:px-8">
          <button type="button" onClick={closeMenu} className={closeButtonClasses}>
            <X aria-hidden="true" size={18} strokeWidth={1.5} />
            Cerrar
          </button>
        </div>
        <nav
          aria-label="Principal"
          className="flex flex-col gap-8 overflow-y-auto px-4 pt-2 pb-10 md:px-8"
        >
          {groups.map((group) => (
            <section key={group.id} aria-labelledby={`movil-${group.id}`}>
              <h2
                id={`movil-${group.id}`}
                className="font-mono text-overline tracking-widest text-fg-muted uppercase"
              >
                {group.overline}
              </h2>
              <ul className="mt-2">
                {group.links.map((link) => (
                  <li key={link.href} className="border-b border-line">
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      className="flex flex-col gap-0.5 py-3"
                    >
                      <span className="text-body text-fg">{link.label}</span>
                      <span className="text-body-sm text-fg-secondary">{link.description}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <ul className="flex flex-col gap-3">
            {extraLinks.map((link, index) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={closeMenu}
                  className={`flex min-h-12 items-center justify-center rounded-full text-label ${index === extraLinks.length - 1 ? 'bg-action text-fg-on-action' : 'text-fg ring-1 ring-line-strong'}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </div>
  )
}
