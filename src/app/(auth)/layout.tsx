import Link from 'next/link'
import type { ReactNode } from 'react'
import { BrandName } from '@/modules/site/components/brand-name'

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-canvas">
      <header className="border-b border-line-subtle">
        <div className="mx-auto flex h-16 w-full max-w-site items-center px-4 sm:px-6">
          <Link href="/" aria-label="Ir al inicio">
            <BrandName />
          </Link>
        </div>
      </header>
      <main id="contenido" className="flex flex-1 items-center justify-center px-4 py-12">
        {children}
      </main>
    </div>
  )
}
