# Plan de seguridad — Fase 1

Autor: `backend-security`. Etapa 1 (análisis). Estado: borrador para revisión del director.

Alcance: controles de seguridad de la Fase 1 y principios para la Fase 3. No contiene código, SQL ni políticas reales; esas piezas se redactan en la etapa de implementación y se aplican solo con autorización.

Documentos relacionados (no se duplican aquí):
- Arquitectura y modelo de datos conceptual: `docs/arquitectura/` (`architect`). Los nombres de entidades usados abajo son conceptuales y se ajustan al modelo que defina `architect`.
- Matriz de roles y permisos funcionales: `docs/requisitos/` (`product-analyst`). Este plan define cómo se aplican esos permisos; la matriz define cuáles son.
- Decisiones técnicas: cada decisión marcada como "ADR" se documenta en `docs/decisiones/`.

Convenciones:
- **Pendiente de aprobación**: servicio, dependencia o plan pago que no figura explícitamente en la propuesta ni en `CLAUDE.md` §2.
- **Decisión del usuario**: punto que la propuesta no resuelve y cambia lo que se construye.
- Las capacidades de Supabase, Vercel y Bunny descritas dependen del plan contratado y de la versión vigente de cada servicio; se verifican contra su documentación oficial antes de implementar.

---

## 1. Modelo de amenazas resumido (Fase 1)

### 1.1 Activos

| Activo | Por qué importa |
|---|---|
| Cuentas y credenciales (contraseñas, sesiones, factores TOTP) | Toma de cuentas; una cuenta de administrador compromete toda la plataforma |
| Datos personales de alumnos y docentes (nombre, correo, progreso, notas, mensajes) | Ley 25.326 (Propuesta §09); daño reputacional para una academia de ciberseguridad |
| Contenido pago o restringido: videos (Bunny Stream) y materiales (Supabase Storage) | Propuesta §04: acceso restringido a inscriptos y videos que no se compartan fuera del campus |
| Integridad académica: intentos, notas, progreso, certificados | Un certificado fraudulento invalida la página pública de validación |
| Panel de administración y registro de auditoría | Control total y trazabilidad (Propuesta §04 Perfiles, §09 Operación) |
| Secretos de integración (`service_role`/clave secreta de Supabase, claves de Bunny, SMTP) | Permiten saltear RLS o firmar enlaces arbitrarios |
| Disponibilidad y reputación del dominio de correo | Correos de recuperación e inscripción deben llegar y no ser suplantables |

### 1.2 Actores de amenaza

| Actor | Capacidad típica |
|---|---|
| Anónimo / bots | Fuerza bruta, relleno de credenciales, registro masivo, enumeración de cuentas y de códigos de certificado, spam en contacto |
| Alumno malicioso o curioso | IDOR sobre cursos no inscriptos, manipulación de intentos y notas, abuso de enlaces firmados, mensajes a usuarios no permitidos |
| Alumno que comparte acceso | Reenvío de enlaces de video o materiales, cuentas compartidas |
| Docente fuera de su alcance | Lectura o edición de cursos no asignados, acceso a datos de alumnos ajenos |
| Administrador con cuenta comprometida | Escalada total; mitigado con 2FA, auditoría y mínimos privilegios de la clave de servicio |
| Interno con acceso a infraestructura | Alteración de datos o de la auditoría; mitigado con evidencia de manipulación y separación de entornos |
| Cadena de suministro | Dependencias npm comprometidas, cuentas de terceros (Vercel, Supabase, Bunny, GitHub) sin 2FA |

### 1.3 Superficies y amenazas principales

| Superficie | Amenazas | Controles (sección) |
|---|---|---|
| Autenticación (registro, login, recuperación, 2FA) | Fuerza bruta, credential stuffing, enumeración, secuestro de sesión, bypass de 2FA vía recuperación, open redirect post-login | §2, §3 |
| Panel de administración | Acceso sin 2FA, escalada de rol, CSRF en acciones críticas, abuso de `service_role` | §2.6, §4, §8 |
| Materiales y videos privados | Acceso sin inscripción, enlaces de larga duración, adivinación de rutas, hotlinking | §5 |
| Certificados públicos | Enumeración de códigos, exposición excesiva de datos personales, falsificación | §4.4, §6.8 |
| Mensajería | IDOR entre conversaciones, XSS almacenado, spam, mensajes a usuarios no vinculados | §4.4, §6 |
| Correo | Suplantación del dominio, inyección de cabeceras, fuga de contenido sensible en notificaciones, enumeración vía "olvidé mi contraseña" | §2.4, §6.7 |
| Carga de archivos | Archivos maliciosos (HTML/SVG con scripts, macros, ejecutables), tamaño excesivo, path traversal por nombre | §6.5 |
| Evaluaciones | Lectura de respuestas correctas desde el cliente, intentos extra, superar el tiempo límite, nota alterada | §4.5 |
| Formulario de contacto (sitio público) | Spam, abuso como relé de correo | §3, §6.7 |

---

## 2. Autenticación con Supabase Auth

Fundamento: Propuesta §08 (Supabase Auth: registro, inicio de sesión, recuperación y doble factor) y §09 (Acceso e identidad).

### 2.1 Registro

- **Decisión del usuario**: si existe autorregistro público de alumnos. La propuesta menciona registro (§08, §09, correo de registro en §04 Comunicación) pero también "alta de alumnos" e "inscripción manual" por el administrador (§04 Alumnos), y la "modalidad de acceso" figura como pendiente (§13). Opciones:
  - A. Autorregistro habilitado: el alumno crea su cuenta; no obtiene acceso a ningún curso hasta que un administrador lo inscriba.
  - B. Solo alta por el administrador (invitación por correo); el autorregistro se deshabilita en Supabase Auth.
  - En ambos casos, el rol asignado al registrarse es siempre `alumno`, fijado en servidor/base de datos; nunca se toma de datos enviados por el cliente.
