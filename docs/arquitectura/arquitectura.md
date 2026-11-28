# Arquitectura — Fase 1

Estado: **Propuesta** (etapa de análisis). Requiere aprobación del director y, en los puntos marcados, del usuario.

Referencias: Propuesta §03, §04, §07, §08, §09, §10, §13; `CLAUDE.md` §3, §4, §9, §10; `docs/plan-de-desarrollo/instrucciones-del-director.md`. Modelo de datos en `modelo-de-datos.md`; dependencias en `dependencias-propuestas.md`; seguridad detallada en `plan-de-seguridad.md` (a cargo de `backend-security`). ADR relacionados: 0001 a 0007 y 0009 (ampliación de Fase 1) en `docs/decisiones/`.

## 1. Principios

1. **Monolito modular** (Propuesta §08, ADR 0001): una sola aplicación Next.js desplegada en Vercel, un proyecto Supabase por entorno. Sin microservicios en Fase 1.
2. **Organización por dominio** (`CLAUDE.md` §3): cada módulo encapsula componentes, lógica, validaciones, tipos y acceso a datos.
3. **Servidor primero:** Server Components por defecto; Client Components solo para interactividad (reproductor, formularios con estado, temporizador de cuestionario).
4. **Autorización en dos capas** (Propuesta §07 y §09, ADR 0003): verificación de sesión, rol y nivel de autenticación en cada página, acción de servidor y route handler, y RLS en todas las tablas expuestas.
5. **Secretos y firmas solo en servidor** (ADR 0004): claves de Bunny, `service_role` y proveedor de correo nunca llegan al navegador.
6. **Sin abstracciones especulativas:** una implementación por integración, sin capas de "proveedores intercambiables" mientras no haya un segundo proveedor real.

## 2. Convenciones

| Ámbito | Convención | Motivo |
|---|---|---|
| Identificadores de código, tablas, columnas y valores de enum | Inglés, `camelCase` en TS, `snake_case` en SQL | Coherencia con Next.js, Supabase y tipos generados |
| Textos de interfaz y documentación | Español | Público de la academia |
| Rutas públicas y de entornos | Español (`/cursos`, `/campus`, `/admin`) | Legibilidad y SEO (Propuesta §04) |
| Archivos | `kebab-case.ts(x)`; componentes exportan `PascalCase` | Estándar del ecosistema |
| Alias de importación | `@/` → `src/` | Evita rutas relativas largas |
| Fechas | `timestamptz` en UTC; formato en interfaz con `Intl` y zona `America/Argentina/Buenos_Aires` (provisional) | Sin dependencias de fechas |
| Identificadores expuestos | `uuid`; slugs solo para recursos públicos: cursos, programas, áreas temáticas, instructores y publicaciones | Evita enumeración |

La elección de inglés para código es una convención reversible antes de la primera migración; después de ella, cambiarla es destructivo.

## 3. Estructura de carpetas

