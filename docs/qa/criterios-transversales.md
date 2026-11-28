# Criterios transversales — Fase 1

Autor: `qa-auditor`. Etapa 1 (análisis). Fecha: 2026-11-28.
Aplican a todo módulo, además de sus criterios propios en `docs/requisitos/`.
Fuentes: `CLAUDE.md` §4–§10, `docs/Propuesta.pdf` v1.1 §07, §09, §10, `docs/plan-de-desarrollo/instrucciones-del-director.md`.

## 1. Definición de terminado (por módulo)

Alineada con `CLAUDE.md` §10. Un módulo está terminado solo si se cumplen todos los puntos con evidencia (`docs/qa/plan-de-pruebas.md` §12).

| # | Criterio | Verificación |
|---|---|---|
| 1 | Cumple lo especificado en la columna Fase 1 de Propuesta §04 y los criterios de su archivo en `docs/requisitos/`; no incluye funcionalidades de Fase 2 o 3 sin aprobación | Revisión de alcance de QA contra §04 |
| 2 | Typecheck sin errores (`tsc --noEmit` o el script que defina `architect`) | Comando, código de salida 0 |
| 3 | Lint sin errores ni advertencias nuevas | Comando, código de salida 0 |
| 4 | Build de producción exitoso | Comando, código de salida 0 |
| 5 | Pruebas de la lógica crítica del módulo escritas y pasando; cero fallidas y cero omitidas; suite completa sin regresiones | Salida del runner |
| 6 | RLS habilitado en toda tabla nueva; políticas verificadas con al menos un caso permitido y uno denegado por rol relevante; control de servidor verificado de forma independiente | Salida de pgTAP e integración |
| 7 | Entradas validadas en servidor con esquemas tipados; errores al usuario sin detalles internos | Pruebas de integración con entradas inválidas |
| 8 | Estados de carga, vacío, error y éxito implementados en cada vista | Revisión de código de QA y revisión del director |
| 9 | Revisión manual del director en navegador, incluidos estados de error y vacío, y en mobile | Registro del director; QA lo marca pendiente hasta que exista |
| 10 | Checklist de cumplimiento de `CLAUDE.md` (§4 de este documento) sin observaciones | Revisión de QA |
| 11 | Si el módulo es sensible (autenticación, roles, evaluaciones, certificados, archivos, video, mensajería, auditoría), revisión de `backend-security` | Registro de la revisión |
| 12 | Decisiones técnicas importantes registradas como ADR en `docs/decisiones/`; `.env.example` y `README.md` actualizados si cambió la configuración | Revisión de archivos |
| 13 | Estado actualizado en `docs/PLAN-MAESTRO.md` con uno de los estados obligatorios | Revisión del director |

Un módulo con cualquier punto sin evidencia se informa como "implementado sin verificar", nunca como terminado.

## 2. Checklist OWASP Top 10 (2021) aplicada al proyecto

| Categoría | Control esperado en este proyecto | Cómo se verifica |
|---|---|---|
| A01 Control de acceso roto | Rol y pertenencia verificados en cada acción de servidor, route handler y página protegida, y en RLS (Propuesta §07, §09). Sin IDOR: ningún ID recibido del cliente se usa sin comprobar que el usuario tiene derecho sobre él. Alumno sin acceso a cursos no inscriptos; docente limitado a sus cursos; alumno desactivado sin acceso. Enlaces firmados solo tras autorizar | Matriz de `plan-de-pruebas.md` §4; pruebas E2E de manipulación de IDs en URL y formularios |
| A02 Fallas criptográficas | HTTPS en todos los entornos (Vercel); cifrado en reposo provisto por Supabase confirmado para el plan; cookies de sesión `Secure`, `HttpOnly`, `SameSite`; códigos de certificado y tokens generados con fuente criptográfica | Inspección de cabeceras y cookies; revisión de código de generación de códigos |
| A03 Inyección | Consultas mediante el cliente de Supabase o SQL parametrizado; sin SQL concatenado en funciones; salida escapada (XSS) en mensajes, descripciones y perfiles; sin `dangerouslySetInnerHTML` con contenido de usuario | Búsqueda en código; pruebas de XSS almacenado y de entradas maliciosas |
| A04 Diseño inseguro | Reglas de negocio críticas en servidor o base: tiempo límite, cantidad de intentos, nota, emisión de certificado, progreso. Restricciones únicas en base para certificados e intentos | `plan-de-pruebas.md` §6 y §7 |
| A05 Configuración insegura | RLS en todas las tablas; buckets privados; cabeceras de seguridad (CSP, `X-Content-Type-Options`, `Referrer-Policy`, `frame-ancestors`); sin mensajes de error con stack traces o SQL; URLs de redirección de Auth en lista cerrada; previews sin claves de producción | Prueba de inventario de RLS; inspección de cabeceras; provocación de errores |
| A06 Componentes vulnerables | Dependencias con mantenimiento activo y licencia compatible (`CLAUDE.md` §2); `npm audit` sin vulnerabilidades altas o críticas sin justificar | `npm audit` con evidencia |
| A07 Fallas de identificación y autenticación | 2FA obligatorio para administradores verificado en servidor (`aal2`) y opcional para alumnos (Propuesta §09); alcance para docentes pendiente de confirmación (riesgo R-F03); límite de intentos y protección contra automatización en registro e inicio de sesión; mensajes genéricos sin enumeración de usuarios en login y recuperación; política de contraseñas; invalidación de sesión al desactivar usuario | Pruebas E2E y de integración dirigidas |
| A08 Fallas de integridad de software y datos | Lockfile versionado; sin scripts de terceros sin control; webhooks externos (si se usan para Bunny) con verificación de firma | Revisión de configuración y código |
| A09 Fallas de registro y monitoreo | Registro de acciones administrativas inalterable vía API (Propuesta §04, §09); monitoreo de errores y disponibilidad en producción (Propuesta §09; herramienta pendiente de aprobación) | Pruebas de auditoría; verificación del monitoreo previa al despliegue |
| A10 SSRF | Sin carga de URLs arbitrarias desde el servidor; los enlaces externos de lecciones y de clases en vivo se guardan y se muestran, no se descargan desde el servidor; validación de esquema `https` | Revisión de código; prueba con URLs internas y esquemas no permitidos |