- Confirmación de correo obligatoria antes del primer inicio de sesión.
- Docentes y administradores nunca se autorregistran: los crea un administrador (invitación) y queda auditado.
- Primer administrador: se crea con un procedimiento controlado documentado, ejecutado por el coordinador con autorización, fuera de los seeds de producción.
- Política de contraseñas en Supabase Auth: longitud mínima (propuesta: 12 caracteres) y requisitos de caracteres. La verificación contra contraseñas filtradas (HaveIBeenPwned) que ofrece Supabase depende del plan (**pendiente de aprobación** si requiere plan pago).
- Aceptación informada de la política de privacidad al registrarse (§6.6).

### 2.2 Inicio y cierre de sesión

- Inicio con correo y contraseña. Mensajes de error genéricos ("credenciales inválidas"), sin distinguir usuario inexistente de contraseña incorrecta.
- Flujo PKCE del lado del servidor con el paquete oficial de Supabase para SSR (`@supabase/ssr`) — **pendiente de aprobación** como dependencia de base (CLAUDE.md §12), aunque pertenece al stack aprobado.
- Parámetro de redirección posterior al login (`next` o equivalente): solo rutas relativas internas validadas contra una lista; se rechaza cualquier URL absoluta o `//`.
- Cierre de sesión: invalida la sesión en Supabase (no solo borra cookies). Al cambiar la contraseña o al desactivar un usuario se revocan todas sus sesiones (alcance global).
- Usuario desactivado (Propuesta §04 Alumnos: activación y desactivación): se bloquea en Supabase Auth mediante la API de administración, se revocan sus sesiones y, como segunda capa, las políticas RLS y la verificación en servidor exigen perfil activo. Esto cubre la ventana en la que un JWT emitido sigue siendo válido.

### 2.3 Sesiones y cookies

- Sesión en cookies gestionadas por el servidor: `Secure`, `SameSite=Lax`, `Path=/`, alcance al dominio de la aplicación. Se evalúa `HttpOnly` según si algún Client Component necesita el cliente de navegador de Supabase; la preferencia es minimizar el uso de Supabase desde el navegador.
- En servidor, la identidad se obtiene validando el JWT contra Supabase Auth (`getUser()` o verificación de claims firmada con las claves de firma del proyecto), nunca leyendo la sesión de la cookie sin verificarla.
- Middleware de Next.js: solo refresca la sesión y redirige rutas protegidas; **no** es el único control. Cada página protegida, Server Action y route handler vuelve a verificar sesión, rol y nivel de aseguramiento.
- Duración del access token (JWT): corta (propuesta: el valor por defecto de 1 hora o menor). Rotación de refresh tokens con detección de reutilización habilitada.
- Límites de sesión por inactividad o duración máxima: Supabase los ofrece según plan (**pendiente de aprobación** si requiere plan pago). Si no se contratan, se documenta el riesgo residual.
- Respuestas autenticadas con `Cache-Control: no-store`.

### 2.4 Recuperación de contraseña

- Respuesta idéntica exista o no la cuenta ("si el correo existe, te enviamos un enlace").
- Enlace de un solo uso con expiración corta, verificado en servidor (intercambio de `token_hash`), con URL de retorno en la lista de URLs permitidas de Supabase (sin comodines en producción).
- La recuperación **no** omite el 2FA: tras restablecer la contraseña, la sesión queda en nivel `aal1` y un usuario con TOTP debe completarlo para operar en áreas que exigen `aal2`.
- Límite de envíos por correo y por IP (§3).

### 2.5 Doble factor (TOTP)

- Propuesta §09: "Doble factor de autenticación obligatorio para perfiles administrativos y opcional para alumnos". Instrucciones del director: obligatorio para administradores y para "docentes con privilegios administrativos".
- Factor: TOTP de Supabase Auth (sin costo por mensaje). SMS o WhatsApp no están en la propuesta y no se usan.
- Alumnos: pueden activar y desactivar TOTP desde su perfil; desactivarlo exige sesión `aal2` reciente.
- Enrolamiento forzado: un usuario con rol que exige 2FA y sin factor verificado solo puede acceder a la pantalla de enrolamiento hasta completarlo.
- Pérdida del dispositivo: Supabase no emite códigos de recuperación propios. Propuesta: permitir enrolar dos factores TOTP (dispositivo principal y respaldo) y, como último recurso, que otro administrador elimine el factor mediante la API de administración, con verificación de identidad fuera de banda y registro en auditoría. Requiere al menos dos administradores activos (**decisión del usuario**).

**Ambigüedad explícita — qué docentes requieren 2FA (decisión del usuario).** En la Fase 1 hay tres perfiles: administrador, docente y alumno (Propuesta §04 Perfiles, §07). No existe un subtipo de "docente con privilegios administrativos": el docente gestiona contenido de sus cursos asignados y ve datos de sus alumnos, pero no administra usuarios ni la plataforma. Opciones:
- A. 2FA obligatorio solo para administradores; opcional para docentes y alumnos. Interpretación literal de "perfiles administrativos".
- B. 2FA obligatorio para administradores y todos los docentes. Recomendación de `backend-security`: los docentes modifican contenido publicado y acceden a datos personales y notas de alumnos; una cuenta docente comprometida afecta a todos sus cursos.
- C. Obligatorio para docentes solo si además tienen rol de administrador. Solo aplica si el modelo permite más de un rol por usuario, lo que debe definir `architect` con `product-analyst`.

### 2.6 Cómo se fuerza el 2FA en servidor

