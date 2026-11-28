# Plan de pruebas — Fase 1

Autor: `qa-auditor`. Etapa 1 (análisis). Fecha: 2026-11-28.
Fuentes: `docs/Propuesta.pdf` v1.1 ("Propuesta §NN"), `CLAUDE.md` §4, §8, §10, `docs/plan-de-desarrollo/instrucciones-del-director.md`.
Los criterios de aceptación funcionales por módulo están en `docs/requisitos/` (`product-analyst`). Este plan define cómo se verifican; no agrega requisitos.

Las herramientas mencionadas son candidatas: ninguna está instalada ni aprobada (ver §11).

## 1. Principios

- Ningún criterio se considera verificado sin evidencia (§12).
- Los permisos se prueban contra PostgreSQL real (Supabase local descartable). No se simula Supabase en pruebas de autorización.
- Los servicios externos (Bunny Stream, proveedor de correo) se simulan solo en su frontera HTTP o SMTP; la lógica propia (firma, armado del correo, decisión de envío) se ejecuta real.
- Cada rol relevante tiene al menos un caso permitido y uno denegado por recurso (`CLAUDE.md` §10.4).
- Una prueba omitida (`skip`, `todo`, `only`) impide el veredicto APROBADO.
- Sin correos reales, sin bases remotas o compartidas, sin datos de producción en pruebas.

## 2. Niveles de prueba

| Nivel | Objetivo | Qué cubre en Fase 1 | Herramienta candidata |
|---|---|---|---|
| Unitarias | Lógica pura sin E/S | Corrección automática de opción múltiple y verdadero/falso; cálculo de nota y aprobación contra nota mínima; cálculo de vencimiento del intento; cálculo de porcentaje de progreso y "siguiente lección"; generación de firma de Bunny y de expiración; generación y formato del código de certificado; esquemas de validación de entrada; validación de rutas de redirección internas; armado del contenido de cada correo | Vitest |
| Integración | Capa de datos y acciones de servidor contra Supabase local | Acciones de servidor con sesión de cada rol; funciones SQL (envío de intento, emisión de certificado, registro de progreso); restricciones únicas; triggers de auditoría; generación de enlaces firmados de Storage; encolado o envío de correos hacia captura local | Vitest + `@supabase/supabase-js` contra `supabase start` |
| Base de datos (RLS) | Políticas por rol en PostgreSQL | Todas las tablas del esquema `public` y `storage.objects`; casos permitidos y denegados por rol y operación (§4) | pgTAP vía `supabase test db` |
| E2E | Recorridos completos en navegador | Recorridos de §3 en Chromium, con viewports mobile, tablet y desktop | Playwright |
| Seguridad | OWASP Top 10 aplicado (`docs/qa/criterios-transversales.md` §2) | IDOR por manipulación de IDs; acceso sin sesión; sesión `aal1` en rutas administrativas; enumeración de usuarios; redirección abierta; XSS almacenado; secretos en el bundle; cabeceras de seguridad; dependencias vulnerables | Playwright y Vitest (casos dirigidos), `npm audit`, búsqueda de secretos en `.next/` y en el repositorio; escaneo DAST opcional (§11) |
| Accesibilidad | `CLAUDE.md` §7 | Análisis automático por página en los recorridos E2E; navegación completa por teclado en login, lección, cuestionario y mensajería; foco visible; etiquetas de formularios | `@axe-core/playwright`; reglas a11y del linter de Next.js |
| Responsive | Mobile, tablet, desktop (Propuesta §02, §04) | Recorridos del alumno en 375×667, 768×1024 y 1440×900; sin desbordamiento horizontal; reproductor y cuestionario usables en mobile | Playwright (viewports). La revisión visual final la hace el director en navegador |
| Rendimiento básico | `CLAUDE.md` §5 | Lighthouse en página principal, catálogo, ficha de curso y lección (build de producción); listados paginados; tiempo de respuesta de reportes con seed de volumen; ausencia de N+1 (conteo de consultas por request en integración) | Lighthouse CI o Lighthouse de Chrome DevTools; logs de PostgreSQL local |

## 3. Recorridos E2E de Fase 1

Cada recorrido incluye su variante de error o vacío cuando corresponde.

