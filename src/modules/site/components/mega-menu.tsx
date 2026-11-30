'use client'

import Link from 'next/link'
import { ChevronDown } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { MenuGroup } from '../navigation'

const CLOSE_DELAY_MS = 140

export function MegaMenu({ groups }: { groups: MenuGroup[] }) {
  const [openId, setOpenId] = useState<string | null>(null)
  const closeTimer = useRef<number | undefined>(undefined)
  const navRef = useRef<HTMLElement>(null)

  function cancelClose() {
    window.clearTimeout(closeTimer.current)
  }

  function scheduleClose() {
    cancelClose()
    closeTimer.current = window.setTimeout(() => setOpenId(null), CLOSE_DELAY_MS)
  }

  useEffect(() => {
    if (!openId) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setOpenId(null)
      navRef.current?.querySelector<HTMLButtonElement>(`[data-menu-trigger="${openId}"]`)?.focus()
    }
    function onPointerDown(event: PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) setOpenId(null)
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [openId])

  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  return (
    <nav
      ref={navRef}
      aria-label="Principal"
      className="hidden lg:block"
      onMouseLeave={scheduleClose}
      onMouseEnter={cancelClose}
    >
      <ul className="flex items-center gap-1">
        {groups.map((group) => {
          const isOpen = openId === group.id
          const panelId = `menu-${group.id}`
          return (
            <li key={group.id} onMouseEnter={() => setOpenId(group.id)}>
              <button
                type="button"
                data-menu-trigger={group.id}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : group.id)}
                className="inline-flex min-h-10 items-center gap-1 rounded-lg px-3 text-label text-white transition-colors duration-150 group-data-[scrolled=true]:text-fg hover:bg-white/10 group-data-[scrolled=true]:hover:bg-sunken aria-expanded:bg-white/12 group-data-[scrolled=true]:aria-expanded:bg-sunken"
              >
                {group.label}
                <ChevronDown
                  aria-hidden="true"
                  size={14}
                  strokeWidth={2}
                  className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
              <div
                id={panelId}
                hidden={!isOpen}
                className="absolute inset-x-0 top-full z-20 border-y border-white/10 bg-brand-900 text-white shadow-[0_24px_48px_-24px_rgb(0_0_0/0.45)] group-data-[scrolled=true]:border-line group-data-[scrolled=true]:bg-white group-data-[scrolled=true]:text-fg"
              >
                <div className="mx-auto grid w-full max-w-site gap-10 px-4 py-8 md:px-8 lg:grid-cols-12 lg:px-12">
                  <div className="lg:col-span-4">
                    <p className="font-mono text-overline tracking-widest text-white/60 uppercase group-data-[scrolled=true]:text-fg-muted">
                      {group.overline}
                    </p>
                    <p className="mt-3 max-w-xs text-h4 font-medium">{group.summary}</p>
                  </div>
                  <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
                    {group.links.map((link) => (
                      <li
                        key={link.href}
                        className="border-t border-white/15 group-data-[scrolled=true]:border-line"
                      >
                        <Link
                          href={link.href}
                          onClick={() => setOpenId(null)}
                          className="-mx-3 flex flex-col gap-1 rounded-lg px-3 py-4 transition-colors duration-150 hover:bg-white/8 group-data-[scrolled=true]:hover:bg-sunken"
                        >
                          <span className="text-label">{link.label}</span>
                          <span className="text-body-sm text-white/65 group-data-[scrolled=true]:text-fg-secondary">
                            {link.description}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
