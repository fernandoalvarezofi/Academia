# Alcance por fases

Fuente: `docs/Propuesta.pdf` v1.1 (noviembre de 2026), citada como "Propuesta §NN". Directivas complementarias: `docs/plan-de-desarrollo/instrucciones-del-director.md`, citadas como "Director". Las directivas no amplían el alcance contractual (Director, encabezado).

Ampliación: ADR 0008 (28/11/2026) incorpora a Fase 1 programas académicos, áreas temáticas, contenido institucional (autoridades, convenios y certificaciones), noticias e investigaciones, solicitudes de inscripción, registro público e historial académico. Requisitos en `ampliacion-fase-1.md`. Las marcas "(Ampliación)" de este documento indican lo trasladado o agregado.

## 1. Objetivos

### Objetivo general (Propuesta §02)
Plataforma centralizada para publicar programas de formación, gestionar alumnos y docentes, distribuir contenidos en distintos formatos, evaluar conocimientos, hacer seguimiento del aprendizaje y ofrecer experiencias prácticas de ciberseguridad.

### Objetivos específicos (Propuesta §02)
| ID | Objetivo | Fase en que se materializa |
|---|---|---|
| OE-01 | Entorno de aprendizaje accesible desde computadoras, tablets y celulares | Fase 1 (Propuesta §04, sitio público: "diseño adaptable a celulares"; §12, apps nativas excluidas) |
| OE-02 | Centralizar la administración de alumnos, docentes, cursos, contenidos y actividades académicas | Fase 1 básica; avanzada en Fase 2 (Propuesta §04) |
| OE-03 | Publicar clases en video y materiales: PDF, documentos, presentaciones, audio e imágenes | Fase 1 parcial: §04 no lista "documentos" ni "audio" (ver `discrepancias.md` D-02) |
| OE-04 | Medir progreso individual y grupal mediante indicadores y reportes | Fase 1: progreso por alumno y por curso; grupal por cohorte en Fase 2 (Propuesta §04) |
| OE-05 | Evaluaciones, actividades prácticas y certificados verificables | Fase 1: cuestionarios y certificados; entregas en Fase 2; prácticas en Fase 3 (Propuesta §04, §05) |
| OE-06 | Plataforma preparada para sumar laboratorios virtuales y desafíos técnicos | Previsión arquitectónica en Fase 1; implementación en Fase 3 (Propuesta §04, §08; Director "Fases 2 y 3") |
| OE-07 | Arquitectura segura y preparada para crecer | Transversal (Propuesta §08, §09) |

## 2. Entornos (Propuesta §03; Director "Visión")

Comparten usuarios y datos; funciones y permisos diferenciados.

| Entorno | Descripción (Propuesta §03) | Fase |
|---|---|---|
| Sitio público y catálogo | Presentación institucional, oferta formativa, catálogo, programas, instructores y páginas informativas | Fase 1, incluidos programas (Ampliación, D-05 resuelta) |
| Campus del alumno | Clases, materiales, evaluaciones, progreso, certificados y mensajería con docentes | Fase 1, más solicitudes e historial académico (Ampliación) |
| Administración académica | Usuarios, docentes, cursos, contenidos, cohortes, evaluaciones, reportes y configuración | Fase 1 básica (cohortes y parámetros en Fase 2, ver D-03) |
| Entorno práctico de ciberseguridad | Desafíos, ejercicios controlados, CTF y laboratorios aislados | Fase 3, con diseño técnico propio |

## 3. Alcance por módulo (Propuesta §04)

Regla: "Todo lo que no figura en la columna de la primera versión no forma parte de ella" (Propuesta §04).

