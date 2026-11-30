'use client'

import { useEffect } from 'react'

export function SpotlightTracker() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const move = (event: PointerEvent) => {
      const target = (event.target as Element | null)?.closest<HTMLElement>('[data-spotlight]')
      if (!target) return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const box = target.getBoundingClientRect()
        target.style.setProperty('--spot-x', `${event.clientX - box.left}px`)
        target.style.setProperty('--spot-y', `${event.clientY - box.top}px`)
      })
    }
    document.addEventListener('pointermove', move, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('pointermove', move)
    }
  }, [])

  return null
}