Controles adicionales del proyecto:
- `service_role` y claves de Bunny y SMTP solo en servidor; ausentes en variables `NEXT_PUBLIC_*`, en el bundle (`.next/static`) y en el repositorio (`CLAUDE.md` §4).
- CSRF: acciones de servidor de Next.js con verificación de origen; route handlers que mutan estado no aceptan `GET`.
- Datos personales: minimización conforme a la Ley 25.326 (Propuesta §09), en especial en la página pública de validación de certificados y en reportes.

## 3. Checklist de accesibilidad y responsive

Accesibilidad (`CLAUDE.md` §7):
- [ ] HTML semántico: `header`, `nav`, `main`, `footer`, encabezados jerárquicos sin saltos.
- [ ] Todo control interactivo es alcanzable y operable con teclado, en orden lógico, con foco visible.
- [ ] Formularios con `label` asociada; errores anunciados y vinculados al campo (`aria-describedby`, `aria-invalid`).
- [ ] Contraste mínimo WCAG 2.1 AA (4,5:1 texto normal, 3:1 texto grande y componentes).
- [ ] Imágenes con `alt` significativo o vacío si son decorativas.
- [ ] Reproductor de video operable por teclado y con nombre accesible; el `iframe` de Bunny tiene `title`.
- [ ] Temporizador del cuestionario perceptible por lectores de pantalla sin anuncios constantes; aviso previo al vencimiento.
- [ ] Modales con foco atrapado, cierre con Escape y retorno del foco.
- [ ] Estados de carga anunciados (`aria-busy` o región `aria-live`).
- [ ] Idioma del documento declarado (`lang="es"`).
- [ ] Análisis automático sin violaciones de severidad seria o crítica en las páginas de los recorridos.

Responsive (Propuesta §02, §04; `CLAUDE.md` §7):
- [ ] Sin desbordamiento horizontal en 375, 768 y 1440 px de ancho.
- [ ] Navegación utilizable en mobile en los cuatro entornos de Fase 1 (sitio público, campus, administración).
- [ ] Objetivos táctiles de tamaño suficiente en mobile.
- [ ] Reproductor de video, descarga de materiales, cuestionario y mensajería operables en mobile.
- [ ] Tablas de administración y reportes legibles en pantallas chicas (desplazamiento contenido o vista alternativa).
- [ ] Imágenes y fuentes optimizadas con las herramientas de Next.js (`CLAUDE.md` §5).
- [ ] Revisión del director en mobile registrada.

## 4. Checklist de cumplimiento de `CLAUDE.md`

