'use server'

import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { assertRole } from '@/shared/auth/session'
import { createSupabaseServerClient } from '@/shared/supabase/server'

const roleSchema = z.object({ userId: z.uuid(), role: z.enum(['admin', 'teacher', 'student']) })
const activeSchema = z.object({ userId: z.uuid(), active: z.enum(['true', 'false']) })

export async function setUserRoleAction(formData: FormData): Promise<void> {
  const parsed = roleSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return
  await assertRole(['admin'])
  const supabase = await createSupabaseServerClient()
  await supabase.rpc('admin_set_user_role', { p_user_id: parsed.data.userId, p_role: parsed.data.role })
  revalidatePath('/admin/usuarios')
}

export async function setUserActiveAction(formData: FormData): Promise<void> {
  const parsed = activeSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return
  await assertRole(['admin'])
  const supabase = await createSupabaseServerClient()
  await supabase.rpc('admin_set_user_active', {
    p_user_id: parsed.data.userId,
    p_active: parsed.data.active === 'true',
  })
  revalidatePath('/admin/usuarios')
}