```
src/
  app/                              Rutas, layouts y límites de error (solo composición)
    (public)/                       Sitio público y catálogo
      layout.tsx
      page.tsx                      /
      cursos/                       /cursos (filtro ?area=[slug]), /cursos/[slug]
      programas/                    /programas (filtros por tipo y área), /programas/[slug]
      areas/                        /areas/[slug]: cursos y programas publicados del área
      instructores/                 /instructores, /instructores/[slug]
      autoridades/
      convenios-y-certificaciones/
      noticias/                     /noticias, /noticias/[slug]
      investigaciones/              /investigaciones, /investigaciones/[slug]
      preguntas-frecuentes/
      contacto/
      certificados/                 /certificados (formulario), /certificados/[codigo] (validación)
    (auth)/                         Ingreso, registro, recuperación, 2FA
      ingresar/  registro/  registro/confirmar-correo/  recuperar-contrasena/  restablecer-contrasena/  verificacion-2fa/
    auth/confirm/route.ts           Intercambio de tokens de enlaces de correo (Supabase SSR)
    campus/                         Campus del alumno
      layout.tsx                    Exige sesión activa y rol student
      page.tsx                      Panel: cursos, programas, progreso, siguiente actividad
      cursos/[slug]/                Navegación del curso
        lecciones/[lessonId]/
        evaluaciones/[quizId]/
      programas/[slug]/             Programa inscripto: cursos, estado y avance
      solicitudes/                  Solicitudes de inscripción propias y su estado
      historial/                    Historial académico propio
      certificados/
      mensajes/  mensajes/[conversationId]/
      cuenta/                       Datos propios, contraseña, 2FA opcional
    admin/                          Administración académica (admin y teacher)
      layout.tsx                    Exige sesión activa, rol admin|teacher y AAL2 donde corresponda
      page.tsx                      Indicadores (admin) o panel del docente
      cursos/  programas/  areas/  solicitudes/  alumnos/  docentes/  mensajes/  reportes/  auditoria/  cuenta/
      alumnos/[id]/historial/       Historial académico de un alumno
      institucional/                autoridades/  convenios-y-certificaciones/  noticias/  investigaciones/
    api/
      health/route.ts               Chequeo de disponibilidad
    sitemap.ts  robots.ts  not-found.tsx  global-error.tsx
  modules/
    <dominio>/
      components/                   Presentación propia del dominio
      actions.ts                    Acciones de servidor ("use server"): validar, autorizar, delegar
      services/                     Reglas de negocio (server-only)
      data/                         Consultas a Supabase (server-only)
      schemas.ts                    Esquemas de validación de entradas
      types.ts                      Tipos de dominio derivados de los tipos generados
  shared/
    ui/                             Componentes propios reutilizables (sistema de diseño)
    auth/                           getCurrentUser, requireRole, requireAal2 (server-only)
    supabase/                       Clientes: server, browser, admin (server-only); database.types.ts generado con Supabase CLI, nunca editado a mano
    integrations/
      bunny/                        API de Bunny Stream y firma de tokens
      storage/                      URLs firmadas de Supabase Storage
      email/                        Envío de correos transaccionales
    errors/                         Tipos de error y mapeo a mensajes seguros
    config/                         Validación de variables de entorno (server y públicas por separado)
    lib/                            Utilidades puras sin dependencias de dominio
  proxy.ts                          Refresco de sesión de Supabase (Next.js 16 renombró middleware a proxy)
supabase/
  config.toml
  migrations/                       Migraciones versionadas (incluyen RLS, funciones y triggers)
  seed.sql                          Datos de desarrollo identificados como tales; nunca en producción
  tests/                            Pruebas de base de datos y RLS
tests/
  unit/  integration/  e2e/
public/                             Assets estáticos
```

### Módulos de dominio (Fase 1)

| Módulo | Responsabilidad | Propuesta |
|---|---|---|
| `auth` | Ingreso, registro público con verificación de correo y captcha, recuperación, 2FA, cierre de sesión | §04 Comunicación, §08, §09; ADR 0009 |
| `users` | Perfiles, alta y edición de alumnos y docentes, activación, rol, perfil público del docente | §04 Alumnos, Docentes, Perfiles |
| `subject-areas` | Áreas temáticas administrables; filtro del catálogo y navegación de la home | ADR 0009 |
| `courses` | Cursos, módulos, lecciones, materiales, video, estados borrador/publicado, asignación de docentes, catálogo público | §04 Sitio público, Cursos y materiales, Campus |
| `programs` | Programas (diplomatura, especialización, curso, seminario), composición por cursos, ficha y catálogo público | ADR 0009 |
| `enrollments` | Inscripción manual a cursos, inscripción a programas (materializa inscripciones a cursos), solicitudes de inscripción y su aprobación o rechazo | §04 Alumnos; ADR 0009 |
| `progress` | Avance por lección, último punto de acceso, porcentaje del curso | §04 Campus |
| `assessments` | Cuestionarios, preguntas, intentos, corrección automática | §04 Evaluaciones |
| `certificates` | Elegibilidad, emisión idempotente, validación pública | §04 Certificados |
| `messaging` | Conversaciones, mensajes, no leídos, aviso por correo | §04 Mensajería interna |
| `reports` | Progreso por alumno y curso, inscriptos y egresados, indicadores generales | §04 Reportes, Perfiles |
| `audit` | Registro y consulta de acciones administrativas | §04 Perfiles, §09 |
| `academic-record` | Historial académico del alumno (solo lectura): cursos, programas, estados, notas y certificados | ADR 0009 |
| `institutional` | Contenido institucional administrable: autoridades, convenios y certificaciones, noticias e investigaciones | ADR 0009 |
| `site` | Páginas estáticas y composición de la home (destacados de áreas, programas y noticias vía servicios de otros módulos), preguntas frecuentes, contacto | §04 Sitio público |

