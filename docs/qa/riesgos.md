# Registro de riesgos — Fase 1

Autor: `qa-auditor`. Etapa 1 (análisis). Fecha: 2026-11-28.
Fuentes: `docs/Propuesta.pdf` v1.1 (citada como "Propuesta §NN"), `CLAUDE.md`, `docs/plan-de-desarrollo/instrucciones-del-director.md`.

Escalas:
- Probabilidad: Baja, Media, Alta.
- Impacto: Bajo, Medio, Alto, Crítico (Crítico = exposición de datos personales o contenido restringido, pérdida de datos o imposibilidad de pasar a producción).
- Severidad: combinación de ambas. Crítica, Alta, Media, Baja.

Responsables sugeridos según el reparto de `CLAUDE.md` §13. El director decide la asignación final.

## Resumen de los riesgos principales

| ID | Riesgo | Severidad |
|---|---|---|
| R-S01 | Políticas RLS o controles de servidor incompletos (IDOR entre alumnos, docentes fuera de sus cursos) | Crítica |
| R-Q01 | Docker no responde en la máquina de desarrollo: no hay base Supabase local para probar RLS | Crítica |
| R-D01 | Cuentas de servicios externos de la institución (Bunny, correo, dominio, Vercel) no disponibles a tiempo | Alta |
| R-F01 | Criterio de aprobación del curso no definido: bloquea la emisión automática de certificados | Alta |
| R-P01 | Plazo de 4 semanas insuficiente para el alcance más los controles obligatorios | Alta |
| R-D03 | Envío de correos sin proveedor definido; el SMTP integrado de Supabase no sirve para producción | Alta |
| R-S03 | Intentos de evaluación y tiempo límite manipulables desde el cliente o con condiciones de carrera | Alta |
| R-S08 | Respaldos no habilitados o restauración no probada antes de producción | Alta |

## Riesgos de seguridad

