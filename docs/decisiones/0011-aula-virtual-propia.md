# 0011 — Aula virtual propia con Jitsi Meet autoalojado

## Contexto

La propuesta (§12) excluía la transmisión de clases en vivo: las clases sincrónicas se dictaban por Zoom o Meet con un enlace en el curso. El 29/11/2026 el usuario pidió un sistema interno de videollamadas, sin servicios externos, y eligió la opción de clases grupales con servidor propio. Es una ampliación de alcance aprobada por el usuario.

Vercel no puede alojar un servidor de video: las clases grupales necesitan un servidor de medios (SFU) con UDP y procesos de larga duración. Por eso el aula corre en un servidor propio de la academia, separado de la aplicación.

## Decisión

- Servidor: Jitsi Meet de código abierto (licencia Apache 2.0) instalado con `docker-jitsi-meet` en un servidor virtual contratado por la academia, con dominio propio. No hay terceros en el camino del audio y el video.
- Acceso: autenticación JWT del propio Jitsi. La plataforma firma en el servidor un token HS256 con `node:crypto`, sin dependencias nuevas, válido para una sola sala (`clase-<id de la lección>`) y por 4 horas.
- Autorización: el token se emite solo después de leer la lección con la sesión del usuario, así que RLS (`lessons_select`) decide quién entra. Pueden entrar los alumnos inscriptos con la lección publicada, los docentes asignados y los administradores. Docentes y administradores ya pasaron el doble factor (`requireSession`) y entran como moderadores. Los alumnos entran como participantes.
- Uso: las lecciones de tipo «Clase en vivo» ofrecen «Entrar al aula virtual» en el campus y «Abrir aula virtual» en la administración. El enlace externo de Zoom o Meet sigue siendo opcional como alternativa.
- Activación: la función aparece solo con `LIVE_ROOM_DOMAIN`, `LIVE_ROOM_APP_ID` y `LIVE_ROOM_APP_SECRET` configuradas. Sin ellas no se muestra nada y no hay botones sin función.
- Cabeceras: la CSP agrega el dominio del aula a `frame-src`, y `Permissions-Policy` delega cámara, micrófono y captura de pantalla solo a ese origen.
- Sin cambios de esquema: el modelo ya permitía lecciones `live_session` sin enlace externo.

## Alternativas consideradas

- Videollamadas directas entre navegadores (P2P) con señalización por Supabase Realtime: sin servidor nuevo, pero sirven solo hasta 4 o 5 personas. No alcanza para una clase.
- LiveKit autoalojado: buena calidad y grabación, pero requiere tres dependencias npm nuevas (SDK de cliente, componentes y SDK de servidor) y construir la interfaz de la sala. Jitsi trae una interfaz completa (pantalla compartida, chat, levantar la mano, moderación) y se integra con un `iframe`.
- Seguir con Zoom o Meet: es un servicio externo, que el usuario descartó.

## Consecuencias

- La academia tiene que contratar y mantener un servidor: de 4 a 8 vCPU y de 8 a 16 GB de RAM para clases de 30 a 80 participantes, entre USD 20 y 80 por mes según el proveedor. Ver `docs/operacion/aula-virtual.md`.
- La grabación de clases (Jibri) queda para una etapa posterior: requiere un servidor adicional con más recursos. Mientras tanto, la grabación se publica como lección de video en Bunny Stream (RF-VID-05).
- Calendario y control de asistencia siguen fuera de alcance.
- El token viaja en la URL del `iframe` hacia el propio servidor de la academia. Está limitado a una sala y vence en 4 horas.
