'use client'

import Link from 'next/link'
import { useActionState } from 'react'
import { FormMessage } from '@/shared/ui/form-message'
import { SubmitButton } from '@/shared/ui/submit-button'
import { TextField } from '@/shared/ui/text-field'
import {
  requestPasswordResetAction,
  resetPasswordAction,
  signInAction,
  signUpAction,
  startTotpEnrollmentAction,
  verifyTotpAction,
} from '../actions'
import { initialFormState, type TotpEnrollmentState } from '../form-state'

const PASSWORD_HINT = 'Al menos 12 caracteres, con mayúsculas, minúsculas y números.'

export function SignInForm({ next }: { next?: string }) {
  const [state, action] = useActionState(signInAction, initialFormState)

  return (
    <form action={action} className="flex flex-col gap-5" noValidate>
      {next ? <input type="hidden" name="next" value={next} /> : null}
      <FormMessage status={state.status} message={state.message} />
      <TextField
        label="Correo electrónico"
        name="email"
        type="email"
        autoComplete="email"
        required
        error={state.fieldErrors?.email}
      />
      <TextField
        label="Contraseña"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        error={state.fieldErrors?.password}
      />
      <div className="flex justify-end">
        <Link href="/recuperar" className="text-body-sm text-link hover:text-link-hover">
          Olvidé mi contraseña
        </Link>
      </div>
      <SubmitButton pendingLabel="Ingresando…">Ingresar</SubmitButton>
    </form>
  )
}

export function RecoverPasswordForm() {
  const [state, action] = useActionState(requestPasswordResetAction, initialFormState)

  if (state.status === 'success') return <FormMessage status="success" message={state.message} />

  return (
    <form action={action} className="flex flex-col gap-5" noValidate>
      <FormMessage status={state.status} message={state.message} />
      <TextField
        label="Correo electrónico"
        name="email"
        type="email"
        autoComplete="email"
        required
        error={state.fieldErrors?.email}
      />
      <SubmitButton pendingLabel="Enviando…">Enviar instrucciones</SubmitButton>
    </form>
  )
}

export function ResetPasswordForm() {
  const [state, action] = useActionState(resetPasswordAction, initialFormState)

  return (
    <form action={action} className="flex flex-col gap-5" noValidate>
      <FormMessage status={state.status} message={state.message} />
      <TextField
        label="Nueva contraseña"
        name="password"
        type="password"
        autoComplete="new-password"
        required
        hint={PASSWORD_HINT}
        error={state.fieldErrors?.password}
      />
      <TextField
        label="Repetí la contraseña"
        name="confirm"
        type="password"
        autoComplete="new-password"
        required
        error={state.fieldErrors?.confirm}
      />
      <SubmitButton pendingLabel="Guardando…">Guardar contraseña</SubmitButton>
    </form>
  )
}

export function SignUpForm() {
  const [state, action] = useActionState(signUpAction, initialFormState)

  if (state.status === 'success') return <FormMessage status="success" message={state.message} />

  return (
    <form action={action} className="flex flex-col gap-5" noValidate>
      <FormMessage status={state.status} message={state.message} />
      <TextField
        label="Nombre y apellido"
        name="fullName"
        autoComplete="name"
        required
        hint="Así va a figurar en tus certificados."
        error={state.fieldErrors?.fullName}
      />
      <TextField
        label="Correo electrónico"
        name="email"
        type="email"
        autoComplete="email"
        required
        error={state.fieldErrors?.email}
      />
      <TextField
        label="Contraseña"
        name="password"
        type="password"
        autoComplete="new-password"
        required
        hint={PASSWORD_HINT}
        error={state.fieldErrors?.password}
      />
      <div className="flex flex-col gap-1.5">
        <label className="flex items-start gap-3 text-body-sm text-fg-secondary">
          <input
            type="checkbox"
            name="privacy"
            required
            aria-invalid={state.fieldErrors?.privacy ? true : undefined}
            className="mt-0.5 size-4 accent-action"
          />
          <span>
            Acepto la{' '}
            <a href="/privacidad" target="_blank" rel="noopener" className="text-link underline underline-offset-2 hover:text-link-hover">
              política de privacidad
            </a>
            , los{' '}
            <a href="/terminos" target="_blank" rel="noopener" className="text-link underline underline-offset-2 hover:text-link-hover">
              términos de uso
            </a>{' '}
            y el tratamiento de mis datos personales.
          </span>
        </label>
        {state.fieldErrors?.privacy ? (
          <p className="text-body-sm text-status-danger-fg">{state.fieldErrors.privacy}</p>
        ) : null}
      </div>
      <SubmitButton pendingLabel="Creando cuenta…">Crear cuenta</SubmitButton>
    </form>
  )
}

const initialEnrollment: TotpEnrollmentState = { status: 'idle' }

export function TotpEnrollment({ next }: { next?: string }) {
  const [enrollment, startEnrollment] = useActionState(startTotpEnrollmentAction, initialEnrollment)
  const [verification, verify] = useActionState(verifyTotpAction, initialFormState)

  if (!enrollment.factorId || !enrollment.qrCode) {
    return (
      <form action={startEnrollment} className="flex flex-col gap-5">
        <FormMessage status={enrollment.status} message={enrollment.message} />
        <p className="text-body text-fg-secondary">
          Vas a necesitar una aplicación de autenticación en tu celular, como Google Authenticator,
          Microsoft Authenticator o similar.
        </p>
        <SubmitButton pendingLabel="Preparando…">Comenzar configuración</SubmitButton>
      </form>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <ol className="flex list-decimal flex-col gap-2 pl-5 text-body text-fg-secondary">
        <li>Abrí tu aplicación de autenticación y escaneá este código.</li>
        <li>Ingresá el código de 6 dígitos que te muestra la aplicación.</li>
      </ol>
      {/* eslint-disable-next-line @next/next/no-img-element -- el QR llega como data URL SVG generado por Supabase Auth */}
      <img
        src={enrollment.qrCode}
        alt="Código QR para configurar la autenticación en dos pasos"
        width={192}
        height={192}
        className="self-center rounded-md bg-white p-3"
      />
      {enrollment.secret ? (
        <p className="text-body-sm text-fg-muted">
          Si no podés escanearlo, ingresá esta clave en la aplicación:{' '}
          <code className="break-all font-mono text-code text-fg">{enrollment.secret}</code>
        </p>
      ) : null}
      <form action={verify} className="flex flex-col gap-5" noValidate>
        <input type="hidden" name="factorId" value={enrollment.factorId} />
        {next ? <input type="hidden" name="next" value={next} /> : null}
        <FormMessage status={verification.status} message={verification.message} />
        <TextField
          label="Código de verificación"
          name="code"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          required
          error={verification.fieldErrors?.code}
        />
        <SubmitButton pendingLabel="Verificando…">Activar autenticación en dos pasos</SubmitButton>
      </form>
    </div>
  )
}

export function TotpVerifyForm({ next }: { next?: string }) {
  const [state, action] = useActionState(verifyTotpAction, initialFormState)

  return (
    <form action={action} className="flex flex-col gap-5" noValidate>
      {next ? <input type="hidden" name="next" value={next} /> : null}
      <FormMessage status={state.status} message={state.message} />
      <TextField
        label="Código de tu aplicación de autenticación"
        name="code"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={6}
        required
        autoFocus
        error={state.fieldErrors?.code}
      />
      <SubmitButton pendingLabel="Verificando…">Verificar</SubmitButton>
    </form>
  )
}