| Módulo | Fase 1 | Fase 2 |
|---|---|---|
| Sitio público y catálogo | Página principal, catálogo con búsqueda y filtros, ficha de curso, instructores, preguntas frecuentes, contacto, diseño adaptable, estructura para buscadores. (Ampliación) Programas que agrupan cursos (diplomatura, especialización, curso, seminario) con ficha pública; áreas temáticas; autoridades académicas; convenios y certificaciones; noticias e investigaciones; página de inscripciones | Rutas de aprendizaje |
| Campus del alumno | Panel con cursos y progreso, navegación por módulos y lecciones, reproducción de videos, materiales descargables, avance por lección, retomar donde dejó, acceso a cuestionarios y certificados. (Ampliación) Programas y su progreso en el panel, estado de solicitudes, historial académico | Marcadores, favoritos, notas personales, actividades pendientes, avisos en el panel |
| Video y clases en vivo | Videos grabados en Bunny Stream con calidad adaptable y protección; enlace a clase en vivo de Zoom o Meet dentro del curso; publicación posterior de la grabación como lección | Calendario de clases y control de asistencia (ver D-07) |
| Cursos y materiales | Creación y edición de cursos con módulos y lecciones; carga de videos, PDF, presentaciones, imágenes y enlaces; estados borrador y publicado; acceso restringido a inscriptos | Duplicar cursos, circuito de revisión antes de publicar, biblioteca de recursos con categorías y etiquetas |
| Alumnos | Alta y edición, inscripción manual, activación y desactivación, consulta de progreso por alumno. (Ampliación) Registro público con verificación de correo y antiautomatización; solicitudes de inscripción aprobadas o rechazadas por ADM, sin pagos; inscripción a programas; historial académico | Grupos y cohortes, inscripción masiva, filtros avanzados |
| Docentes | Perfil, asignación a cursos, gestión del contenido de cursos asignados, respuesta a consultas | Corrección de entregas, devoluciones, avisos a sus alumnos |
| Evaluaciones | Cuestionarios de opción múltiple y verdadero/falso, corrección automática, cantidad de intentos, tiempo límite, nota mínima | Preguntas abiertas con corrección manual, entregas de archivos, banco de preguntas, evaluaciones aleatorias |
| Certificados | Un modelo con identidad de la academia, emisión automática al aprobar, código único, página pública de validación | Varios modelos, anulación y reemisión, historial de certificados |
| Mensajería interna | Consultas privadas alumno-docente vinculadas a curso o lección; respuesta desde el panel docente; aviso por correo; historial; bandeja de no leídos; el administrador escribe a cualquier usuario | Chat en tiempo real, adjuntos, mensajes grupales, consultas asignadas a tutores |
| Comunicación | Correos automáticos: registro, recuperación de contraseña, inscripción, certificado emitido. (Ampliación) Verificación de correo y rechazo de solicitud | Avisos generales y por curso, notificaciones internas, foros, encuestas |
| Reportes | Progreso por alumno y por curso; inscriptos y que completaron cada curso | Alertas de inactividad, rendimiento y participación, exportación a Excel |
| Perfiles y administración | Tres perfiles (administrador, docente, alumno); panel de administración con indicadores generales y registro de acciones administrativas. (Ampliación) Administración de programas, áreas, contenido institucional, publicaciones y solicitudes | Coordinador y tutor, permisos configurables, plantillas y parámetros académicos |
| Gamificación | No incluida | Insignias, puntos, niveles, rankings, desafíos optativos |

### Fase 2 (Propuesta §05)
Grupos, cohortes y más perfiles; entregas y corrección manual; avisos, foros y encuestas; reportes avanzados; gamificación; desafíos CTF sin máquinas virtuales (adelantables desde Fase 3, Propuesta §04). Se cotiza aparte y se planifica al cierre de Fase 1 (Propuesta §04, §05). En Fase 1 solo se admite la preparación arquitectónica necesaria (Director "Fases 2 y 3").

### Fase 3 · Laboratorios (Propuesta §04, §05, §08, §09)
Catálogo de ejercicios por temática y dificultad; CTF con validación automática; terminales y entornos temporales por alumno creados y destruidos por sesión; registro de sesiones integrado al campus; infraestructura separada con límites de recursos, tiempo y conectividad, aislamiento de red y sin salida libre a internet. Requiere relevamiento técnico y presupuesto propios. Nunca se ejecutan máquinas vulnerables en el servidor del campus o la administración (Director "Fases 2 y 3").

## 4. Entregables contractuales (Propuesta §10)

| ID | Entregable |
|---|---|
| ENT-01 | Aplicación web con sitio público, campus del alumno y panel de administración |
| ENT-02 | Sistema de autenticación, perfiles, roles y permisos |
| ENT-03 | Módulos académicos de la fase contratada según Propuesta §04 |
| ENT-04 | Base de datos y almacenamiento configurados |
| ENT-05 | Entornos de prueba y de producción |
| ENT-06 | Repositorio de código fuente con historial de versiones |
| ENT-07 | Documentación técnica de instalación, configuración y operación; guía de uso para administradores y docentes |
| ENT-08 | Pruebas funcionales de los recorridos principales y corrección de defectos detectados |
| ENT-09 | Despliegue en producción y acompañamiento en la puesta en marcha |

## 5. Responsabilidades de la institución (Propuesta §11)

| ID | Responsabilidad | Impacto si falta |
|---|---|---|
| INS-01 | Referente con capacidad de decisión | Bloquea aprobaciones de etapa (Propuesta §06) |
| INS-02 | Identidad de marca o decisión de desarrollarla como servicio adicional | Diseño provisional (Director "Identidad visual") |
| INS-03 | Contenidos académicos, con al menos un curso de prueba completo en la primera semana | Bloquea la verificación del recorrido completo del alumno (Propuesta §05, etapa 1) |
| INS-04 | Cuentas de servicios externos (dominio, hosting, streaming, correo) a nombre de la institución | Bloquea integración real con Bunny Stream, correo y despliegue |
| INS-05 | Aprobación de cada etapa en plazo | El plazo de 4 semanas lo supone (Propuesta §05) |

## 6. Exclusiones (Propuesta §12; Director "Exclusiones")

| Concepto | Detalle |
|---|---|
| Pagos y comercialización | Pasarelas, checkout, suscripciones, facturación, reembolsos |
| Costos de terceros | Hosting, streaming, correo, dominios, almacenamiento: los abona la institución |
| Infraestructura de laboratorios | Servidores, VM, licencias y consumo de Fase 3 |
| Transmisión de clases en vivo | Sin transmisión propia, calendario ni control de asistencia; se publica el enlace de Zoom o Meet y luego la grabación |
| Apps móviles nativas | Solo navegador |
| Producción de contenido | Cursos, videos, manuales, ejercicios, material pedagógico |
| Acreditaciones externas | Certificados propios de la academia |
| Gamificación (Fase 1) | No incluida (Propuesta §04) |
| Laboratorios reales (Fase 1) | Director "Exclusiones" |