1. Visitante: página principal → catálogo con búsqueda y filtros (con y sin resultados) → ficha de curso → instructores → preguntas frecuentes → contacto (Propuesta §04 "Sitio público").
2. Autenticación: registro (condicionado a la definición de modalidad de acceso, riesgo R-F02) → correo capturado → inicio de sesión → recuperación de contraseña → cierre de sesión. Credenciales inválidas muestran mensaje genérico.
3. Administrador con 2FA: inicio de sesión con TOTP → alta de alumno → alta de docente → creación de curso con módulos y lecciones (video, PDF, presentación, imagen, enlace, enlace de clase en vivo) → asignación de docente → publicación → inscripción manual del alumno → correo de inscripción capturado. Variante: administrador sin segundo factor es rechazado en servidor.
4. Docente: ve solo sus cursos asignados → edita contenido de su curso → intenta editar un curso no asignado (denegado) → responde una consulta.
5. Alumno: panel con sus cursos y progreso → lección de video → descarga de material → avance por lección → cierre y reingreso retoma en la última lección → cuestionario aprobado → certificado emitido → correo de certificado capturado → página pública de validación con el código.
6. Alumno: cuestionario desaprobado → nuevo intento → agotamiento de intentos (bloqueo) → vencimiento del tiempo límite.
7. Mensajería: alumno escribe desde una lección → docente recibe aviso por correo (capturado) y ve el mensaje en no leídos → responde → alumno recibe aviso → historial en ambos lados. Administrador escribe a un usuario cualquiera.
8. Reportes: administrador consulta progreso por alumno y por curso, inscriptos y egresados; los valores coinciden con los datos sembrados.
9. Desactivación: el administrador desactiva al alumno → el alumno pierde acceso al campus y a enlaces firmados nuevos.
10. Registro de acciones: cada acción administrativa de los recorridos 3, 8 y 9 aparece en el registro con autor, acción, fecha y objeto.

## 4. RLS y permisos por rol

### Entorno

- Base Supabase local descartable (`supabase start`, `supabase db reset`). Las migraciones las redacta `backend-security`; se aplican en la base local solo con autorización del usuario transmitida por el director (`CLAUDE.md` §9).
- Bloqueo actual: Docker no responde (riesgo R-Q01). Hasta resolverlo, todo resultado de RLS es NO VERIFICABLE.

### Método

- pgTAP en `supabase/tests/` o `tests/db/` (ubicación a definir por `architect`; si va en `supabase/`, la escribe QA con permiso explícito del director). Cada prueba se ejecuta en una transacción que se revierte.
- Suplantación de rol por prueba: `set local role authenticated` (o `anon`) y `set local request.jwt.claims` con `sub`, `role` y `aal` del usuario de prueba.
- Prueba de inventario: falla si alguna tabla del esquema `public` tiene `relrowsecurity = false` o no tiene políticas.
- Prueba de privilegios: `anon` sin privilegios de escritura en ninguna tabla; ninguna función `security definer` sin `search_path` fijo.
- Complemento en integración: las mismas operaciones a través de acciones de servidor con sesiones reales de cada rol, para verificar la capa de servidor de forma independiente de RLS (`CLAUDE.md` §4: dos capas).

### Perfiles de prueba

`anon` (visitante), `alumno_A` (inscripto en curso 1), `alumno_B` (inscripto en curso 2), `alumno_inactivo`, `docente_1` (asignado al curso 1), `docente_2` (asignado al curso 2), `admin_aal2`, `admin_aal1` (sin segundo factor verificado).

### Matriz mínima de casos

Los nombres de tablas son conceptuales; se ajustan al modelo de `architect`.