| ID | Riesgo | Prob. | Impacto | Señal temprana | Mitigación | Responsable |
|---|---|---|---|---|---|---|
| R-S01 | RLS faltante o permisiva en alguna tabla, o acción de servidor que no verifica rol y pertenencia (IDOR): un alumno lee progreso, intentos, mensajes o certificados de otro; un docente edita cursos no asignados (Propuesta §07, §09) | Media | Crítico | Tablas sin `enable row level security`; políticas con `using (true)`; acciones que reciben `user_id` o `course_id` del cliente sin verificar pertenencia | Matriz rol × recurso × operación antes de escribir migraciones; prueba automática que falle si existe una tabla del esquema `public` sin RLS; pruebas pgTAP con casos permitidos y denegados por rol (ver plan de pruebas §4) | `backend-security` |
| R-S02 | Acceso a materiales o videos de cursos sin inscripción, o enlaces firmados reutilizables indefinidamente (Propuesta §04 "Video", §09 "Datos y contenidos") | Media | Crítico | Buckets públicos; URLs de Storage `/object/public/`; embeds de Bunny sin token; expiraciones largas | Buckets privados; firma generada solo en servidor tras verificar inscripción activa y curso publicado; expiración corta; autenticación por token y restricción de dominio en Bunny | `backend-security` |
| R-S03 | Tiempo límite o cantidad de intentos validados solo en el cliente; doble envío que registra dos intentos o puntúa dos veces (Propuesta §04 "Evaluaciones") | Media | Alto | Temporizador solo en JS; nota calculada en cliente; ausencia de restricciones únicas en intentos | Hora de inicio y vencimiento registradas en base; corrección y conteo en servidor o función SQL; restricción de unicidad por (alumno, evaluación, número de intento); envíos idempotentes | `backend-security` |
| R-S04 | Certificados duplicados por una misma aprobación (concurrencia o reintento) o códigos predecibles enumerables desde la página pública (Propuesta §04 "Certificados") | Media | Alto | Emisión sin restricción única; códigos secuenciales o derivados del ID | Restricción única en base por (alumno, curso); emisión con `insert ... on conflict do nothing`; código aleatorio de alta entropía; página pública que muestra solo los datos mínimos acordados | `backend-security` |
| R-S05 | 2FA obligatorio para administradores no forzado en servidor (se puede omitir el segundo factor y operar con sesión `aal1`) (Propuesta §09) | Media | Crítico | Rutas de administración que solo verifican rol; ausencia de verificación de nivel de autenticación | Verificar `aal2` en servidor para toda ruta y acción administrativa, y en RLS para tablas administrativas; prueba E2E de denegación con sesión sin segundo factor | `backend-security` |
| R-S06 | Sin límite de intentos ni protección contra automatización en registro e inicio de sesión (Propuesta §09) | Media | Alto | Login sin captcha ni límite propio; mensajes que distinguen "usuario inexistente" de "contraseña incorrecta" | Límites de Supabase Auth configurados y documentados; CAPTCHA soportado por Supabase Auth (requiere aprobación de proveedor); mensajes genéricos; prueba de enumeración en login y recuperación | `backend-security` |
| R-S07 | `service_role` o claves de Bunny/SMTP filtradas al cliente o al repositorio (`CLAUDE.md` §4) | Baja | Crítico | Variables `NEXT_PUBLIC_*` con secretos; claves en el bundle; `.env` versionado | Cliente admin de Supabase en módulo solo-servidor; búsqueda automática de secretos en el bundle de build y en el repositorio; `.env.example` sin valores | `backend-security` |
| R-S08 | Respaldos automáticos no habilitados en el plan contratado o restauración nunca probada; los objetos de Storage y los videos de Bunny no se incluyen en el respaldo de la base (Propuesta §09 "Operación") | Media | Crítico | Plan de Supabase sin respaldos descargables; ausencia de procedimiento escrito; nadie ejecutó una restauración | Procedimiento documentado y ensayo de restauración en proyecto descartable antes del lanzamiento (plan de pruebas §9); respaldo separado de Storage | `backend-security`, director |
| R-S09 | XSS almacenado en mensajes, descripciones de cursos, lecciones o perfiles de instructor; archivos subidos (SVG, HTML) que ejecutan scripts al servirse | Media | Alto | Uso de `dangerouslySetInnerHTML`; tipos MIME no restringidos en buckets | Renderizado escapado por defecto; lista blanca de tipos MIME y tamaños por bucket; `Content-Disposition: attachment` para descargas; CSP | `frontend`, `backend-security` |
| R-S10 | Redirección abierta en los callbacks de autenticación y recuperación de contraseña | Media | Medio | Parámetro `next`/`redirect` aceptado sin validar | Solo rutas relativas internas; lista de URLs de redirección configurada en Supabase Auth | `backend-security` |
| R-S11 | Registro de acciones administrativas incompleto o modificable por el propio administrador (Propuesta §04 "Perfiles", §09) | Media | Medio | Tabla de auditoría con política de `update`/`delete`; acciones sin registro | Inserción desde servidor o trigger; sin `update`/`delete` vía API; pruebas de que cada acción administrativa genera su registro | `backend-security` |
| R-S12 | Tratamiento de datos personales no conforme a la Ley 25.326 (Propuesta §09): datos excesivos en la página pública de validación o en reportes | Media | Alto | Página de validación que expone correo o DNI; ausencia de política de privacidad | Minimización de datos; definir con la institución qué datos muestra la validación (Propuesta §13 "Certificados"); consulta legal a cargo de la institución | `product-analyst`, director |
| R-S13 | Dependencias con vulnerabilidades conocidas | Media | Medio | `npm audit` con hallazgos altos o críticos | `npm audit` en cada etapa; política de actualización | `architect` |

## Riesgos técnicos

| ID | Riesgo | Prob. | Impacto | Señal temprana | Mitigación | Responsable |
|---|---|---|---|---|---|---|
| R-T01 | "Retomar desde donde dejó" y el avance por lección inconsistentes (progreso duplicado, porcentajes que superan 100 %, progreso que cuenta lecciones de borrador) (Propuesta §04 "Campus") | Media | Medio | Progreso calculado en cliente; ausencia de restricción única por (alumno, lección) | Restricción única; cálculo en servidor sobre lecciones publicadas; pruebas de integración | `backend-security` |
| R-T02 | Tipos de base de datos escritos a mano y desalineados con el esquema (`CLAUDE.md` §6) | Media | Medio | Archivos de tipos editados manualmente; errores en tiempo de ejecución por columnas renombradas | Generación de tipos con la CLI de Supabase como paso del flujo; verificación en CI de que los tipos generados no difieren | `architect` |
| R-T03 | Consultas N+1 o listados sin paginar en reportes y paneles (`CLAUDE.md` §5) | Media | Medio | Reportes lentos con datos de volumen; bucles con consultas | Paginación obligatoria; índices en claves foráneas; prueba de rendimiento básica con seed de volumen | `backend-security`, `frontend` |
| R-T04 | Zonas horarias en el cálculo del tiempo límite y fechas de certificados | Media | Medio | Fechas almacenadas sin zona; cálculo con reloj del navegador | `timestamptz` y reloj del servidor de base | `backend-security` |
| R-T05 | Seeds de desarrollo aplicados en producción (`CLAUDE.md` §8) | Baja | Alto | Usuarios o cursos de prueba visibles en producción | Seeds solo en `supabase/seed.sql` local; datos marcados como prueba; verificación previa al lanzamiento de ausencia de registros de seed | `backend-security`, director |
| R-T06 | La protección de video no impide la grabación de pantalla ni la descarga por herramientas externas; "protegidos para que no se compartan fuera del campus" (Propuesta §04) puede interpretarse como garantía absoluta | Alta | Medio | Expectativa de la institución de protección total | Documentar el alcance real (tokens con vencimiento, restricción de dominio); cualquier DRM adicional se consulta como decisión | `product-analyst`, `architect` |