### Límites entre módulos

- `app/` solo compone: importa componentes, acciones y servicios de `modules/` y `shared/`. No contiene consultas ni reglas de negocio.
- Un módulo puede usar los `services/` de otro módulo, nunca su `data/` ni sus componentes internos. Ejemplo: `certificates` consulta a `progress` y `assessments` a través de sus servicios.
- `shared/` no importa de `modules/`.
- Sin dependencias circulares entre módulos. Flujo esperado: `subject-areas` ← `courses` ← `programs` ← `enrollments` ← `progress`/`assessments` ← `certificates` ← `academic-record`; `messaging`, `reports`, `audit` y `site` leen de varios; `institutional` no depende de módulos académicos.
- Dentro de un módulo se importa con rutas relativas; entre módulos, con `@/modules/<módulo>/services|schemas|types`.
- Se aplica con la regla `no-restricted-imports` de ESLint (`eslint.config.mjs`) (sin dependencias adicionales) y el paquete `server-only` en `services/`, `data/`, `shared/auth`, `shared/supabase` y `shared/integrations`.

### Responsabilidades por capa

| Capa | Ubicación | Hace | No hace | Responsable |
|---|---|---|---|---|
| Presentación | `app/`, `modules/*/components`, `shared/ui` | Renderiza, compone, maneja estados de carga/vacío/error/éxito, llama acciones | Consultar la base, decidir permisos, contener secretos | `frontend` (tokens y sistema de diseño: `ux-ui`) |
| Acciones y route handlers | `modules/*/actions.ts`, `app/**/route.ts` | Validar entrada con esquema, verificar sesión/rol/AAL, invocar servicio, devolver resultado tipado, revalidar caché | Reglas de negocio extensas, SQL | `backend-security` |
| Servicios | `modules/*/services` | Reglas de negocio (elegibilidad de certificado, corrección, acceso a lección, firma de recursos), auditoría | Renderizar, leer cookies directamente | `backend-security` |
| Acceso a datos | `modules/*/data`, `shared/supabase` | Consultas con columnas explícitas, paginación, llamadas a funciones SQL | Decidir permisos de negocio (los refuerza RLS) | `backend-security` |
| Base de datos | `supabase/migrations` | Esquema, restricciones, RLS, funciones transaccionales | — | `backend-security` (aplica el director con autorización) |

Las acciones de servidor son endpoints públicos invocables directamente; por eso **cada acción** repite la verificación de sesión y rol aunque el layout ya la haga.

Las operaciones que exigen atomicidad o que no deben depender del cliente (inicio y entrega de intentos, emisión de certificados, alta de inscripción con auditoría) se implementan como funciones PostgreSQL invocadas desde el servicio, para que las restricciones y la concurrencia se resuelvan en la base.

## 4. Entornos de la plataforma (Propuesta §03)

Detalle en ADR 0002.

| Entorno | Rutas | Acceso | Layout |
|---|---|---|---|
| Sitio público y catálogo | `(public)`: `/`, `/cursos`, `/programas`, `/areas/[slug]`, `/instructores`, `/autoridades`, `/convenios-y-certificaciones`, `/noticias`, `/investigaciones`, `/preguntas-frecuentes`, `/contacto`, `/certificados` | Anónimo | Cabecera institucional, navegación pública, pie |
| Autenticación | `(auth)` | Anónimo; `verificacion-2fa` con sesión AAL1 | Mínimo, centrado |
| Campus del alumno | `/campus/**` | Sesión, perfil activo, rol `student` | Navegación de aprendizaje |
| Administración académica | `/admin/**` | Sesión, perfil activo, rol `admin` o `teacher`; AAL2 obligatorio para `admin` | Navegación operativa filtrada por rol |
| Entorno práctico | No existe en Fase 1 | — | Fase 3, ver §12 |