| Recurso | Permitido | Denegado |
|---|---|---|
| Cursos publicados (catálogo) | `anon` lee cursos publicados | `anon` lee borradores; `anon` escribe |
| Cursos y lecciones (edición) | `docente_1` edita curso 1; `admin_aal2` edita cualquiera | `docente_1` edita curso 2; `alumno_A` edita; `admin_aal1` edita |
| Contenido de lecciones | `alumno_A` lee lecciones publicadas del curso 1 | `alumno_A` lee lecciones del curso 2; `alumno_A` lee lecciones en borrador del curso 1; `alumno_inactivo` lee |
| `storage.objects` (materiales) | `alumno_A` obtiene enlace firmado de material del curso 1 | `alumno_A` sobre curso 2; `anon`; ruta pública del bucket |
| Inscripciones | `admin_aal2` crea; `alumno_A` lee las propias | `alumno_A` se inscribe solo (si la modalidad no lo permite, R-F02); `alumno_A` lee las de `alumno_B`; `docente_1` inscribe |
| Progreso | `alumno_A` registra y lee el propio; `docente_1` lee el de alumnos del curso 1; `admin_aal2` lee todos | `alumno_A` lee o modifica el de `alumno_B`; `docente_1` lee progreso del curso 2 |
| Evaluaciones y preguntas | `docente_1` crea en curso 1; `alumno_A` lee preguntas sin la respuesta correcta | `alumno_A` lee la columna de respuesta correcta; `docente_2` edita evaluación del curso 1 |
| Intentos | `alumno_A` inicia y envía dentro del límite | `alumno_A` envía tras el vencimiento; supera la cantidad de intentos; modifica la nota; lee intentos de `alumno_B` |
| Certificados | `alumno_A` lee los propios; `anon` valida por código | `alumno_A` inserta un certificado; `anon` lista certificados; `alumno_A` lee los de `alumno_B` |
| Mensajes | `alumno_A` escribe a `docente_1` en el curso 1; `docente_1` responde; `admin_aal2` escribe a cualquiera | `alumno_A` escribe a `docente_2`; `alumno_A` lee conversaciones de `alumno_B`; `docente_2` lee conversaciones del curso 1 |
| Usuarios y roles | `admin_aal2` crea, edita, activa y desactiva | `alumno_A` cambia su propio rol; `docente_1` cambia roles; `admin_aal1` cambia roles |
| Registro de auditoría | `admin_aal2` lee; acciones administrativas insertan registro | cualquier rol actualiza o borra registros; `docente_1` y `alumno_A` leen |
| Reportes | `admin_aal2` lee todos | `alumno_A` lee reportes; `docente_1` lee reportes de cursos no asignados (si los reportes para docentes están en alcance, a confirmar en `docs/requisitos/`) |

## 5. Enlaces firmados de video y materiales

Propuesta §04 "Video", §09 "Datos y contenidos"; instrucciones del director, "Seguridad".

Materiales (Supabase Storage):
- Unitaria o integración: los buckets de materiales son privados (`public = false`).
- Integración: la acción que firma verifica sesión, inscripción activa y curso y lección publicados antes de llamar a `createSignedUrl`; casos permitido y denegado por perfil.
- Integración: el enlace firmado funciona antes del vencimiento y responde error después (expiración corta configurada para la prueba).
- Integración: el enlace firmado de un objeto no sirve para otro objeto (alteración del path o del token).
- Seguridad: la URL pública `/storage/v1/object/public/...` del objeto responde error.
- Seguridad: tipos MIME fuera de la lista blanca son rechazados en la carga; descargas servidas con `Content-Disposition` adecuado.

Video (Bunny Stream):
- Unitaria: la función de firma produce el mismo token que un cálculo independiente con vectores fijos (clave, ID de video, expiración); cambia si cambia cualquiera de los tres.
- Unitaria: la expiración generada respeta el máximo configurado.
- Integración: la acción que devuelve la URL de reproducción deniega a `anon`, a `alumno_B` sobre video del curso 1, a `alumno_inactivo` y sobre lecciones en borrador.
- Integración: la clave de firma no aparece en la respuesta, en el HTML ni en el bundle.
- Entorno de pruebas real (requiere cuenta de Bunny de la institución, R-D01): token vencido rechazado por Bunny; token alterado rechazado; reproducción embebida desde un dominio no permitido rechazada; calidad adaptable disponible. Sin cuenta, estos casos quedan NO VERIFICABLE.
- Alcance a informar: la protección no impide la grabación de pantalla (R-T06).

## 6. Unicidad de certificados

Propuesta §04 "Certificados"; instrucciones del director: "Sin duplicados por una misma aprobación".

