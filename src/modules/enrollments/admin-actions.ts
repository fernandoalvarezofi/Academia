'use server'

import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { assertRole } from '@/shared/auth/session'
import { createSupabaseServerClient } from '@/shared/supabase/server'

const approveSchema = z.object({ requestId: z.uuid() })
const rejectSchema = z.object({ requestId: z.uuid(), note: z.string().trim().max(1000).optional() })

export async function approveRequestAction(formData: FormData): Promise<void> {
  const parsed = approveSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return
  await assertRole(['admin'])
  const supabase = await createSupabaseServerClient()
  await supabase.rpc('admin_approve_enrollment_request', { p_request_id: parsed.data.requestId })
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