- **Control de acceso:** el middleware solo refresca la sesión y redirige a `/ingresar` sin sesión (optimización de experiencia). La autorización real ocurre en `shared/auth` (`requireRole`, `requireAal2`), llamada desde cada layout, página, acción y route handler, y en RLS.
- **Docente en `/admin`:** ve solo sus cursos asignados, sus consultas y los reportes de sus cursos. Las secciones `alumnos` (alta/edición), `docentes`, `auditoria` e indicadores generales exigen `admin`. Alternativa descartada: un entorno `/docente` separado, que duplicaría pantallas de edición de cursos sin beneficio de seguridad (la restricción es por fila, no por ruta).
- **Redirección por rol tras el ingreso:** `student` → `/campus`; `admin` y `teacher` → `/admin` (previo paso por `verificacion-2fa` si falta AAL2).
- **Docente en `/admin` (ampliación):** `programas`, `areas`, `solicitudes` e `institucional` exigen `admin` con AAL2. El docente ve el historial de un alumno solo en lo relativo a sus cursos.
- **Solicitud de inscripción desde la ficha pública** (`/cursos/[slug]`, `/programas/[slug]`): la ficha es estática y no conoce al usuario. El botón "Solicitar inscripción" lleva a `/ingresar?next=` (o a `/registro`) si no hay sesión; con sesión de alumno invoca la acción de servidor, que delega en la función de solicitud. El estado ("pendiente", "inscripto") se resuelve en un componente dinámico aislado o en `/campus/solicitudes`, para no volver dinámica la ficha.
- **Caché:** las páginas públicas se renderizan estáticamente o con revalidación, usando un cliente de Supabase sin cookies (solo datos publicados); al publicar o editar un curso, programa, área o publicación se revalidan sus rutas, los listados afectados, la home y el sitemap. `/campus` y `/admin` son siempre dinámicas y no se cachean entre usuarios. `/campus`, `/admin` y `(auth)` llevan `noindex`.
- **SEO** (Propuesta §04): `metadata` por página, `sitemap.ts` y `robots.ts` nativos de Next.js; en el sitemap solo cursos, programas y publicaciones publicados y áreas públicas.

### Registro público (ADR 0009; reemplaza DP-03)

1. `/registro`: nombre completo, correo, contraseña y aceptación obligatoria de la política de privacidad (DP-29), validados con esquema en la acción de servidor. El token del captcha se envía a `supabase.auth.signUp` (`options.captchaToken`); Supabase Auth lo verifica con el secreto del proveedor configurado en el proyecto.
2. Supabase Auth crea el usuario con confirmación de correo obligatoria y envía el enlace; el trigger crea `profiles` con rol `student` tomando solo `full_name` de los metadatos.
3. Respuesta siempre genérica ("si el correo es válido, te enviamos un enlace"), exista o no la cuenta, para no permitir enumeración. Redirige a `/registro/confirmar-correo`.
4. El enlace llega a `auth/confirm/route.ts`, que intercambia el token (`verifyOtp`) y redirige a `/campus` con una redirección validada contra una lista de rutas internas (sin redirecciones abiertas).
5. El alumno entra sin inscripciones y puede solicitar inscripción a cursos o programas publicados.

- El alta por el administrador (invitación) se mantiene para docentes, administradores y alumnos cargados por la institución.
- **Captcha pendiente de proveedor** (ADR 0007): en local y prueba el registro funciona con los límites de Supabase Auth; en producción el registro público se habilita solo con captcha configurado. Mientras tanto, `/registro` no se muestra en producción (variable de entorno de habilitación validada en `shared/config`), sin botones muertos.
- Correo de confirmación: en desarrollo, SMTP integrado de Supabase (DP-14); en producción requiere el proveedor de correo pendiente (§5).

### Historial académico

- Módulo `academic-record`, solo lectura, sin tabla propia: una función SQL paginada (`modelo-de-datos.md`, "Historial académico") que deriva cursos, programas, estados, notas por cuestionario y certificados.
- Rutas: `/campus/historial` (propio) y `/admin/alumnos/[id]/historial` (admin: completo; docente: limitado a sus cursos por RLS).
- El servicio verifica rol y pertenencia; el identificador del alumno en `/admin` es `uuid` y un alumno ajeno al docente responde "no encontrado".

## 5. Integraciones

### Supabase Auth