- El JWT de Supabase incluye el claim `aal` (`aal1`: solo contraseña; `aal2`: contraseña y TOTP verificados) y la lista de métodos usados.
- Servidor: un único helper de autorización (capa de datos y autorización en `src/`) resuelve usuario, rol, estado activo y `aal`. Para los roles que exigen 2FA, toda página, Server Action y route handler del panel de administración (y del panel docente si se elige la opción B) rechaza sesiones `aal1` y redirige a la verificación TOTP.
- Base de datos: políticas RLS **restrictivas** adicionales sobre las tablas y operaciones administrativas que exigen `aal = 'aal2'` en el JWT cuando el rol del usuario lo requiere. Así, un token `aal1` robado no permite operar ni llamando directamente a la API de datos.
- La comprobación de que el usuario tiene un factor verificado se hace contra Supabase Auth, no contra datos editables por el usuario.

---

## 3. Protección contra automatización y límite de intentos

Fundamento: Propuesta §09 ("Límite de intentos y protección contra automatización en registro e inicio de sesión"). No se elige proveedor definitivo; se presentan opciones.

| Opción | Qué cubre | Estado |
|---|---|---|
| Límites nativos de Supabase Auth (configurables en el panel: envíos de correo por hora, inicios de sesión y registros por IP, verificaciones de token y de MFA) | Login, registro, recuperación, verificación TOTP | Incluido; se ajustan los valores antes de producción |
| Captcha integrado en Supabase Auth (hCaptcha o Cloudflare Turnstile) en registro, login y recuperación | Automatización masiva | **Pendiente de aprobación** (servicio externo) |
| Límite de intentos en la aplicación (por IP y por cuenta) con almacén compartido entre instancias serverless | Endpoints propios: contacto, mensajería, validación de certificados, generación de enlaces firmados | **Pendiente de aprobación** si usa un servicio externo (por ejemplo Redis gestionado); alternativa sin dependencia: tabla de contadores en PostgreSQL, con costo de escritura por solicitud |
| Reglas de firewall o rate limiting de Vercel | Capa de red frente a abuso volumétrico | **Pendiente de aprobación** según plan de Vercel |

Requisitos mínimos independientes del proveedor:
- Respuesta genérica y tiempo de respuesta similar ante éxito o fracaso para no facilitar enumeración.
- Bloqueo progresivo por cuenta tras intentos fallidos consecutivos, sin permitir que un atacante bloquee indefinidamente cuentas ajenas (bloqueo temporal, no permanente).
- Límite específico para verificación TOTP (6 dígitos son fuerza-brutables sin límite).
- La IP del cliente se toma de la cabecera confiable de la plataforma de hosting, no de cabeceras arbitrarias enviadas por el cliente.

---

## 4. Autorización

### 4.1 Modelo de roles

- Roles de Fase 1: `administrador`, `docente`, `alumno` (Propuesta §07). Coordinador y tutor quedan fuera (Fase 2); el modelo debe permitir agregarlos sin rehacer las políticas.
- El rol se guarda en una tabla de la aplicación controlada por la base de datos (diseño de `architect`), **nunca** en `user_metadata` de Supabase, que el usuario puede modificar.
- Si se replica el rol en el JWT (hook de token personalizado o `app_metadata`) para rendimiento, se documenta la latencia de revocación (vigencia del token) en un ADR; los cambios de rol revocan las sesiones del usuario afectado.
- El usuario no puede modificar sus propias columnas sensibles (rol, estado activo, identificadores): se protege con privilegios de columna o con escritura exclusiva mediante funciones de servidor, no solo con la política de fila.
- Cambiar roles o activar/desactivar usuarios es exclusivo del administrador con `aal2` y queda auditado.

### 4.2 Verificación en servidor en cada acción

- Toda página protegida, Server Action y route handler llama al helper de autorización al inicio y aplica el principio de denegación por defecto.
- Cada acción valida además la pertenencia del recurso (por ejemplo, que la lección pertenezca a un curso asignado al docente), no solo el rol. Esto previene IDOR.
- Los identificadores recibidos del cliente nunca se usan para definir "quién soy": el usuario se toma siempre de la sesión verificada.
- Los errores de autorización devuelven respuestas genéricas (403/404) sin revelar si el recurso existe.

### 4.3 Uso restringido de la `service_role` (o clave secreta)

- Se usa solo desde un módulo de servidor marcado como exclusivo de servidor, nunca en Client Components, nunca en variables `NEXT_PUBLIC_*` (CLAUDE.md §4).
- Casos permitidos y acotados: API de administración de Auth (crear o invitar usuarios, bloquear o desbloquear, revocar sesiones, eliminar factores MFA), tareas internas que no tienen usuario (por ejemplo, procesar notificaciones de Bunny). Cada uso se precede de la verificación de rol del usuario que lo origina y se audita.
- Para todo lo demás se usa el cliente con la sesión del usuario, de modo que RLS siempre aplique.
- Se prefieren las nuevas claves de API de Supabase (publicable/secreta) si el proyecto las ofrece, porque permiten rotación sin cambiar el secreto JWT. Procedimiento de rotación documentado.
- Funciones `SECURITY DEFINER`: solo cuando sea imprescindible, con `search_path` vacío o fijo, en un esquema no expuesto por la API, con `EXECUTE` revocado a `PUBLIC` y `anon` y otorgado solo al rol necesario.

### 4.4 Criterios de RLS por entidad

RLS habilitado en todas las tablas del esquema expuesto, sin excepción (CLAUDE.md §4). Por defecto, sin política = sin acceso. Los nombres son conceptuales; el modelo definitivo es de `architect`.

