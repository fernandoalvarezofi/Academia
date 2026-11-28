import 'server-only'
import { getServerEnv } from '@/shared/config/server-env'
import { getSiteUrl } from '@/shared/config/site-url'

export type EmailMessage = {
  to: string[]
  subject: string
  heading: string
  paragraphs: string[]
  action?: { label: string; path: string }
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char] ?? char)
}

function renderHtml(message: EmailMessage, actionUrl: string | null): string {
  const paragraphs = message.paragraphs.map((text) => `<p style="margin:0 0 16px;line-height:1.6;color:#333">${escapeHtml(text)}</p>`).join('')
  const button = actionUrl
    ? `<p style="margin:24px 0"><a href="${escapeHtml(actionUrl)}" style="background:#1a56db;color:#fff;padding:12px 20px;border-radius:999px;text-decoration:none;font-weight:600">${escapeHtml(message.action?.label ?? '')}</a></p>`
    : ''
  return `<!doctype html><html lang="es"><body style="margin:0;background:#f5f6f8;font-family:system-ui,-apple-system,Segoe UI,sans-serif"><div style="max-width:560px;margin:0 auto;padding:32px 24px"><p style="margin:0 0 24px;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#666">Academia de Ciberseguridad</p><div style="background:#fff;border-radius:12px;padding:28px 24px"><h1 style="margin:0 0 16px;font-size:20px;color:#111">${escapeHtml(message.heading)}</h1>${paragraphs}${button}</div><p style="margin:24px 0 0;font-size:12px;color:#888">Recibís este correo por tu actividad en la plataforma. No respondas a este mensaje.</p></div></body></html>`
}

function renderText(message: EmailMessage, actionUrl: string | null): string {
  return [message.heading, '', ...message.paragraphs, ...(actionUrl ? ['', `${message.action?.label}: ${actionUrl}`] : [])].join('\n')
}

export function isEmailConfigured(): boolean {
  const env = getServerEnv()
  return Boolean(env.EMAIL_API_KEY && env.EMAIL_FROM)
}

export async function sendEmail(message: EmailMessage): Promise<void> {
  const env = getServerEnv()
  if (!env.EMAIL_API_KEY || !env.EMAIL_FROM || message.to.length === 0) return

  const actionUrl = message.action ? new URL(message.action.path, getSiteUrl()).toString() : null
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.EMAIL_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.EMAIL_FROM,
      to: message.to,
      subject: message.subject,
      html: renderHtml(message, actionUrl),
      text: renderText(message, actionUrl),
    }),
    signal: AbortSignal.timeout(8000),
  })
  if (!response.ok) throw new Error(`El proveedor de correo respondió ${response.status}.`)
}

export async function notifyByEmail(message: EmailMessage): Promise<void> {
  try {
    await sendEmail(message)
  } catch (error) {
    console.error('No se pudo enviar la notificación por correo:', error instanceof Error ? error.message : error)
  }
}
