# 0010 — Correo transaccional con Resend y mensajería interna

## Contexto

La propuesta pide mensajería entre alumno y docente con aviso por correo. Supabase Auth solo envía los correos de autenticación, así que hace falta un proveedor para los avisos de la plataforma. El usuario autorizó Resend el 28/11/2026.

## Decisión

- Mensajería interna en la base: `message_threads` (una conversación por alumno y curso), `messages` y `thread_reads`. Sin escritura directa: todo pasa por funciones (`start_course_thread`, `post_message`, `mark_thread_read`) que validan inscripción activa, rol docente del curso con 2FA o administrador con 2FA, y un límite de 30 mensajes por hora por persona.
- Correo con Resend mediante su API HTTP (`fetch`), sin SDK, para no sumar dependencias. Se activa solo con `EMAIL_API_KEY` y `EMAIL_FROM` configuradas; sin ellas la plataforma funciona igual y no envía correos.
- Los avisos de mensajes no incluyen el contenido, solo un enlace a la plataforma.
- Los destinatarios de los avisos de mensajes se buscan en el servidor con la clave secreta (`SUPABASE_SECRET_KEY`) y solo después de que `post_message` autorizó el envío. Así un alumno nunca puede obtener el correo de un docente desde el navegador. Es un uso de los previstos en `arquitectura.md` §5.
- Correos automáticos: aviso de mensaje nuevo, inscripción aprobada y certificado emitido. Se envían después de responder al usuario (`after`), y un fallo del proveedor no afecta la acción.

## Alternativas consideradas

- SDK de Resend: agrega una dependencia sin beneficio para tres plantillas simples.
- Función de la base que devuelva correos de destinatarios: expone correos de docentes a alumnos.
- SMTP de Supabase: limitado a correos de autenticación.

## Consecuencias

- Para que salgan los correos hay que crear la cuenta de Resend, verificar el dominio remitente y cargar `EMAIL_API_KEY`, `EMAIL_FROM` y `SUPABASE_SECRET_KEY` en Vercel.
- Sin dominio verificado, Resend solo entrega al correo de la cuenta dueña (útil para pruebas).
