# 0007 — Aprobación de la Etapa 1 y decisiones provisionales

- Estado: Aceptado
- Fecha: 28 de noviembre de 2026
- Aprobado por: responsable del proyecto ("empiecen a escribir el código y autorizo todo")

## Contexto

La Etapa 1 dejó propuestas la arquitectura (ADR 0001 a 0006), las dependencias de fundación y alternativas provisionales para las definiciones pendientes y discrepancias. El responsable autorizó la implementación y la totalidad de lo propuesto.

## Decisión

Se aprueban, como base de implementación:

1. ADR 0001 a 0006 y la convención de nombres en inglés para código y base de datos.
2. Las dependencias de ejecución y desarrollo de `docs/arquitectura/dependencias-propuestas.md`, con npm y Node LTS.
3. Las alternativas provisionales de `docs/requisitos/definiciones-pendientes.md`. En particular:
   - **DP-02:** cursos independientes con inscripción individual; el modelo admite cohortes y programas en Fase 2 sin migraciones destructivas.
   - **DP-03:** sin registro público; las cuentas las crea el administrador.
   - **DP-06:** curso aprobado al aprobar todos los cuestionarios publicados, o al completar todas las lecciones si no hay cuestionarios. Certificado con nombre, curso, fecha y código.
   - **DP-10:** la lección se completa con una acción explícita del alumno.
   - **DP-14:** en desarrollo, correo integrado de Supabase Auth.
   - **DP-16:** desactivar conserva progreso, intentos y certificados; no se elimina contenido con progreso o intentos registrados.
   - **DP-17:** opción múltiple con una correcta; cuenta el mejor intento; sin mostrar respuestas correctas; al vencer el tiempo se corrige lo respondido.
4. Las interpretaciones propuestas de `docs/requisitos/discrepancias.md`. En particular:
   - **D-01:** 2FA obligatorio para administradores y docentes; opcional para alumnos.
   - **D-09:** el administrador crea cursos y asigna docentes; el docente edita y publica sus cursos y ve el progreso de sus alumnos, sin reportes globales.
   - **D-13:** el administrador escribe a cualquier usuario y el destinatario puede responder; el administrador no lee conversaciones alumno-docente ajenas.
5. Las decisiones visuales provisionales de `docs/diseno/decisiones-visuales-provisionales.md`: IBM Plex, iconografía Lucide, solo modo claro en Fase 1 y voseo rioplatense.

## Pendiente (no se resuelve con esta aprobación)

Requieren cuentas o servicios a nombre de la institución (Propuesta §11) y se definen antes de habilitar cada función:

- Proveedor de correo para producción.
- Proveedor de captcha.
- Monitoreo de errores y de disponibilidad.
- Bunny Stream: cuenta y bibliotecas.
- Plan de Supabase con respaldos y proyectos de prueba y producción.
- Identidad institucional, textos legales (Ley 25.326) y respuestas definitivas de la Propuesta §13.

## Consecuencias

- Todas las decisiones provisionales son reversibles y se revisan cuando la institución responda la Propuesta §13.
- El estado de la propuesta en `docs/requisitos/` no se modifica: las alternativas siguen marcadas como provisionales hasta la confirmación institucional.
