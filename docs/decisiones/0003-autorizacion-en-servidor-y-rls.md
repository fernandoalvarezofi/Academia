# 0003 — Autorización en servidor y en base de datos (RLS)

Estado: **Aceptado** (ADR 0007)

## Contexto

La Propuesta §07 y §09 exige que los permisos se validen en la aplicación y en la base de datos mediante políticas a nivel de fila, con 2FA obligatorio para perfiles administrativos. `CLAUDE.md` §4 lo establece como regla de prioridad máxima. Las acciones de servidor de Next.js son endpoints invocables directamente, y la clave pública de Supabase permite consultar la API de datos desde cualquier cliente.

## Decisión

- **Servidor:** `src/shared/auth` expone verificaciones únicas (`getCurrentUser`, `requireRole`, `requireAal2`) que se invocan en cada layout, página protegida, acción de servidor y route handler. Las entradas se validan con esquemas tipados antes de cualquier operación.
- **Base de datos:** RLS habilitado en todas las tablas de `public` y en `storage.objects`, creado en la misma migración que la tabla. Funciones auxiliares de rol y pertenencia reutilizadas en las políticas. Las operaciones administrativas exigen AAL2 también en la política.
- **Cliente por defecto:** el cliente de Supabase con la sesión del usuario, para que RLS aplique siempre. El cliente con `service_role` es `server-only`, de uso enumerado y justificado, y siempre precedido de una autorización explícita en el servicio.
- **Datos sensibles por columna** (por ejemplo, la opción correcta de una pregunta): sin lectura directa para el rol que no debe verlos; acceso mediante funciones o vistas que devuelven solo lo permitido.
- **Rol y estado** leídos de la base en cada verificación, para que una desactivación o un cambio de rol tengan efecto inmediato.
- Las políticas concretas las define `backend-security` en `plan-de-seguridad.md` y en las migraciones.

## Alternativas consideradas

- **Solo autorización en la aplicación con `service_role`:** un error en una acción expone toda la base; incumple Propuesta §09.
- **Solo RLS:** no cubre reglas de negocio fuera de la base (firma de video, correos) y produce errores poco claros para el usuario.
- **Rol en un claim del JWT (Auth Hook):** evita consultas, pero el rol queda desactualizado hasta renovar el token; puede incorporarse como optimización si se combina con verificación de estado en la base.

## Consecuencias

- Doble trabajo deliberado: cada permiso se implementa y prueba en servidor y en RLS, con un caso permitido y uno denegado por rol (`CLAUDE.md` §10).
- Las consultas deben ser compatibles con RLS (índices sobre las columnas usadas por las políticas, como `course_id` desnormalizado).
- Todo uso nuevo del cliente `service_role` pasa por revisión de `backend-security`.
