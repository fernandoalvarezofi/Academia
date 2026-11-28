'use client'

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex min-h-11 items-center rounded-full bg-action px-5 text-label text-fg-on-action hover:bg-action-hover print:hidden"
    >
      Imprimir o guardar en PDF
    </button>
  )
}
