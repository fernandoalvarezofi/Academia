'use server'

import { revalidatePath } from 'next/cache'
import { after } from 'next/server'
import { z } from 'zod'
import { assertRole } from '@/shared/auth/session'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import { notifyByEmail } from '@/shared/email/send'

const approveSchema = z.object({ requestId: z.uuid() })
const rejectSchema = z.object({ requestId: z.uuid(), note: z.string().trim().max(1000).optional() })

export async function approveRequestAction(formData: FormData): Promise<void> {
  const parsed = approveSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return
  await assertRole(['admin'])
  const supabase = await createSupabaseServerClient()
  const { error } = await supabase.rpc('admin_approve_enrollment_request', { p_request_id: parsed.data.requestId })
  if (error) throw new Error('No se pudo aprobar la solicitud.')
  const { data: request } = await supabase
    .from('enrollment_requests')
    .select('profiles!enrollment_requests_student_id_fkey ( email ), courses ( title ), programs ( title )')
    .eq('id', parsed.data.requestId)
    .maybeSingle()
  const email = request?.profiles?.email
  const title = request?.programs?.title ?? request?.courses?.title
  if (email && title) {
    after(() =>
      notifyByEmail({
        to: [email],
        subject: `Tu inscripción a ${title} fue aprobada`,
        heading: 'Tu inscripción fue aprobada',
        paragraphs: [`La academia aprobó tu solicitud de inscripción a “${title}”. Ya podés empezar a cursar desde el campus.`],
        action: { label: 'Ir al campus', path: '/campus' },
      }),
    )
  }
  revalidatePath('/admin/solicitudes')
  revalidatePath('/admin')
}

export async function rejectRequestAction(formData: FormData): Promise<void> {
  const parsed = rejectSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return
  await assertRole(['admin'])
  const supabase = await createSupabaseServerClient()
  await supabase.rpc('admin_reject_enrollment_request', {
    p_request_id: parsed.data.requestId,
    p_note: parsed.data.note || undefined,
  })
  revalidatePath('/admin/solicitudes')
  revalidatePath('/admin')
}