| Entidad | Anónimo | Alumno | Docente | Administrador |
|---|---|---|---|---|
| Perfiles de usuario | Solo datos públicos de docentes vía vista o función con columnas limitadas (sin correo) | Lee y edita sus datos no sensibles | Lee su perfil; lee datos mínimos de alumnos inscriptos en sus cursos asignados | Lee y edita todo (`aal2`), auditado |
| Cursos | Lee cursos publicados (metadatos de catálogo) | Lee publicados; contenido completo solo de cursos inscriptos | Lee y edita solo cursos asignados | Todo (`aal2`) |
| Módulos y lecciones | Solo títulos/estructura si la ficha pública lo requiere (definir con `product-analyst`) | Lee lecciones publicadas de cursos inscriptos con inscripción activa | CRUD en cursos asignados | Todo |
| Materiales (metadatos) | No | Lee de lecciones publicadas de cursos inscriptos | CRUD en cursos asignados | Todo |
| Enlace de clase en vivo (Zoom/Meet) | No | Solo cursos inscriptos | Cursos asignados | Todo |
| Asignaciones docente–curso | No | No | Lee las propias | CRUD, auditado |
| Inscripciones | No | Lee las propias; no crea ni modifica | Lee las de sus cursos | CRUD, auditado (inscripción manual, §04) |
| Progreso por lección | No | Lee y registra el propio, solo en cursos inscriptos | Lee el de alumnos de sus cursos | Lee todo |
| Cuestionarios y preguntas | No | Lee enunciados y opciones de cursos inscriptos **sin** la marca de respuesta correcta | CRUD en cursos asignados | Todo |
| Respuestas correctas | No | Nunca (ni por RLS ni por respuesta del servidor antes de corregir) | Cursos asignados | Todo |
| Intentos y resultados | No | Lee los propios; creación y corrección solo mediante función de servidor | Lee los de sus cursos | Lee todo; correcciones manuales auditadas |
| Certificados | Validación por código mediante función que devuelve solo los campos definidos para la página pública; sin listado | Lee los propios | Lee los de sus cursos | Lee todo; emisión automática por función de servidor |
| Conversaciones y mensajes | No | Solo conversaciones donde participa, vinculadas a un curso inscripto; escribe al docente de ese curso | Solo conversaciones de sus cursos asignados | Lee las que participa y puede iniciar con cualquier usuario (§04 Mensajería); acceso a conversaciones ajenas: **decisión del usuario** |
| Estado de lectura de mensajes | No | Solo marca como leídos los mensajes recibidos | Ídem | Ídem |
| Registro de auditoría | No | No | No | Solo lectura (`aal2`); nadie actualiza ni borra |
| Objetos de Storage (`storage.objects`) | No | Lectura solo mediante URL firmada emitida por el servidor; política de respaldo por ruta del curso | Carga y borrado en rutas de cursos asignados | Todo |

Notas:
- La validez del acceso del alumno exige simultáneamente: perfil activo, inscripción activa, curso publicado y lección publicada.
- La ocultación de columnas (respuestas correctas, correos) no se puede lograr solo con RLS, que es por fila: se resuelve con tablas separadas, vistas con `security_invoker` o funciones que devuelven columnas limitadas.
- Las políticas usan funciones auxiliares estables (por ejemplo, "es docente de este curso", "está inscripto en este curso") con índices en las claves foráneas involucradas, para evitar costos por fila.
- Cada política se verifica con al menos un caso permitido y uno denegado por rol (CLAUDE.md §10); `backend-security` sugiere los casos y `qa-auditor` escribe las pruebas.

### 4.5 Integridad de evaluaciones y certificados

- La corrección se hace en servidor; el cliente nunca recibe respuestas correctas antes de cerrar el intento.
- Cantidad de intentos y tiempo límite se controlan en la base (hora de inicio registrada por el servidor, verificación al entregar, restricción transaccional sobre el número de intentos), no en el navegador.
- Emisión de certificado idempotente: restricción de unicidad por aprobación (instrucciones del director: "sin duplicados por una misma aprobación").
- Código de certificado aleatorio, no secuencial ni derivado de datos del alumno (propuesta: al menos 128 bits de entropía codificados en un alfabeto legible).

---

## 5. Protección de contenidos

Fundamento: Propuesta §04 (acceso restringido a inscriptos; videos protegidos para que no se compartan fuera del campus), §08 (Storage con acceso privado; Bunny con enlaces firmados) y §09 ("Materiales y videos restringidos servidos mediante enlaces firmados y temporales").

### 5.1 Verificación previa a firmar

Antes de emitir cualquier enlace firmado, el servidor verifica, en este orden y contra la base de datos:
1. Sesión válida y usuario activo.
2. El recurso (material o video) existe y pertenece a una lección publicada de un curso publicado.
3. El usuario está inscripto con inscripción activa en ese curso, o es docente asignado, o es administrador.

Si alguna condición falla, la respuesta es genérica y no se emite enlace. La generación de enlaces tiene límite de frecuencia por usuario (§3) para detectar descargas masivas.

### 5.2 Supabase Storage

- Todos los buckets de contenido académico son **privados**. Un bucket público solo para recursos del sitio público que no sean restringidos (por ejemplo, imágenes de portada de cursos publicados o fotos de docentes), si `architect` lo define así.
- Descarga: URL firmada generada en servidor con vencimiento corto (propuesta: entre 60 y 300 segundos; se calibra con archivos grandes), con descarga forzada como adjunto para tipos que el navegador podría interpretar.
- Convención de rutas por curso (por ejemplo, prefijo con el identificador del curso) para que las políticas sobre `storage.objects` actúen como segunda capa.
- El identificador de ruta no es secreto: la protección depende de la firma y de RLS, no de que la ruta sea difícil de adivinar.

### 5.3 Bunny Stream