- Paquetes oficiales `@supabase/ssr` y `@supabase/supabase-js` (pendientes de aprobación).
- Tres clientes en `shared/supabase`:
  - `server`: con cookies de la sesión del usuario; RLS aplica con su identidad. Uso por defecto.
  - `browser`: solo si un Client Component lo necesita (por ejemplo, enrolamiento de 2FA). No se usa para mutaciones de negocio.
  - `admin`: con la clave secreta (`service_role`), `server-only`. Uso limitado y enumerado: alta e invitación de usuarios, bloqueo de cuentas desactivadas, tareas que RLS no puede expresar y que el servicio autoriza explícitamente antes. Cada uso nuevo se justifica en revisión.
- 2FA con TOTP de Supabase Auth. El nivel AAL2 se verifica en servidor y en RLS para operaciones administrativas (Propuesta §09). Política exacta en `plan-de-seguridad.md`.
- Protección contra automatización en registro e ingreso: límites de Supabase Auth más CAPTCHA soportado por Supabase (Cloudflare Turnstile o hCaptcha). Proveedor a elegir por `backend-security` con aprobación.
- Correos de Auth (confirmación de registro, recuperación): plantillas de Supabase en español, enviadas por SMTP propio del proveedor de correo elegido (el SMTP por defecto de Supabase no es apto para producción por sus límites de envío).

### Supabase Storage

- Bucket privado `course-materials`. Ruta: `courses/{courseId}/lessons/{lessonId}/{uuid}-{nombre-saneado}`. Políticas de Storage por ruta coherentes con las de las tablas.
- Descarga: el servidor verifica acceso a la lección (inscripción activa, docente asignado o admin) y genera una URL firmada de vida corta (provisional: 5 minutos). Nunca se guardan URLs firmadas en la base.
- Carga (docente/admin): URL de carga firmada generada en servidor tras autorizar, con validación de tipo MIME permitido y tamaño máximo (lista y límites a definir con `backend-security`). Subida directa desde el navegador para no pasar archivos grandes por funciones de Vercel.
- Bucket público `public-assets` para portadas de cursos y programas, imágenes de áreas temáticas, fotos de instructores y autoridades, logos de convenios e imágenes de publicaciones (contenido público por naturaleza; rutas con `uuid`). Alternativa: servirlas también firmadas; descartada por impedir caché y SEO sin ganancia de confidencialidad.

### Bunny Stream (ADR 0004)

- Una biblioteca de video por entorno (prueba y producción), cuenta a nombre de la institución (Propuesta §11).
- **Reproducción:** reproductor embebido de Bunny (iframe) con *token authentication* activada y dominios permitidos configurados. El servidor, después de verificar acceso a la lección, calcula el token (SHA-256 sobre clave de token, `videoId` y expiración) con `node:crypto` y entrega la URL firmada al componente. Expiración provisional: duración del video más un margen, con renovación al recargar la lección.
- **Carga:** provisional, subida directa desde el navegador por TUS a Bunny con firma de carga generada en servidor (el servidor crea el objeto de video vía API y firma la autorización; la clave de API no sale del servidor). Requiere `tus-js-client` (pendiente de aprobación). Alternativa reversible y sin dependencias: el administrador sube el video desde el panel de Bunny y pega el identificador en la lección.
- **Estado de codificación:** consulta a la API de Bunny al abrir la lección en `/admin`. Webhook de Bunny diferido hasta que haga falta.
- **Clases en vivo** (Propuesta §04 y §12): lección de tipo `live_session` con enlace externo de Zoom/Meet y fecha informativa; la grabación se publica luego como lección de video nueva. Sin transmisión propia ni calendario.
- **Avance del video:** provisional, la lección se marca completada por acción explícita del alumno y "retomar" lleva a la última lección visitada. Guardar la posición dentro del video (eventos del reproductor de Bunny) queda como opción a confirmar con `product-analyst`.
- La Content Security Policy debe permitir el dominio del reproductor de Bunny en `frame-src`; se configura en `next.config` (archivo raíz a cargo de `architect`).

### Correo transaccional

Correos de la aplicación (Propuesta §04): inscripción a un curso (también cuando se aprueba una solicitud o una inscripción a programa: un correo por operación, no por curso), certificado emitido, mensaje nuevo. Rechazo de solicitud, con el motivo opcional (`review_note`, DP-27). Aviso al admin por solicitud nueva: no aprobado. Registro y recuperación los envía Supabase Auth por SMTP.

**Proveedor no definido.** Opciones, todas con API HTTP (se puede usar `fetch` sin SDK) y SMTP para Supabase Auth:

| Opción | A favor | En contra |
|---|---|---|
| Resend | API simple, buena integración con Next.js, plan inicial gratuito | Proveedor más joven |
| Postmark | Alta entregabilidad para transaccionales, separación de flujos | Sin plan gratuito permanente |
| Amazon SES | Costo muy bajo por volumen | Configuración y salida del modo sandbox más laboriosas |
| Brevo | Plan gratuito con límite diario, panel en español | Orientado también a marketing |

Requisitos para cualquiera: cuenta a nombre de la institución (§11), dominio propio con SPF, DKIM y DMARC, y región o condiciones compatibles con la Ley 25.326 (Propuesta §09). **Decide el usuario.**

Diseño: una función `sendEmail` en `shared/integrations/email` con una sola implementación. Las plantillas viven en el módulo que dispara el correo. El envío ocurre después de confirmar la operación en la base, con `after()` de Next.js para no bloquear la respuesta; un fallo de envío no revierte la operación, se registra en el monitoreo de errores y no se informa al usuario como fallo de la operación. Sin cola ni tabla de salida en Fase 1; si la tasa de fallos lo justifica se incorpora una tabla `outbox` (decisión futura).

## 6. Gestión de errores

- **Errores esperados** (validación, no autorizado, no encontrado, conflicto, límite alcanzado): las acciones devuelven un resultado tipado `{ ok: true, data } | { ok: false, error: { code, message, fieldErrors? } }`. `code` pertenece a un catálogo cerrado en `shared/errors`; `message` es seguro para mostrar.
- **Errores inesperados:** se lanzan, se registran en servidor con un identificador de correlación y la interfaz muestra un mensaje genérico con ese identificador. Nunca se exponen stack traces, SQL ni identificadores internos (`CLAUDE.md` §4).
- **Recursos ajenos:** un recurso que existe pero no pertenece al usuario responde como "no encontrado" (`notFound()`), para no revelar su existencia (prevención de IDOR y enumeración).
- **Límites de error de Next.js:** `error.tsx` por entorno (`(public)`, `campus`, `admin`), `not-found.tsx` y `global-error.tsx`, con el mismo sistema visual.
- **Errores de base:** el acceso a datos traduce códigos de PostgreSQL conocidos (unicidad, violación de FK, `check`, error lanzado por función con código propio) a códigos del catálogo. Lo desconocido se trata como inesperado.
- Ningún `catch` vacío: todo error capturado se devuelve como resultado o se registra.

## 7. Entornos de ejecución y migraciones (ADR 0005)

| Entorno | Aplicación | Base y servicios | Datos |
|---|---|---|---|
| Local | `next dev` | Supabase local (CLI, requiere Docker) | `supabase/seed.sql` ficticio e identificado |
| Prueba (Propuesta §06) | Vercel, rama `staging` con dominio fijo; despliegues de vista previa de PR apuntan también a prueba | Proyecto Supabase de prueba; biblioteca Bunny de prueba | Curso de prueba de la institución y usuarios de prueba |
| Producción | Vercel, rama `main` | Proyecto Supabase de producción; biblioteca Bunny de producción | Reales; nunca seeds |

- Variables de entorno por entorno en Vercel; `.env.example` sin valores reales (se crea en la etapa de fundación). Validación de variables al arrancar en `shared/config`, separando las públicas (`NEXT_PUBLIC_*`) de las secretas.
- **Migraciones:**
  - Archivos de Supabase CLI en `supabase/migrations/` con prefijo de fecha y hora. Redacta `backend-security`; aplica el director con autorización del usuario (`CLAUDE.md` §9).
  - Solo hacia adelante: una migración aplicada no se edita; se corrige con una nueva.
  - Cada tabla nueva se crea en la misma migración que su RLS habilitado y sus políticas.
  - Cambios incompatibles en dos pasos (expandir y contraer): agregar lo nuevo, migrar datos y código, y recién después retirar lo viejo con autorización explícita.
  - Orden de aplicación: local → prueba → producción, con verificación en cada paso.
  - Tras cada migración se regeneran los tipos (`npm run db:types` → `src/shared/supabase/database.types.ts`) y se versionan en el mismo cambio.
