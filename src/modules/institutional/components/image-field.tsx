'use client'

import { useState, useTransition } from 'react'
import { createSupabaseBrowserClient } from '@/shared/supabase/browser'

const MAX_BYTES = 5 * 1024 * 1024
const ACCEPTED = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' } as const

type ImageFieldProps = {
  name: string
  label: string
  folder: string
  altName?: string
  defaultPath?: string | null
  defaultAlt?: string | null
  previewUrl?: string | null
  publicBaseUrl: string
  error?: string
}

export function ImageField({
  name,
  label,
  folder,
  altName,
  defaultPath,
  defaultAlt,
  previewUrl,
  publicBaseUrl,
  error,
}: ImageFieldProps) {
  const [path, setPath] = useState(defaultPath ?? '')
  const [preview, setPreview] = useState(previewUrl ?? null)
  const [message, setMessage] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()

  function upload(file: File) {
    const extension = ACCEPTED[file.type as keyof typeof ACCEPTED]
    if (!extension) return setMessage('Usá una imagen PNG, JPG o WEBP.')
    if (file.size > MAX_BYTES) return setMessage('La imagen supera los 5 MB.')

    startTransition(async () => {
      setMessage(null)
      const objectPath = `${folder}/${crypto.randomUUID()}.${extension}`
      const { error: uploadError } = await createSupabaseBrowserClient()
        .storage.from('public-assets')
        .upload(objectPath, file, { contentType: file.type, upsert: false })
      if (uploadError) return setMessage('No se pudo subir la imagen. Volvé a intentarlo.')
      setPath(objectPath)
      setPreview(`${publicBaseUrl}/${objectPath}`)
    })
  }

  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-1 text-label text-fg">{label}</legend>
      <input type="hidden" name={name} value={path} />
      <div className="flex flex-wrap items-center gap-4">
        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element -- vista previa de una imagen recién subida a Storage
          <img
            src={preview}
            alt=""
            className="size-20 rounded-md border border-line object-cover"
          />
        ) : (
          <div className="flex size-20 items-center justify-center rounded-md border border-dashed border-line-strong text-caption text-fg-muted">
            Sin imagen
          </div>
        )}
        <div className="flex flex-col gap-2">
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            aria-label={`Subir ${label.toLowerCase()}`}
            disabled={pending}
            onChange={(event) => {
              const file = event.target.files?.[0]
              if (file) upload(file)
            }}
            className="text-body-sm"
          />
          {path ? (
            <button
              type="button"
              onClick={() => {
                setPath('')
                setPreview(null)
              }}
              className="self-start text-body-sm text-link hover:text-link-hover"
            >
              Quitar imagen
            </button>
          ) : null}
        </div>
      </div>
      <p role="status" className="text-caption text-fg-muted">
        {pending ? 'Subiendo…' : (message ?? 'PNG, JPG o WEBP de hasta 5 MB.')}
      </p>
      {altName ? (
        <label className="flex flex-col gap-1.5 text-label text-fg">
          Descripción de la imagen
          <input
            name={altName}
            maxLength={300}
            defaultValue={defaultAlt ?? ''}
            className="min-h-11 rounded-md border border-line-control bg-sunken px-3 text-body text-fg focus-visible:border-focus focus-visible:outline-none"
          />
        </label>
      ) : null}
      {error ? <p className="text-body-sm text-status-danger-fg">{error}</p> : null}
    </fieldset>
  )
}