- **Token authentication** activada en la biblioteca de video: el reproductor embebido solo acepta URLs con token y expiración, calculados en servidor a partir de la clave de seguridad de la biblioteca, el identificador del video y el vencimiento. La fórmula exacta se toma de la documentación vigente de Bunny al implementar.
- Expiración corta, suficiente para iniciar la reproducción (propuesta: del orden de minutos a pocas horas, a calibrar según el comportamiento del reproductor). Cada visita a la lección genera un token nuevo.
- Restricción de dominios permitidos (referrers) al dominio de producción y al de pruebas; acceso directo a los archivos de la CDN bloqueado o también protegido por token.
- La clave de API de Bunny (gestión de videos) y la clave de token (firma de reproducción) son secretos distintos, solo en servidor.
- Carga de videos por docentes o administradores: el servidor crea el video vía API y entrega al navegador una autorización de carga firmada y temporal para ese único video (carga directa reanudable que ofrece Bunny), sin exponer la clave de API.
- Notificaciones de Bunny (estado de codificación) recibidas en un route handler: se valida su autenticidad con el mecanismo que ofrezca Bunny (firma o secreto compartido) y se tratan como entrada no confiable.
- Riesgo residual a comunicar: los enlaces firmados impiden el acceso sin autorización y limitan la reutilización en el tiempo, pero no evitan la grabación de pantalla ni que un alumno inscripto comparta su sesión. El DRM de Bunny (MediaCage) no está en la propuesta y tiene costo adicional: **pendiente de aprobación** si la academia lo requiere.

---

## 6. Datos

### 6.1 Cifrado

- En tránsito: HTTPS obligatorio (Vercel con TLS gestionado, HSTS; §8). Conexiones a Supabase y Bunny siempre por TLS.
- En reposo: cifrado de disco que provee Supabase para base de datos y Storage, y el de Bunny para video. Se documenta como control del proveedor.
- Cifrado a nivel de columna: no se identifican en la Fase 1 datos que lo justifiquen (no hay datos de pago ni documentos de identidad en la propuesta). Si aparecen, se evalúa Supabase Vault en un ADR.
- Contraseñas: las gestiona Supabase Auth con hash; la aplicación nunca las almacena ni las registra.

### 6.2 Validación de entradas

- Todo dato que llega al servidor (Server Actions, route handlers, parámetros de URL, webhooks) se valida con un esquema tipado: tipo, longitud máxima, formato y lista de valores permitidos. La librería de esquemas es una dependencia de base **pendiente de aprobación** (CLAUDE.md §12).
- Se rechazan campos no esperados (no se hace asignación masiva de objetos del cliente a la base).
- Enlaces externos (clase en vivo, materiales de tipo enlace): solo esquema `https`; se rechazan `javascript:`, `data:` y similares. Se muestran con `rel="noopener noreferrer"`.
- La validación en el cliente es solo experiencia de usuario.

### 6.3 Inyección

- Acceso a datos con el cliente de Supabase (consultas parametrizadas por PostgREST). Prohibido construir SQL concatenando entradas.
- Riesgo específico de supabase-js: los filtros que se arman como cadena (por ejemplo, `or(...)` o búsquedas con comodines) no deben recibir entrada del usuario sin escapar; para la búsqueda del catálogo se usan parámetros de función o filtros tipados.
- Funciones en PostgreSQL: sin SQL dinámico; si fuera imprescindible, con `format()` y los especificadores de literal e identificador.
- Correo: los valores de usuario nunca se insertan en cabeceras (asunto, destinatarios) sin validación; se eliminan saltos de línea.

### 6.4 XSS y CSRF

- XSS: React escapa por defecto. Prohibido `dangerouslySetInnerHTML` con contenido de usuarios (mensajes, nombres, descripciones). Si las lecciones o descripciones admiten texto enriquecido o Markdown (definir con `product-analyst`), se sanea con una lista de etiquetas permitidas en servidor (dependencia **pendiente de aprobación**). CSP como defensa en profundidad (§8).
- CSRF: cookies `SameSite=Lax`; las Server Actions de Next.js validan el origen frente al host (se revisa que `allowedOrigins` no se amplíe sin necesidad); los route handlers que modifican estado verifican la cabecera `Origin` y solo aceptan métodos no seguros (nunca cambios de estado por GET).

### 6.5 Carga segura de archivos

En la Fase 1 cargan archivos solo docentes (en cursos asignados) y administradores. Las entregas de alumnos y los adjuntos en mensajes son Fase 2 (Propuesta §04) y no se habilitan.

- Tipos permitidos por lista blanca, coherente con Propuesta §02 y §04 (PDF, documentos, presentaciones, imágenes, audio). Lista exacta: **decisión del usuario** junto con `product-analyst`. Se excluyen HTML, SVG (puede contener scripts), ejecutables, archivos con macros (`.docm`, `.pptm`, `.xlsm`) y comprimidos salvo aprobación.
- Verificación doble: extensión y tipo MIME declarados, más comprobación de la firma del contenido (bytes iniciales) en servidor cuando la carga pasa por él. Los buckets se configuran con tipos MIME permitidos y tamaño máximo.
- Tamaño máximo por tipo (propuesta inicial a confirmar: documentos 50 MB, imágenes 10 MB); los videos van a Bunny, no a Storage.
- Nombres: el servidor genera el nombre almacenado (identificador aleatorio); el nombre original se guarda solo como metadato saneado para mostrar. Sin rutas provistas por el cliente (evita path traversal y sobrescritura).
- Carga directa al bucket mediante URL de carga firmada emitida por el servidor tras verificar permisos, con vencimiento corto.
- Descarga con `Content-Disposition: attachment` y `X-Content-Type-Options: nosniff`.
- Análisis antimalware: Supabase no lo provee de forma nativa; un servicio de escaneo sería **pendiente de aprobación**. Riesgo residual mientras tanto: un docente comprometido podría distribuir un archivo malicioso a sus alumnos; se mitiga con 2FA de docentes (§2.5 opción B), lista blanca estricta y auditoría de cargas.

