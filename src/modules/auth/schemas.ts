import { z } from 'zod'

const email = z.email({ error: 'Ingresá un correo válido.' }).trim().toLowerCase().max(254)

const newPassword = z
  .string()
  .min(12, { error: 'Usá al menos 12 caracteres.' })
  .max(128, { error: 'Usá como máximo 128 caracteres.' })
  .regex(/[a-z]/, { error: 'Incluí al menos una minúscula.' })
  .regex(/[A-Z]/, { error: 'Incluí al menos una mayúscula.' })
  .regex(/[0-9]/, { error: 'Incluí al menos un número.' })

const optionalNext = z.string().max(500).optional()

export const signInSchema = z.object({
  email,
  password: z.string().min(1, { error: 'Ingresá tu contraseña.' }).max(128),
  next: optionalNext,
})

export const recoverSchema = z.object({ email })

export const resetPasswordSchema = z
  .object({ password: newPassword, confirm: z.string() })
  .refine((data) => data.password === data.confirm, {
    error: 'Las contraseñas no coinciden.',
    path: ['confirm'],
  })

export const signUpSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, { error: 'Ingresá tu nombre completo.' })
    .max(160, { error: 'Usá como máximo 160 caracteres.' }),
  email,
  password: newPassword,
  privacy: z.literal('on', { error: 'Tenés que aceptar la política de privacidad.' }),
})

export const totpCodeSchema = z.object({
  code: z
    .string()
    .trim()
    .regex(/^\d{6}$/, { error: 'Ingresá el código de 6 dígitos de tu aplicación.' }),
  factorId: z.uuid().optional(),
  next: optionalNext,
})