## Riesgos funcionales y de definiciones pendientes

| ID | Riesgo | Prob. | Impacto | Señal temprana | Mitigación | Responsable |
|---|---|---|---|---|---|---|
| R-F01 | Sin criterio de aprobación del curso (Propuesta §13 "Certificados": criterios de aprobación, carga horaria, asistencia, datos a validar) no se puede implementar ni probar la emisión automática | Alta | Alto | Llega la semana 3 sin respuesta | Consultar en semana 1; si no hay respuesta, decisión provisional documentada y reversible (`instrucciones-del-director.md`, "Definiciones pendientes") aprobada por el usuario | `product-analyst`, director |
| R-F02 | Modalidad de acceso no definida (Propuesta §13): no está claro si existe registro público abierto o solo alta por el administrador, pese a que §04 exige "correos automáticos de registro" e inscripción manual | Alta | Alto | Requisitos de autenticación con dos interpretaciones | Consultar; los casos de prueba de registro quedan condicionados a la respuesta | `product-analyst` |
| R-F03 | 2FA para docentes: la propuesta (§09) lo exige para "perfiles administrativos"; las instrucciones del director lo extienden a "docentes con privilegios administrativos", figura que no existe en Fase 1 (§07: tres perfiles) | Media | Medio | Criterios de aceptación contradictorios entre documentos | Consultar al usuario y dejar la decisión en un ADR | `product-analyst`, director |
| R-F04 | Comportamiento al vencer el tiempo límite no especificado (envío automático con las respuestas dadas o intento anulado), ni qué nota cuenta cuando hay varios intentos (la mejor o la última) | Alta | Medio | Implementación elegida sin consulta | Consultar; registrar la decisión antes de escribir pruebas | `product-analyst` |
| R-F05 | Alcance de la mensajería del docente: debe limitarse a alumnos de sus cursos asignados; el administrador puede escribir a cualquier usuario (Propuesta §04). Riesgo de que un docente o alumno pueda iniciar conversaciones con usuarios ajenos | Media | Alto | Selector de destinatarios sin filtro por curso | Política RLS y validación de servidor por curso; casos denegados en pruebas | `backend-security` |
| R-F06 | Desactivación de alumno sin efecto real (sesión activa sigue funcionando, enlaces firmados siguen emitiéndose) (Propuesta §04 "Alumnos") | Media | Alto | Flag de estado consultado solo en la UI | Verificar estado activo en servidor y RLS; prueba de denegación tras desactivar | `backend-security` |
| R-F07 | Pedidos fuera de la Fase 1 incorporados sin aprobación (cohortes, avisos, exportación a Excel, chat en tiempo real) (Propuesta §04, §06 "Gestión de cambios") | Media | Medio | Tareas o pantallas que no tienen referencia en la columna Fase 1 | Auditoría de alcance en cada entrega contra la tabla de Propuesta §04 | `product-analyst`, `qa-auditor` |

## Riesgos de plazo

| ID | Riesgo | Prob. | Impacto | Señal temprana | Mitigación | Responsable |
|---|---|---|---|---|---|---|
| R-P01 | 4 semanas (Propuesta §05) para 10 módulos con RLS, pruebas, revisión de seguridad, prueba de restauración y despliegue | Alta | Alto | Al cierre de la semana 2 no hay autenticación y cursos verificados | Priorizar el recorrido crítico (inscripción → lección → cuestionario → certificado); no recortar controles de `CLAUDE.md` §10; informar desvíos al usuario en cuanto aparezcan | director |
| R-P02 | Aprobaciones de etapa de la institución demoradas (Propuesta §06, §11) | Media | Alto | Entregas parciales sin respuesta en el plazo del cronograma | Fechas de aprobación explícitas en el plan maestro | director |
| R-P03 | Auditoría concentrada al final: defectos de permisos detectados en la semana 4 | Media | Alto | Módulos marcados "implementado sin verificar" acumulándose | Pruebas de RLS escritas junto con cada migración; auditoría por módulo, no al cierre | `qa-auditor`, director |