### 6.6 Datos personales (Ley 25.326)

Fundamento: Propuesta §09. Este plan identifica controles técnicos; la adecuación legal la valida la institución con su asesoría.

- Minimización: se recolectan solo los datos necesarios para la operación académica definida en la matriz de requisitos.
- Consentimiento informado al registrarse o al ser dado de alta: finalidad, responsable y derechos (política de privacidad; su texto es responsabilidad de la institución).
- Derechos de acceso, rectificación y supresión: en la Fase 1 no hay autoservicio previsto en la propuesta; se propone un procedimiento operativo atendido por el administrador y documentado. Cualquier función de autoservicio es cambio de alcance.
- Seguridad y confidencialidad: controles de este plan; acceso por necesidad (RLS).
- Registro de bases de datos ante la autoridad de control (AAIP) y transferencia internacional (Supabase, Vercel y Bunny alojan datos fuera de Argentina según la región elegida): **decisión del usuario** con asesoría legal. Se recomienda elegir la región de Supabase más cercana disponible y documentarla.
- Retención: plazos de conservación de cuentas desactivadas, mensajes y registros de auditoría: **decisión del usuario**.
- Los datos personales no se envían a herramientas de monitoreo sin depurar (§8.3) y nunca aparecen en mensajes de error ni en URLs.

### 6.7 Correo

- Supabase Auth requiere un SMTP propio para producción (el servicio de correo por defecto tiene límites muy bajos y no es apto para usuarios reales). Los correos de la aplicación (inscripción, certificado emitido, aviso de mensaje nuevo; Propuesta §04) también requieren un proveedor de envío. Proveedor: **pendiente de aprobación**; la cuenta es de la institución (Propuesta §11).
- Dominio de envío con SPF, DKIM y DMARC configurados.
- Notificación de mensaje nuevo: se propone no incluir el contenido del mensaje, solo un aviso con enlace a la plataforma (evita fuga de datos por correo). **Decisión del usuario** si se desea incluir un extracto.
- Plantillas sin datos sensibles ni tokens reutilizables; enlaces a rutas de la aplicación propia.
- Formulario de contacto (si envía correo): límite de intentos, captcha según §3, destinatario fijo en servidor, contenido tratado como texto plano.

### 6.8 Página pública de validación de certificados

- Consulta exclusivamente por código completo; sin listados, sin búsqueda por nombre.
- Devuelve solo los campos definidos para validar (Propuesta §13: "datos a validar" pendiente; **decisión del usuario**). Propuesta mínima: nombre del titular, curso, fecha de emisión y estado.
- Límite de consultas por IP contra enumeración. Respuesta idéntica para código inexistente y formato inválido.

### 6.9 Secretos y entornos

- Secretos solo en variables de entorno por entorno (desarrollo local, pruebas/preview y producción), con valores distintos en cada uno. `.env.example` sin valores reales (lo mantiene `architect`).
- Solo la URL de Supabase y la clave pública/anónima pueden ser `NEXT_PUBLIC_*`. Todo lo demás (clave de servicio, claves de Bunny, credenciales de correo, secreto del captcha) es solo de servidor.
- Proyectos de Supabase separados para pruebas y producción (Propuesta §06 y §10: entorno de pruebas separado de producción). Las previews de Vercel nunca apuntan a la base de producción.
- Variables marcadas como sensibles en Vercel. Acceso a los paneles de Vercel, Supabase, Bunny, GitHub y correo con 2FA obligatorio para todas las personas con acceso.
- Procedimiento de rotación documentado para cada secreto y rotación inmediata ante sospecha de exposición.
- Escaneo de secretos en el repositorio (GitHub secret scanning y push protection) y alertas de dependencias vulnerables: configuración de GitHub, **decisión del usuario** al crear el repositorio.

---

## 7. Auditoría

Fundamento: Propuesta §04 Perfiles ("registro de acciones administrativas") y §09 Operación ("Registro de acciones administrativas para trazabilidad").

### 7.1 Acciones registradas (Fase 1)

- Usuarios: alta, edición de datos, invitación, activación, desactivación, cambio de rol.
- Seguridad de cuentas: eliminación de factores 2FA por un administrador, revocación de sesiones.
- Académicas: creación, edición, publicación, despublicación y eliminación de cursos, módulos, lecciones, materiales y cuestionarios; asignación y retiro de docentes; inscripción y baja de alumnos.
- Evaluaciones y certificados: emisión de certificados (automática, con referencia al intento que la originó) y cualquier modificación administrativa de intentos o notas.
- Mensajería: inicio de conversación por un administrador con un usuario (metadatos, no contenido).
- Usos de la clave de servicio originados por una acción de usuario.
- Los inicios de sesión y eventos de Auth quedan en el registro de auditoría propio de Supabase Auth; su retención depende del plan.

Qué cambios docentes de contenido se registran (además de los del administrador) se confirma con `product-analyst`; la propuesta exige como mínimo las administrativas.

### 7.2 Datos de cada registro

Identificador del actor y su rol al momento de la acción, acción (catálogo cerrado), tipo e identificador de la entidad afectada, fecha y hora asignadas por la base de datos, resultado, y un resumen de cambios (valores anteriores y nuevos de campos relevantes). Nunca contraseñas, tokens, secretos ni contenido de mensajes. IP y agente de usuario son datos personales: se incluyen solo si se aprueba y con plazo de retención definido (§6.6).

### 7.3 Protección contra alteración

