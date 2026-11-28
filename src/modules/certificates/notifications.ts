import 'server-only'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import { notifyByEmail } from '@/shared/email/send'

export async function findOwnCertificate(courseId: string, studentId: string) {
  const supabase = await createSupabaseServerClient()
  const { data } = await supabase
    .from('certificates')
    .select('code, course_title')
    .eq('course_id', courseId)
    .eq('student_id', studentId)
    .maybeSingle()
  return data
}

export async function notifyCertificateIssued(email: string, certificate: { code: string; course_title: string }): Promise<void> {
  await notifyByEmail({
    to: [email],
    subject: `Tu certificado de ${certificate.course_title}`,
    heading: '¡Felicitaciones! Aprobaste el curso',
    paragraphs: [
      `Completaste “${certificate.course_title}” y ya tenés tu certificado.`,
      `Código de validación: ${certificate.code}. Cualquier persona puede verificarlo en la página de validación de la academia.`,
    ],
    action: { label: 'Ver mi certificado', path: `/certificados/${certificate.code}` },
  })
}