- Base de datos: existe restricción única que impide dos certificados por la misma aprobación (clave a definir con el modelo de datos; previsiblemente alumno y curso).
- Integración: aprobar el curso emite exactamente un certificado; aprobar un nuevo intento con mejor nota no emite un segundo; reenviar la misma solicitud no duplica.
- Concurrencia: N solicitudes de emisión simultáneas (por ejemplo, 20 con `Promise.all` contra la base local) dejan un único registro y no producen errores visibles al usuario.
- Correo: se captura un solo correo de certificado emitido por aprobación.
- Código: único por restricción; longitud y alfabeto con entropía suficiente para impedir enumeración; prueba de colisión sobre una muestra grande generada en unitaria.
- Página pública: código válido muestra solo los datos acordados (pendiente Propuesta §13 "Certificados"); código inexistente muestra estado de "no encontrado" sin revelar información; respuesta idéntica en tiempo y forma para códigos inválidos de distinto formato.
- Bloqueo: el criterio de aprobación del curso está pendiente (R-F01). Sin definición, las pruebas de emisión automática no tienen oráculo.

## 7. Intentos de evaluación con tiempo límite

Propuesta §04 "Evaluaciones"; instrucciones del director: "Registro consistente de intentos y resultados".

- Unitaria: corrección automática para opción múltiple (una correcta, ninguna marcada, opción inexistente) y verdadero/falso; nota y comparación con la nota mínima en el límite exacto.
- Integración: el inicio del intento registra hora de inicio y vencimiento con el reloj de la base; el cliente no puede fijarlos.
- Integración: envío dentro del plazo se acepta; envío posterior al vencimiento se rechaza o se procesa según la regla que se defina (R-F04). Para no depender del reloj real, se prueba con un tiempo límite corto o manipulando la hora de inicio desde un rol con permiso en la transacción de prueba.
- Integración: el intento número N+1 se rechaza cuando la cantidad máxima es N; los intentos agotados no se reabren desde el cliente.
- Integración: dos envíos simultáneos del mismo intento producen un único resultado (idempotencia).
- Integración: el alumno no puede leer las respuestas correctas antes ni durante el intento; la nota se calcula en servidor y el cliente no puede enviarla.
- Integración: un intento no se puede iniciar en evaluaciones de cursos no inscriptos ni en evaluaciones no publicadas.
- E2E: el temporizador visible coincide con el vencimiento del servidor; al recargar la página el tiempo restante no se reinicia.

## 8. Mensajería y correos

Propuesta §04 "Mensajería interna" y "Comunicación".

Mensajería:
- Integración y RLS según la matriz de §4.
- Integración: cada mensaje queda vinculado al curso y, si corresponde, a la lección; el contador de no leídos se actualiza al leer; el historial respeta el orden.
- Seguridad: contenido con HTML o scripts se muestra escapado (XSS almacenado).
- Fuera de alcance de Fase 1 y verificado como ausente: adjuntos, chat en tiempo real, mensajes grupales.

Correos (sin envíos reales):
- Desarrollo y pruebas: correos de Supabase Auth (registro, recuperación) capturados por el servidor de correo local que incluye `supabase start` (Inbucket/Mailpit, según versión de la CLI). Los correos propios de la aplicación (inscripción, certificado emitido, mensaje nuevo) se dirigen por configuración de entorno al mismo SMTP local o a un adaptador de captura en pruebas; nunca al proveedor real.
- Integración: cada evento dispara exactamente un correo al destinatario correcto; se verifica destinatario, asunto, enlaces (dominio correcto, sin tokens de otros usuarios) y ausencia de datos sensibles innecesarios.
- Integración: un fallo del proveedor de correo no revierte la operación de negocio ni se traga en silencio (queda registrado según la estrategia de errores de `architect`).
- Unitaria: plantillas escapan los datos del usuario.
- Entorno de pruebas remoto: verificación manual de entrega con proveedor real y SPF/DKIM/DMARC, solo con direcciones de prueba de la institución y con autorización (R-D03).

## 9. Prueba de restauración de respaldos (antes de producción)

Propuesta §09 "Operación": "Copias de seguridad automáticas y prueba de restauración antes del lanzamiento".

Procedimiento a ejecutar por el director con autorización del usuario, y a auditar por QA con evidencia:

1. Confirmar que el plan de Supabase del proyecto de producción o de pruebas tiene respaldos automáticos habilitados y su frecuencia y retención (R-D04, R-S08).
2. Poblar el entorno de pruebas (nunca producción) con datos identificados como de prueba que cubran todas las tablas.
3. Registrar una línea base: cantidad de filas por tabla, suma de verificación de columnas clave (por ejemplo, `md5(string_agg(...))` ordenado por clave primaria), lista de políticas RLS (`pg_policies`), funciones, triggers y extensiones, y lista de objetos de Storage con tamaño.
4. Obtener el respaldo (respaldo automático del panel o `supabase db dump` de esquema, datos y roles).
5. Restaurar en un proyecto o base descartable distinta del origen.
6. Comparar contra la línea base: conteos, sumas de verificación, políticas, funciones y triggers idénticos; RLS habilitado en todas las tablas.
7. Repetir las pruebas pgTAP de RLS contra la base restaurada.
8. Verificar el respaldo de Storage por separado (los objetos no están en el volcado de la base) y que las referencias de la base a objetos de Storage y a videos de Bunny siguen siendo válidas.
9. Medir el tiempo total de restauración y documentar el procedimiento paso a paso.
10. Destruir la base restaurada.

Criterio: restauración completa sin diferencias, con evidencia de cada paso. Si no se puede ejecutar, el criterio de despliegue queda NO VERIFICABLE y bloquea el pase a producción.

## 10. Entornos y datos de prueba

| Entorno | Uso | Datos | Restricciones |
|---|---|---|---|
| Local | Unitarias, integración, pgTAP, E2E | Seeds de `supabase/seed.sql` y fixtures de `tests/` | Base descartable; requiere Docker (bloqueado, R-Q01) |
| Pruebas remoto (Vercel preview + proyecto Supabase de pruebas) | Revisión de la institución (Propuesta §06), integración real con Bunny y correo, ensayo de restauración | Seeds de prueba y el curso de prueba de la institución | Proyecto Supabase separado de producción; variables de entorno propias; QA no modifica datos sin autorización |
| Producción | Uso real | Solo datos reales | Sin seeds, sin usuarios de prueba, sin pruebas destructivas; solo pruebas de humo de lectura autorizadas |

Reglas de datos de prueba:
- Todo dato sembrado lleva una marca reconocible (por ejemplo, correos en un dominio reservado como `@example.test` y nombres con prefijo "[PRUEBA]").
- Los usuarios de prueba se crean por script con contraseñas generadas en el momento, no versionadas.
- Antes del lanzamiento, consulta de verificación en producción: cero registros con la marca de prueba.
- Nunca se usan datos personales reales en fixtures.

## 11. Herramientas candidatas (pendientes de aprobación, no instaladas)

| Herramienta | Uso | Observación |
|---|---|---|
| Vitest | Unitarias e integración | Compatible con TypeScript `strict` |
| Playwright (`@playwright/test`) | E2E, viewports, casos de seguridad dirigidos | Descarga navegadores |
| `@axe-core/playwright` | Accesibilidad automática | Complementa la revisión manual |
| pgTAP vía `supabase test db` | Pruebas de RLS | Incluido en la CLI de Supabase; requiere Docker |
| Servidor de correo local de Supabase (Inbucket/Mailpit) | Captura de correos | Incluido en `supabase start`; requiere Docker |
| MSW | Simular la API HTTP de Bunny y del proveedor de correo en integración | Solo frontera externa |
| Lighthouse CI | Rendimiento y accesibilidad básicos | Alternativa sin instalación: Lighthouse de Chrome DevTools |
| `npm audit` | Dependencias vulnerables | Incluido en npm |
| Gitleaks | Secretos en el repositorio | Binario externo |
| OWASP ZAP (escaneo base) | DAST sobre el entorno de pruebas | Requiere Docker o instalación; opcional |

La propuesta formal de dependencias corresponde a `architect` en la etapa de fundación (`CLAUDE.md` §12).

## 12. Formato de evidencia

Cada verificación informada en `docs/qa/` incluye:

- Criterio o caso verificado, con referencia (Propuesta §NN, archivo de `docs/requisitos/`, `CLAUDE.md` §NN).
- Comando exacto y directorio de ejecución.
- Código de salida.
- Pruebas pasadas, fallidas y omitidas.
- Fragmento relevante de la salida, sin editar.
- Entorno: versión de Node, de la CLI de Supabase, commit o estado del árbol de trabajo, fecha.
- Para E2E: navegador, viewport y ruta a capturas o trazas de fallos.
- Veredicto: APROBADO, CON OBSERVACIONES, RECHAZADO o NO VERIFICABLE.

Los defectos se registran con: archivo, pasos para reproducir, resultado esperado, resultado obtenido, severidad (Crítica, Alta, Media, Baja) y agente responsable sugerido.

Informes: `docs/qa/informes/NNNN-modulo-o-etapa.md`.