- La escritura se hace desde la base (disparadores sobre las tablas auditadas o función dedicada), para que el registro no dependa de que el código de la aplicación lo recuerde.
- Sin políticas ni privilegios de `UPDATE`/`DELETE` para ningún rol de la API (`anon`, `authenticated`); un disparador rechaza actualizaciones y borrados.
- Lectura solo para administradores con `aal2`.
- Riesgo residual: un rol con privilegios de superusuario de base (o la clave de servicio) podría alterarlo. Mitigaciones propuestas: encadenamiento por hash entre registros para que cualquier alteración sea detectable, y exportación periódica a un almacenamiento externo de solo agregado (**pendiente de aprobación**).

---

## 8. Configuración de Vercel, cabeceras y monitoreo

### 8.1 Cabeceras de seguridad

| Cabecera | Valor propuesto |
|---|---|
| `Strict-Transport-Security` | `max-age` de al menos un año con `includeSubDomains`; `preload` solo cuando el dominio definitivo esté estable |
| `Content-Security-Policy` | `default-src 'self'`; scripts con nonce; `frame-src` limitado al dominio del reproductor de Bunny; `connect-src` a Supabase y servicios aprobados; `img-src` y `media-src` a orígenes necesarios; `object-src 'none'`; `base-uri 'self'`; `form-action 'self'`; `frame-ancestors 'none'`. Se empieza en modo reporte en pruebas. El uso de nonce obliga a renderizado dinámico; el balance con el sitio público estático se define en ADR con `architect` |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` (evita filtrar rutas con tokens a terceros) |
| `Permissions-Policy` | Deshabilitar cámara, micrófono, geolocalización y similares no usados |
| `X-Frame-Options` | `DENY` (compatibilidad con navegadores antiguos) |
| `Cross-Origin-Opener-Policy` | `same-origin` |
| `X-Powered-By` | Deshabilitado |

### 8.2 Vercel

- Entornos: producción (rama principal) y pruebas/preview, cada uno con su proyecto de Supabase y sus variables.
- Protección de despliegues de preview (no indexables y con acceso restringido).
- URLs de redirección permitidas en Supabase Auth: lista explícita por entorno; comodines solo en el proyecto de pruebas.
- Páginas de error propias sin trazas; `poweredByHeader` desactivado; mapas de código fuente no públicos en producción.
- Protección de rama en GitHub (revisión previa a fusionar en la rama de producción).

### 8.3 Monitoreo de errores y disponibilidad

Fundamento: Propuesta §09 ("Monitoreo de errores y disponibilidad de la aplicación").
- Base sin dependencias nuevas: registros de Vercel (retención según plan) y registros, métricas y asesores de seguridad y rendimiento de Supabase.
- Seguimiento de errores con agrupación y alertas (por ejemplo, Sentry): **pendiente de aprobación**. Si se aprueba, con depuración de datos personales y tokens antes del envío.
- Monitoreo externo de disponibilidad con alertas: **pendiente de aprobación** (servicio externo o función de Vercel según plan).
- Alertas de seguridad mínimas: picos de inicios de sesión fallidos, errores de autorización repetidos por usuario, generación masiva de enlaces firmados, cambios de rol.

---

## 9. Respaldos y restauración

Fundamento: Propuesta §09 ("Copias de seguridad automáticas y prueba de restauración antes del lanzamiento").

### 9.1 Qué ofrece Supabase (a verificar contra el plan contratado)

- Plan gratuito: no apto para producción (sin respaldos diarios descargables y con pausa de proyectos inactivos).
- Planes pagos: respaldos diarios automáticos con retención según plan; recuperación a un punto en el tiempo (PITR) como complemento pago.
- **Los respaldos de base de datos no incluyen los archivos de Storage** (solo sus metadatos). Los videos de Bunny tampoco forman parte.
- Plan de Supabase para producción y PITR: **pendiente de aprobación** (costo de terceros, Propuesta §12).

### 9.2 Respaldos complementarios propuestos

- Volcado lógico periódico de la base con la CLI de Supabase, cifrado y guardado fuera de Supabase: **pendiente de aprobación** (almacenamiento externo).
- Copia de los buckets de Storage hacia un almacenamiento externo: **pendiente de aprobación**.
- Videos: la academia conserva los originales (Propuesta §11, la producción de contenido es de la institución); se documenta como responsabilidad operativa.
- Objetivos de recuperación (RPO y RTO): **decisión del usuario**.

### 9.3 Procedimiento y prueba de restauración (antes de producción)

1. Restaurar el último respaldo en un proyecto separado (nunca sobre producción).
2. Verificar: conteo de filas por tabla, RLS habilitado en todas las tablas, políticas presentes, funciones y disparadores de auditoría activos, usuarios de Auth con su rol, inicio de sesión con 2FA de una cuenta de prueba.
3. Restaurar una muestra de objetos de Storage y comprobar que las URLs firmadas funcionan.
4. Comprobar que los identificadores de video de Bunny referenciados siguen reproduciéndose.
5. Medir el tiempo total y comparar con el RTO; registrar el resultado, fecha y responsable en `docs/`.
6. La restauración la ejecuta el coordinador con autorización; `backend-security` redacta el procedimiento detallado.

---

## 10. Previsión para la Fase 3 (laboratorios)

Solo principios; el diseño de infraestructura se hace en una fase propia (Propuesta §04 Laboratorios, §09 Operación; instrucciones del director: nunca ejecutar máquinas vulnerables en el servidor del campus o la administración).

- Infraestructura separada de la plataforma: otra red y otra cuenta o proyecto de nube; sin acceso de red desde los laboratorios a Supabase, Vercel ni a la red de administración.
- Sin salida libre a internet desde los entornos de práctica; solo destinos explícitamente permitidos.
- Límites de CPU, memoria, disco, cantidad de procesos y duración por sesión; destrucción automática al finalizar o al vencer el tiempo.
- La plataforma se comunica con el orquestador de laboratorios mediante una API autenticada y de mínimos privilegios; los laboratorios nunca reciben credenciales de la plataforma ni de la base.
- Validación de banderas CTF en el servidor de la plataforma, sin exponer las soluciones en el cliente.
- Registro de sesiones, monitoreo de consumo y costos (Propuesta §05 Fase 3).
- El modelo de datos de Fase 1 no debe impedir agregar entidades de laboratorio; ningún componente de Fase 1 ejecuta código provisto por alumnos.

---

## 11. Checklist de revisión de seguridad previa a producción

Autenticación y sesiones
- [ ] Confirmación de correo obligatoria; modalidad de registro aplicada según la decisión del usuario.
- [ ] Política de contraseñas configurada en Supabase Auth.
- [ ] Mensajes genéricos en login, registro y recuperación (sin enumeración).
- [ ] Límites de Supabase Auth ajustados; captcha y límites de aplicación según lo aprobado; límite de verificación TOTP probado.
- [ ] 2FA obligatorio aplicado a los roles definidos; sesión `aal1` rechazada en servidor y en RLS para esos roles (caso denegado verificado).
- [ ] La recuperación de contraseña no omite el 2FA.
- [ ] Desactivar un usuario revoca sus sesiones y deniega acceso aun con JWT vigente.
- [ ] Redirección posterior al login limitada a rutas internas.
- [ ] URLs de redirección de Supabase sin comodines en producción.

Autorización y datos
- [ ] RLS habilitado en el 100 % de las tablas expuestas (verificado con consulta al catálogo y con el asesor de seguridad de Supabase sin alertas críticas).
- [ ] Caso permitido y denegado por rol verificado para cada tabla y política.
- [ ] El usuario no puede modificar su rol ni su estado activo (probado contra la API de datos directamente).
- [ ] Respuestas correctas de cuestionarios inaccesibles para alumnos por cualquier vía.
- [ ] Intentos, tiempo límite y emisión única de certificado controlados en base de datos.
- [ ] `service_role` ausente del bundle del cliente (búsqueda en el build) y de variables `NEXT_PUBLIC_*`.
- [ ] Funciones `SECURITY DEFINER` con `search_path` fijo y `EXECUTE` restringido.
- [ ] Validación con esquemas en todas las Server Actions y route handlers.
- [ ] Sin `dangerouslySetInnerHTML` con contenido de usuario; enlaces externos solo `https`.
- [ ] Errores al usuario sin trazas, SQL ni identificadores internos.

Contenidos
- [ ] Todos los buckets de contenido privados; URLs firmadas con vencimiento corto.
- [ ] Alumno no inscripto no obtiene enlace de material ni de video (caso denegado verificado); enlace vencido rechazado.
- [ ] Token authentication de Bunny activa y dominios permitidos configurados; URL sin token rechazada.
- [ ] Lista blanca de tipos y tamaño máximo aplicados en bucket y servidor; SVG/HTML rechazados.

Operación
- [ ] Cabeceras de seguridad presentes en producción (verificadas con una herramienta de análisis de cabeceras).
- [ ] Entornos separados; previews sin acceso a la base de producción y protegidas.
- [ ] 2FA activo en las cuentas de Vercel, Supabase, Bunny, GitHub y proveedor de correo.
- [ ] SPF, DKIM y DMARC del dominio de correo.
- [ ] Registro de auditoría: acciones del §7.1 registradas; actualización y borrado rechazados.
- [ ] Respaldos activos según plan y prueba de restauración ejecutada y documentada (§9.3).
- [ ] Monitoreo de errores y disponibilidad operativo con alertas a un responsable.
- [ ] Auditoría de dependencias sin vulnerabilidades altas o críticas sin tratar.
- [ ] Política de privacidad publicada y decisiones de Ley 25.326 resueltas por la institución.
- [ ] Revisión de seguridad de `backend-security` y veredicto de `qa-auditor` sobre permisos por perfil.

---

## 12. Resumen de decisiones y aprobaciones pendientes

Decisiones del usuario:
1. Autorregistro público de alumnos o solo alta por el administrador (§2.1).
2. Qué docentes requieren 2FA (§2.5, opciones A/B/C; recomendación: B).
3. Cantidad mínima de administradores y procedimiento ante pérdida del factor TOTP (§2.5).
4. Si el administrador puede leer conversaciones en las que no participa (§4.4).
5. Lista exacta de tipos de archivo y tamaños máximos (§6.5).
6. Campos visibles en la validación pública de certificados (§6.8).
7. Contenido de los avisos por correo de mensajes nuevos (§6.7).
8. Ley 25.326: registro ante la AAIP, transferencia internacional, región de datos y plazos de retención (§6.6).
9. RPO/RTO y planes de Supabase y Vercel para producción (§9).
10. Registro de IP y agente de usuario en auditoría (§7.2).

Pendientes de aprobación (servicios o dependencias):
- `@supabase/ssr` y librería de validación de esquemas (dependencias de base).
- Captcha (hCaptcha o Turnstile), almacén para rate limiting de la aplicación y reglas de firewall de Vercel.
- Proveedor SMTP / envío de correos transaccionales.
- Seguimiento de errores y monitoreo de disponibilidad.
- Funciones de Supabase según plan: contraseñas filtradas, límites de sesión, PITR.
- Saneador de HTML/Markdown, si se admite texto enriquecido.
- Escaneo antimalware de archivos cargados.
- Almacenamiento externo para respaldos y para exportar la auditoría.
- DRM de Bunny (solo si la academia lo exige).
