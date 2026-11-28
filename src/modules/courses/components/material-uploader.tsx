'use client'

import { useState, useTransition } from 'react'
import { createSupabaseBrowserClient } from '@/shared/supabase/browser'
import { addMaterialAction } from '../actions'

const MAX_BYTES = 100 * 1024 * 1024

function safeFileName(name: string): string {
  return name.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zA-Z0-9._-]+/g, '-').slice(-120)
}

export function MaterialUploader({ courseId, lessonId }: { courseId: string; lessonId: string }) {
  const [message, setMessage] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()

  function upload(form: HTMLFormElement) {
    const data = new FormData(form)
    const file = data.get('file')
    if (!(file instanceof File) || file.size === 0) return setMessage('Elegí un archivo.')
    if (file.size > MAX_BYTES) return setMessage('El archivo supera los 100 MB.')

    startTransition(async () => {
      setMessage(null)
      const path = `courses/${courseId}/${lessonId}/${crypto.randomUUID()}-${safeFileName(file.name)}`
      const { error } = await createSupabaseBrowserClient().storage.from('course-materials').upload(path, file, {
        contentType: file.type,
        upsert: false,
      })
      if (error) return setMessage('No se pudo subir el archivo. Verificá el tipo de archivo y tus permisos.')

      const payload = new FormData()
      payload.set('courseId', courseId)
      payload.set('lessonId', lessonId)
      payload.set('kind', 'file')
      payload.set('title', String(data.get('title') || file.name).slice(0, 200))
      payload.set('storagePath', path)
      payload.set('mimeType', file.type)
      payload.set('sizeBytes', String(file.size))
      const result = await addMaterialAction(payload)
      setMessage(result.ok ? 'Material agregado.' : 'El archivo se subió pero no se pudo registrar.')
      if (result.ok) form.reset()
    })
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        upload(event.currentTarget)
      }}
      className="flex flex-wrap items-center gap-2"
    >
      <input name="title" maxLength={200} placeholder="Título del material" aria-label="Título del material" className="min-h-9 rounded-md border border-line-control bg-surface px-2 text-body-sm" />
      <input name="file" type="file" aria-label="Archivo del material" className="text-body-sm" />
      <button type="submit" disabled={pending} className="min-h-9 rounded-full px-3 text-label ring-1 ring-line ring-inset hover:bg-raised disabled:opacity-60">
        {pending ? 'Subiendo…' : 'Subir material'}
      </button>
      {message ? <p role="status" className="w-full text-caption text-fg-secondary">{message}</p> : null}
    </form>
  )
}
