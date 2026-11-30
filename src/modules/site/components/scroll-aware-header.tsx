'use client'

import { useEffect, useState, type ReactNode } from 'react'

export function ScrollAwareHeader({
  children,
  className,
}: {
  children: ReactNode
  className: string
}) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <header data-scrolled={scrolled} className={`group ${className}`}>
      {children}
    </header>
  )
}