## Riesgos de dependencias externas

| ID | Riesgo | Prob. | Impacto | Señal temprana | Mitigación | Responsable |
|---|---|---|---|---|---|---|
| R-D01 | Cuentas de servicios (dominio, hosting, streaming, correo) a nombre de la institución no creadas a tiempo (Propuesta §11) | Alta | Alto | Semana 1 sin credenciales de Bunny ni proveedor de correo | Solicitarlas en el arranque; desarrollar contra entorno local; integración real bloqueada hasta tenerlas | director |
| R-D02 | Bunny Stream: cambios de API, cuotas, configuración de autenticación por token y dominios permitidos; sin cuenta no hay prueba real de reproducción ni de firma | Media | Alto | Errores 403 en reproducción; ausencia de biblioteca de prueba | Biblioteca de video separada para el entorno de pruebas; pruebas unitarias de la firma con vectores calculados independientemente; prueba de integración real en el entorno de pruebas | `backend-security` |
| R-D03 | Correo: el SMTP integrado de Supabase tiene límites estrictos y no está pensado para producción; los correos de inscripción, certificado y mensaje nuevo requieren un proveedor que no está en el stack (`CLAUDE.md` §2) | Alta | Alto | Correos que no llegan o caen en spam; límite de envíos alcanzado | Proponer proveedor con aprobación; configurar SPF, DKIM y DMARC en el dominio de la institución; en desarrollo, captura local sin envío real | `architect`, director |
| R-D04 | Supabase: límites del plan (respaldos, pausado de proyectos inactivos en planes gratuitos, conexiones, almacenamiento) | Media | Alto | Proyecto de pruebas pausado; sin respaldos descargables | Confirmar plan con la institución antes del lanzamiento; documentar límites | `architect` |
| R-D05 | Vercel: condiciones del plan para uso institucional, variables de entorno por entorno (preview usando claves de producción) | Media | Medio | Previews apuntando a la base de producción | Variables separadas por entorno; verificación previa al lanzamiento | `architect`, director |
| R-D06 | Monitoreo de errores y disponibilidad (Propuesta §09) requiere una herramienta que no está en el stack | Alta | Medio | Lanzamiento sin alertas | Proponer herramienta en la etapa de fundación para aprobación | `architect` |
| R-D07 | Contenidos de la institución (curso de prueba completo en la semana 1, Propuesta §11) no entregados: no hay datos reales para el recorrido completo ni para la revisión de la institución | Alta | Alto | Semana 1 sin materiales | Pruebas con seeds identificados como tales en entornos no productivos; la aceptación del recorrido con contenido real queda bloqueada hasta recibirlo | director |
| R-D08 | Identidad de marca no entregada (Propuesta §11, §13): el modelo de certificado y el sitio público quedan con identidad provisional | Alta | Medio | Sin logotipo ni colores al cierre de la semana 1 | Identidad provisional documentada (`instrucciones-del-director.md`, "Identidad visual") y reemplazable por tokens | `ux-ui` |

## Riesgos de verificación (propios de QA)

| ID | Riesgo | Prob. | Impacto | Señal temprana | Mitigación | Responsable |
|---|---|---|---|---|---|---|
| R-Q01 | Docker no responde en esta máquina: `supabase start`, `supabase test db` (pgTAP) y la captura local de correo no pueden ejecutarse. Evidencia (2026-11-28): `timeout 15 docker info` → código de salida 124 (sin respuesta); `timeout 10 docker version` → 124. Supabase CLI presente: `C:\Users\dcdy1\bin\supabase --version` → `3.4.0`, código 0 | Alta (ya ocurre) | Crítico | Ya ocurre | Resolver Docker Desktop antes de la etapa 2; sin base local, toda verificación de RLS se informa como NO VERIFICABLE. No se sustituye por una base remota o compartida | director |
| R-Q02 | Pruebas que reemplazan la unidad bajo prueba con mocks (por ejemplo, mockear Supabase en pruebas de permisos) y dan falsa confianza | Media | Alto | Pruebas de RLS que no tocan PostgreSQL | Las pruebas de permisos se ejecutan siempre contra PostgreSQL real local; solo se simulan servicios externos en su frontera HTTP | `qa-auditor` |
| R-Q03 | Herramientas de prueba no aprobadas a tiempo (ver plan de pruebas §11) | Media | Alto | Etapa de fundación cerrada sin framework de pruebas | Proponer el conjunto junto con las dependencias de base (`CLAUDE.md` §12) | `architect`, director |
