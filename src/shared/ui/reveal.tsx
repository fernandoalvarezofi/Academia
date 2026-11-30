'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

type RevealState = 'idle' | 'hidden' | 'visible'

export function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<RevealState>('idle')

  useEffect(() => {
    const element = ref.current
    if (!element || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setState('visible')
          observer.disconnect()
        } else {
          setState((current) => (current === 'idle' ? 'hidden' : current))
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} data-reveal={state === 'idle' ? undefined : state}>
      {children}
    </div>
  )
}
