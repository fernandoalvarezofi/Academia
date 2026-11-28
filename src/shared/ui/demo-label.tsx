export const DEMO_CAPTION = 'Vista de la plataforma con datos de demostración.'

export function DemoBadge({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-status-warning-bg px-3 py-1 font-mono text-overline whitespace-nowrap text-status-warning-fg uppercase ${className}`}
    >
      Datos de demostración
    </span>
  )
}
