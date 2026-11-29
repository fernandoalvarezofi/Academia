'use client'

import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useRef, useState } from 'react'
import type { NavigationItem } from '../navigation'

const MENU_ID = 'menu-movil'
const menuButtonBase =
  'inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-label ring-1 ring-inset transition-colors duration-120 ease-standard'
const openButtonClasses = `${menuButtonBase} text-white ring-white/40 hover:bg-white/10 group-data-[scrolled=true]:text-fg group-data-[scrolled=true]:ring-line-strong group-data-[scrolled=true]:hover:bg-sunken`
const closeButtonClasses = `${menuButtonBase} text-fg ring-line-strong hover:bg-sunken`

export function SiteMobileMenu({ items }: { items: readonly NavigationItem[] }) {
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
        className="m-0 h-dvh max-h-none w-full max-w-none glass p-0 text-fg backdrop:bg-overlay"
      >
        <div className="flex h-14 items-center justify-end px-4 md:h-16 md:px-8">
          <button type="button" onClick={closeMenu} className={closeButtonClasses}>
            <X aria-hidden="true" size={18} strokeWidth={1.5} />
            Cerrar
          </button>
        </div>
        <nav aria-label="Principal" className="px-4 pt-6 md:px-8">
          <ul className="border-t border-line">
            {items.map((item) => (
              <li key={item.href} className="border-b border-line">
                <Link href={item.href} onClick={closeMenu} className="block py-5 text-h3">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </div>
  )
}