- **Ramas:** trabajo en ramas cortas con PR hacia `staging`; `staging` se promueve a `main` cuando la institución aprueba la etapa. El repositorio usa hoy `master` como rama actual y `main` como principal; la estrategia final la confirma el director.
- **Integración continua** (GitHub Actions, pendiente de aprobación): typecheck, lint, pruebas unitarias, build y, cuando estén, pruebas de RLS contra Supabase local.

## 8. Estrategia de testing

Herramientas candidatas en `dependencias-propuestas.md`; ninguna es definitiva hasta su aprobación.

| Nivel | Qué cubre | Dónde | Ejemplos críticos |
|---|---|---|---|
| Unitario | Lógica pura y esquemas | `tests/unit` | Corrección de intentos, cálculo de nota y aprobación, elegibilidad de certificado, cálculo de token de Bunny, esquemas de entrada, mapeo de errores |
| Base de datos y RLS | Políticas y funciones SQL contra Supabase local | `supabase/tests` | Por tabla y rol: un caso permitido y uno denegado (`CLAUDE.md` §10.4); alumno no inscripto sin acceso a lecciones ni materiales; alumno sin lectura de respuestas correctas; unicidad de certificado; límite de intentos con concurrencia |
| Integración | Servicios y acciones con Supabase local | `tests/integration` | Inscripción con auditoría; emisión idempotente; URL firmada solo con acceso |
| Extremo a extremo | Recorridos principales en navegador (Propuesta §10) | `tests/e2e` | Alumno: ingreso → lección → cuestionario → certificado → validación pública; admin: alta de alumno, curso, inscripción; docente: editar su curso y responder consulta; denegaciones por URL directa |
| Accesibilidad | Reglas automáticas sobre páginas clave | Dentro de E2E | Público, campus y admin en mobile y desktop |

Los datos de prueba se crean con seeds locales o fixtures de cada prueba; nunca contra producción. `qa-auditor` escribe y mantiene las pruebas.

## 9. Observabilidad (Propuesta §09: monitoreo de errores y disponibilidad)

- **Errores:** opciones a decidir por el usuario (servicio externo con costo potencial):
  - Sentry (`@sentry/nextjs`): captura de errores de servidor y cliente con contexto; plan gratuito limitado.
  - Observabilidad y logs de Vercel: sin dependencia ni servicio adicional; menor retención y sin alertas avanzadas en planes básicos.
  - Provisional reversible: logs estructurados de servidor en Vercel desde el inicio, y Sentry si se aprueba.
- **Disponibilidad:** `GET /api/health` (verifica que la aplicación responde y una consulta mínima a la base, sin exponer detalles) monitoreado por un servicio externo (UptimeRobot, Better Stack u otro, a decidir), con alertas a un contacto de la institución.
- **Logs:** estructurados, con identificador de correlación, sin datos personales ni secretos (Ley 25.326). El registro de auditoría de negocio vive en la base (`audit_log`), no en los logs.
- **Avisos de Supabase:** revisar periódicamente los asesores de seguridad y rendimiento del proyecto.

## 10. Respaldos (Propuesta §09)

- **Base:** copias automáticas diarias de Supabase. Requieren plan pago (Pro o superior); la recuperación a un punto en el tiempo es un adicional. **Decide y contrata la institución** (Propuesta §12, costos de terceros).
- **Complemento:** volcado lógico periódico con Supabase CLI (`db dump`) guardado fuera de Supabase, en un almacenamiento de la institución.
- **Storage:** los respaldos de base no incluyen los archivos de Storage. Procedimiento provisional: copia periódica del bucket privado a un almacenamiento de la institución, o conservación de los originales por parte de la academia. A decidir.
- **Video:** Bunny conserva los videos; la academia debe conservar los originales (Propuesta §11, contenidos a cargo de la institución).
- **Prueba de restauración antes del lanzamiento:** restaurar el último respaldo en un proyecto Supabase temporal, ejecutar las pruebas de RLS y un recorrido E2E contra él y documentar el resultado. El procedimiento operativo se redacta en `docs/arquitectura/operacion.md` en la etapa de lanzamiento.

## 11. Preparación para la Fase 2 (sin implementación)

La preparación consiste en no cerrar puertas, no en construir de antemano:

| Fase 2 (Propuesta §04, §05, §07) | Cómo queda preparado |
|---|---|
| Coordinador, tutor, permisos configurables | Rol como enum ampliable; autorización centralizada en `shared/auth` y funciones SQL de rol (ADR 0006) |
| Grupos y cohortes, inscripción masiva | `enrollments` admite agregar `cohort_id` nulable sin romper datos |
| Preguntas abiertas, entregas, banco de preguntas | Tipos de pregunta como enum ampliable; respuestas por pregunta en tabla propia, lista para puntaje manual |
| Varios modelos de certificado, anulación, reemisión | Certificado con datos congelados al emitir; la unicidad puede pasar a "una vigente por curso" |
| Avisos, notificaciones, foros | Módulo `messaging` y `shared/integrations/email` reutilizables; módulos nuevos sin tocar los existentes |
| Rutas de aprendizaje (los programas pasan a Fase 1, ADR 0009) | Correlatividades sobre `program_courses` |
| Historial académico completo | Se amplía `academic-record` (la versión básica está en Fase 1) |
| Exportación a Excel, reportes avanzados | Módulo `reports` aislado, consultas agregadas en funciones SQL |
| CTF sin máquinas virtuales | Módulo nuevo dentro del monolito (`challenges`) con validación de flags en servidor |

## 12. Separación de la Fase 3 (laboratorios)

Propuesta §04, §08 y §09; instrucciones del director.

- Los laboratorios **no** se ejecutan en Vercel ni en el proyecto Supabase de la plataforma. Infraestructura separada, con aislamiento de red, límites de recursos y tiempo, y sin salida libre a internet.
- Contrato previsto, a diseñar en Fase 3: el campus solicita una sesión de laboratorio a un servicio externo mediante una llamada servidor a servidor con un token de vida corta que identifica alumno y ejercicio; el servicio informa resultados al campus por un endpoint firmado. El servicio de laboratorios no tiene credenciales de la base de la plataforma.
- En Fase 1 no se reservan tablas, rutas ni dependencias para laboratorios. Solo se mantiene esta frontera.

## 13. Definiciones pendientes que afectan la arquitectura

| Tema (Propuesta §13 u otro) | Impacto | Decisión provisional reversible |
|---|---|---|
| Modalidad de acceso | Resuelto por ADR 0009 | Registro público con verificación de correo; inscripción por solicitud aprobada por admin o alta manual |
| Captcha | Habilitación del registro en producción | Proveedor pendiente (Turnstile o hCaptcha); sin él, registro solo en local y prueba |
| Programas, áreas, inscripciones y registro | Resuelto por el director (DP-24 a DP-29) | Áreas N-M; inscripción a programa solo a sus cursos vigentes; cancelación de inscripciones por admin; motivo y correo de rechazo y cancelación de solicitud por el alumno; sin nota global; `privacy_accepted_at` obligatorio en autorregistro |
| Formato enriquecido de publicaciones | Requiere dependencia | Texto plano hasta aprobar una librería de Markdown con saneo |
| Criterios de aprobación de certificados | Regla de elegibilidad | Todas las lecciones publicadas completadas y todos los cuestionarios del curso aprobados; regla aislada en un servicio |
| Carga horaria y datos a validar | Campos del certificado y de la página pública | `hours` opcional en el curso; la validación muestra nombre, curso, fecha y código |
| Volumen de usuarios y de video | Planes de Vercel, Supabase y Bunny | Planes iniciales; revisar antes del lanzamiento |
| Herramienta de clases en vivo | Ninguno técnico | Enlace externo genérico |
| Proveedor de correo, monitoreo de errores y de disponibilidad | Integración y costos | Ver §5 y §9; decide el usuario |
| 2FA para docentes | Política de AAL en `/admin` para `teacher` | A definir con `backend-security`; Propuesta §09 lo exige para perfiles administrativos |
| Contacto | ¿Formulario o datos de contacto? | Datos de contacto estáticos; un formulario requiere correo y protección anti-bot |
| Preguntas frecuentes | ¿Editables desde admin? | Contenido estático en el repositorio |
| Lectura de consultas por el admin | Privacidad de mensajería | Admin solo ve conversaciones en las que participa |
| Política de privacidad y términos | Ley 25.326 | Consultar a `product-analyst` y al usuario |
| Certificado en PDF | Requiere dependencia de generación de PDF | Vista HTML imprimible y página pública de validación |