| Regla | Criterio verificable |
|---|---|
| Sin botones muertos (§8) | Todo `button`, enlace y control interactivo ejecuta una acción real; ningún `href="#"`, `onClick` vacío o manejador que solo registra en consola. Elementos de funciones no implementadas no se muestran |
| Sin datos ficticios (§8) | Ninguna métrica, testimonio, alumno, instructor, certificación o estadística inventada en la UI. Indicadores del panel calculados desde la base. Textos institucionales provisionales identificados como tales |
| Sin funcionalidades simuladas (§8) | Ningún flujo que muestre éxito sin persistir (por ejemplo, formulario de contacto que no envía ni guarda, botón de descarga que no descarga) |
| Seeds aislados (§8) | Datos de prueba solo en `supabase/` y `tests/`, marcados como tales; ausentes en producción |
| Comentarios mínimos (§6) | Sin comentarios que describen lo obvio, que repiten nombres, decorativos, de sección o bloques al inicio de funciones; solo los que explican una decisión no evidente o una limitación. Aplica también a las pruebas |
| Código limpio (§6) | Sin `any` injustificado; sin variables, imports o parámetros sin uso; sin código duplicado o muerto; sin `console.log`; sin TODOs sin contexto; errores manejados explícitamente |
| Tipos generados (§6) | Tipos de base generados por la CLI de Supabase, no escritos a mano |
| Arquitectura (§3) | Código organizado por dominio; presentación, lógica y acceso a datos separados; componentes compartidos en la capa de UI común; Client Components solo donde hay interactividad |
| Tokens de diseño (§7) | Sin valores arbitrarios de color, espaciado o tipografía fuera de los tokens de Tailwind |
| Estados de UI (§7) | Carga, vacío, error y éxito en cada vista |
| Stack y dependencias (§2, §9) | Ninguna dependencia nueva sin aprobación registrada |
| Cambios seguros (§9) | Esquema modificado solo por migraciones versionadas; sin migraciones destructivas sin autorización |
| Rendimiento (§5) | Listados paginados; selección de columnas necesarias; índices en claves foráneas y columnas filtradas |

## 5. Criterios de aceptación del despliegue a producción

Basados en Propuesta §09 y §10. Todos deben estar verificados con evidencia; cualquiera en NO VERIFICABLE bloquea el despliegue.

Seguridad y operación (Propuesta §09):
- [ ] Revisión de seguridad y de permisos por perfil completada antes de producción: suite de RLS y de permisos de servidor en verde contra la base con las migraciones finales; revisión de `backend-security` registrada.
- [ ] 2FA obligatorio activo y forzado en servidor para administradores; opcional disponible para alumnos.
- [ ] Límite de intentos y protección contra automatización activos en registro e inicio de sesión del entorno de producción.
- [ ] HTTPS en el dominio de producción; cifrado en reposo confirmado para el plan contratado.
- [ ] Materiales y videos servidos solo por enlaces firmados y temporales, verificado en el entorno de pruebas con la configuración de producción (token de Bunny y dominios permitidos activos).
- [ ] Variables de entorno de producción cargadas en Vercel; ningún secreto en el repositorio ni en el bundle; `service_role` ausente del cliente.
- [ ] Registro de acciones administrativas operativo.
- [ ] Respaldos automáticos habilitados y prueba de restauración ejecutada con éxito y documentada (`plan-de-pruebas.md` §9).
- [ ] Monitoreo de errores y disponibilidad configurado con alertas a un responsable de la institución.
- [ ] Tratamiento de datos personales revisado conforme a la Ley 25.326 (datos expuestos en validación de certificados, política de privacidad según lo que defina la institución).

Entregables (Propuesta §10):
- [ ] Aplicación con sitio público, campus y panel de administración desplegada en producción.
- [ ] Autenticación, perfiles, roles y permisos operativos.
- [ ] Módulos de la columna Fase 1 de Propuesta §04 terminados según la definición de §1 de este documento.
- [ ] Base de datos y almacenamiento configurados; migraciones aplicadas en producción coinciden con las del repositorio.
- [ ] Entornos de pruebas y de producción separados (proyectos Supabase distintos, variables distintas).
- [ ] Repositorio con historial de versiones.
- [ ] Documentación técnica de instalación, configuración y operación, y guía de uso para administradores y docentes.
- [ ] Pruebas funcionales de los recorridos principales (`plan-de-pruebas.md` §3) ejecutadas en el entorno de pruebas, con defectos críticos y altos corregidos y reverificados.
- [ ] Correos de registro, recuperación, inscripción, certificado y mensaje nuevo entregados por el proveedor real a direcciones de prueba de la institución, con SPF, DKIM y DMARC configurados.
- [ ] Producción sin datos de prueba (consulta de verificación con resultado cero).
- [ ] Prueba de humo posterior al despliegue: página principal, inicio de sesión de un administrador real, validación pública de certificado inexistente; sin errores en el monitoreo.
- [ ] Veredicto de QA de la etapa de pruebas y lanzamiento: APROBADO o CON OBSERVACIONES sin defectos críticos ni de seguridad abiertos.
