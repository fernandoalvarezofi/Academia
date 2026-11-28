# Discrepancias y ambigüedades

Fuentes: Propuesta v1.1 ("Propuesta §NN"), instrucciones del director ("Director"), CLAUDE.md. Prevalece la propuesta (CLAUDE.md §1; Director: "No amplían el alcance contractual"). Las interpretaciones son propuestas, no decisiones.

## Prioridad

| ID | Tema | Prioridad | Bloquea |
|---|---|---|---|
| D-01 | Alcance del 2FA para docentes | Alta | Autenticación |
| D-06 | Registro autónomo frente a alta manual | Alta | Autenticación y alta |
| D-09 | Facultades del docente: crear y publicar cursos, ver progreso y reportes | Alta | Permisos de cursos y reportes |
| D-02 | "Documentos" y "audio" en Fase 1 | Media | Tipos de material |
| D-03 | Cohortes y configuración en la administración | Media | Modelo de datos |
| D-15 | Asistencia como criterio de certificado sin control de asistencia | Media | Emisión de certificados |
| D-04 | Cronograma de 5 etapas, 4 semanas y cronograma del director | Media | Planificación |
| D-11 | Servicios de la propuesta fuera del stack de CLAUDE.md | Media | Dependencias |
| D-13 | Alcance de la mensajería del administrador | Media | Permisos de mensajería |
| D-10 | "Completaron" frente a "egresados" | Media | Reportes |
| D-05 | Programas en el sitio público | Baja | — |
| D-07 | Calendario y asistencia: Fase 2 o excluidos | Baja | — |
| D-08 | Entregas y devoluciones en el perfil docente | Baja | — |
| D-12 | Nivel de protección de los videos | Baja | — |
| D-14 | Roles, permisos y parámetros del administrador unificado | Baja | — |
| D-16 | Progreso grupal y actividades prácticas en objetivos | Baja | — |

## Detalle

### D-01 Alcance del 2FA para docentes
- Propuesta §09: "Doble factor de autenticación obligatorio para perfiles administrativos y opcional para alumnos."
- Director "Seguridad": "2FA obligatorio para administradores y para docentes con privilegios administrativos, según el alcance de la propuesta. Opcional para alumnos."
- Problema: la propuesta no dice si el docente es un perfil administrativo ni qué es opcional u obligatorio para él. En Fase 1 no existe la figura "docente con privilegios administrativos" (§04, §07: tres perfiles). El docente opera dentro de la administración académica y gestiona contenido.
- Interpretación propuesta: 2FA obligatorio para ADM; para DOC, obligatorio por operar en el entorno de administración y modificar contenido. Si se rechaza, opcional como el alumno.
- Pregunta: ¿El 2FA es obligatorio para todos los docentes, opcional, o solo para un docente al que además se le otorgue el perfil de administrador?

### D-02 "Documentos" y "audio" en Fase 1
- Propuesta §02: "materiales complementarios: PDF, documentos, presentaciones, audio e imágenes".
- Propuesta §04 (Cursos, Fase 1): "carga de videos, PDF, presentaciones, imágenes y enlaces". §04: "Todo lo que no figura en la columna de la primera versión no forma parte de ella".
- Propuesta §08 (Archivos): "Documentos, PDF, imágenes y materiales".
- Director "Cursos y materiales": incluye "documentos"; no menciona audio.
- Interpretación propuesta: Fase 1 incluye PDF, presentaciones, imágenes, enlaces y documentos (respaldo en §08 y Director); el audio queda fuera de Fase 1.
- Pregunta: ¿Se incluyen documentos (por ejemplo Word u hojas de cálculo) y archivos de audio como materiales descargables en Fase 1?

### D-03 Cohortes y configuración en la administración
- Propuesta §03: administración académica con "cohortes, evaluaciones, reportes y configuración".
- Propuesta §07: administrador académico con "grupos"; superadministrador con "configuración global, ... parámetros".
- Propuesta §04: "Grupos y cohortes" y "plantillas y parámetros académicos" en Fase 2; §05 "Grupos, cohortes" en Fase 2.
- Interpretación propuesta: §03 y §07 describen el producto completo; en Fase 1 no hay cohortes, grupos ni pantalla de configuración o parámetros. El modelo de datos no debe impedir agregarlos (Director "Fases 2 y 3").
- Pregunta: ¿Confirman que cohortes, grupos y configuración de parámetros quedan fuera de Fase 1?

### D-04 Cronogramas
- Propuesta §05: "Etapas de trabajo de la primera versión · 4 semanas aproximadamente" con cinco etapas: 1 Análisis y diseño (semana 1), 2 Base técnica (semanas 1 y 2), 3 Cursos y campus (semanas 2 y 3), 4 Evaluaciones y certificados (semana 3), 5 Pruebas y lanzamiento (semana 4). La extracción de texto desalinea la columna "Resultado"; debe verificarse en el PDF.
- Director: semana 1 análisis, arquitectura, diseño, flujos y base técnica; semana 2 autenticación, perfiles, base de datos, cursos, contenidos e inscripciones; semana 3 campus, videos, progreso, evaluaciones y certificados; semana 4 mensajería, reportes, seguridad, pruebas, correcciones y despliegue.
- CLAUDE.md §12: ejemplo de cuatro etapas.
- Diferencias: la propuesta no ubica mensajería ni reportes en ninguna etapa; el director los ubica en semana 4. El campus está en semanas 2–3 en la propuesta y en semana 3 en el director. Ambos son coherentes con 4 semanas.
- Interpretación propuesta: el plazo contractual es ~4 semanas desde la aprobación del alcance, condicionado a §11; las cinco etapas de §05 son las etapas de aprobación de la institución (§06) y el cronograma del director es la referencia interna.
- Pregunta: ¿Las entregas parciales para aprobación de la institución siguen las cinco etapas de §05 o las cuatro semanas del director? ¿En qué etapa se valida mensajería y reportes?

### D-05 Programas en el sitio público
- Propuesta §03: sitio público con "programas"; §02: "publicar programas de formación".
- Propuesta §04: "Rutas de aprendizaje y programas que agrupan varios cursos" en Fase 2.
- Interpretación propuesta: en Fase 1 no hay programas; "programas de formación" en §02 equivale a la oferta de cursos.
- Pregunta: ¿Confirman que el sitio público de Fase 1 muestra solo cursos individuales?

### D-06 Registro autónomo frente a alta manual
- Propuesta §04 (Alumnos): "Alta y edición de alumnos, inscripción manual a cursos".
- Propuesta §04 (Comunicación): "Correos automáticos de registro"; §08: Supabase Auth para "Registro"; §09: "Límite de intentos y protección contra automatización en registro e inicio de sesión".
- Propuesta §13: modalidad de acceso pendiente; §12: sin pagos.
- Director "Alumnos": "alta y edición, inscripción manual"; "Seguridad": protección en registro.
- Problema: las menciones a "registro" sugieren autorregistro, pero el módulo de alumnos solo prevé alta e inscripción manual.
- Interpretación propuesta: en Fase 1 las cuentas de alumno las crea ADM; "registro" se refiere a la creación de la cuenta y su correo. Ver DP-03.
- Pregunta: ¿Un visitante puede crear su propia cuenta desde el sitio público? Si puede, ¿accede a algún contenido antes de que un administrador lo inscriba?

### D-07 Calendario y asistencia
- Propuesta §04 (Video y clases en vivo, Fase 2): "Calendario de clases y control de asistencia".
- Propuesta §12: "La plataforma no transmite clases en vivo ni incluye calendario o control de asistencia".
- Interpretación propuesta: fuera de Fase 1 en ambos casos; §12 se refiere a esta propuesta (Fase 1) y el calendario se cotiza en Fase 2.
- Pregunta: ¿El calendario y la asistencia se consideran Fase 2 o quedan fuera del proyecto?

### D-08 Entregas y devoluciones en el perfil docente
- Propuesta §07 (Docente): "Cursos asignados, clases, materiales, evaluaciones, entregas y devoluciones" (sin marca de Fase 2).
- Propuesta §04 (Docentes, Fase 2): "Corrección de entregas, devoluciones".
- Interpretación propuesta: §04 prevalece por su regla explícita; entregas y devoluciones son Fase 2.
- Pregunta: ¿Confirman que el docente no corrige entregas ni da devoluciones en Fase 1?

### D-09 Facultades del docente
- Propuesta §04 (Docentes): "el docente gestiona el contenido de los cursos que tiene asignados y responde las consultas de sus alumnos".
- Propuesta §04 (Cursos, Fase 2): "circuito de revisión antes de publicar". §07: el administrador académico gestiona "cursos" y "reportes"; el docente no tiene reportes.
- Problema: no se define si el docente puede crear cursos, cambiar el estado a publicado, ver progreso de sus alumnos o reportes de sus cursos. La asignación previa a un curso implica que el curso lo crea ADM.
- Interpretación propuesta: ADM crea cursos y asigna docentes; el docente edita contenido de sus cursos y puede publicarlos (no hay circuito de revisión en Fase 1); el docente ve el progreso de los alumnos de sus cursos para responder consultas, sin acceso a reportes globales.
- Pregunta: ¿Quién puede crear un curso? ¿Quién puede publicarlo? ¿El docente ve el progreso y los resultados de los alumnos de sus cursos?

### D-10 "Completaron" frente a "egresados"
- Propuesta §04 (Reportes): "cantidad de alumnos inscriptos y que completaron cada curso".
- Director "Reportes": "inscriptos y egresados por curso".
- Problema: "completar" (todas las lecciones) y "egresar" (aprobar y obtener certificado) pueden diferir.
- Interpretación propuesta: completó = obtuvo el certificado del curso (aprobación según DP-06).
- Pregunta: ¿"Completaron" significa terminar todas las lecciones o aprobar el curso con certificado?

### D-11 Servicios de la propuesta fuera del stack de CLAUDE.md
- Propuesta §08: Bunny Stream (video), Vercel (hosting), Git y GitHub, además de Supabase Auth y Storage. §04 y §11 requieren correo saliente sin nombrar proveedor. §09 requiere monitoreo de errores.
- CLAUDE.md §2: stack Next.js, React, TypeScript, Tailwind, Supabase, PostgreSQL; "No incorporar ... servicios externos fuera de este stack sin justificarlo y obtener aprobación".
- Interpretación propuesta: Bunny Stream y Vercel están aprobados por la propuesta (fuente de verdad, CLAUDE.md §1); proveedor de correo y herramienta de monitoreo requieren ADR y aprobación (DP-14, RNF-OPE-03).
- Pregunta: ¿Se consideran aprobados Bunny Stream y Vercel por estar en la propuesta? ¿Qué proveedor de correo y de monitoreo se autoriza?

### D-12 Nivel de protección de los videos
- Propuesta §04: "protegidos para que no se compartan fuera del campus"; §08 y §09: "enlaces firmados" y "temporales".
- Problema: enlaces firmados impiden reutilizar el enlace, pero no impiden grabar la pantalla ni garantizan que un video no se comparta.
- Interpretación propuesta: protección = enlaces firmados con vencimiento, generados solo para usuarios autorizados, y restricción de reproducción al dominio de la plataforma; sin DRM.
- Pregunta: ¿Es suficiente esa protección, o se espera DRM (con costo adicional de Bunny)?

### D-13 Alcance de la mensajería del administrador
- Propuesta §04 (Mensajería): "Consultas privadas entre alumnos y docentes ... vinculadas a cada curso"; "El administrador puede escribir a cualquier usuario".
- Problema: no se define si la conversación iniciada por ADM está vinculada a un curso, si el destinatario puede responder, ni si ADM puede leer consultas privadas alumno-docente.
- Interpretación propuesta: conversación de ADM sin curso obligatorio; el destinatario puede responder; ADM no lee conversaciones alumno-docente de las que no participa (privacidad, Propuesta §09 Ley 25.326).
- Pregunta: ¿El destinatario puede responder al administrador? ¿El administrador debe poder leer las consultas privadas entre alumnos y docentes?

### D-14 Roles, permisos y parámetros del administrador unificado
- Propuesta §07: superadministrador con "configuración global, usuarios, roles, permisos, parámetros y auditoría"; en Fase 1 se unifica con el administrador académico.
- Propuesta §04 (Perfiles, Fase 2): "permisos configurables, plantillas y parámetros académicos".
- Interpretación propuesta: en Fase 1 el ADM asigna uno de los tres perfiles fijos y consulta la auditoría; no hay edición de permisos ni de parámetros.
- Pregunta: ¿Confirman que en Fase 1 los permisos de cada perfil son fijos?

### D-15 Asistencia como criterio de certificado
- Propuesta §13 (Certificados): "Criterios de aprobación, carga horaria, asistencia y datos a validar".
- Propuesta §12 y §04: sin control de asistencia en Fase 1.
- Interpretación propuesta: la asistencia no puede ser criterio de emisión automática en Fase 1.
- Pregunta: ¿La asistencia a clases en vivo debe figurar en el certificado o condicionar su emisión? Si es así, ¿cómo se registra sin control de asistencia?

### D-16 Progreso grupal y actividades prácticas en objetivos
- Propuesta §02: "Medir el progreso individual y grupal"; "Incorporar evaluaciones, actividades prácticas".
- Propuesta §04: reportes de Fase 1 por alumno y por curso; grupos en Fase 2; prácticas en Fase 3.
- Interpretación propuesta: en Fase 1 "grupal" = agregado por curso; sin actividades prácticas.
- Pregunta: ¿Es suficiente el progreso agregado por curso como medición grupal en Fase 1?

## Ampliación del responsable (28/11/2026)

Ver `ampliacion-fase-1.md`. Notas sobre lo anterior:
- **D-05:** resuelta. Los programas pasan de Fase 2 a Fase 1 por decisión del responsable (RF-PRO-01 a RF-PRO-07).
- **D-06:** resuelta. Existe registro público de alumnos con verificación de correo y antiautomatización (RF-REG-01 a RF-REG-04); el alta por ADM se mantiene.
- **Historial académico** ("historial académico completo", Propuesta §04 Alumnos, Fase 2) y **novedades** (Propuesta §04 Sitio público, Fase 2) pasan a Fase 1 por decisión del responsable (RF-HIS, RF-PUB).

### D-17 Ampliación frente a la regla de §04 y al plazo de §05
- Propuesta §04: "Todo lo que no figura en la columna de la primera versión no forma parte de ella"; §05: Fase 1 en ~4 semanas; Fase 2 "se cotiza aparte".
- Problema: la ampliación agrega a Fase 1 funciones que la propuesta ubica en Fase 2 o no menciona. CLAUDE.md §1 lo admite con autorización explícita, que existe; el plazo y el costo no se ajustaron en la propuesta.
- Pregunta: ¿Se actualiza el plazo de ~4 semanas y las etapas de §05 para incluir la ampliación? ¿La institución cliente fue informada del cambio de alcance?

### D-18 "Convenios y certificaciones" frente a Acreditaciones externas
- Propuesta §12: "La plataforma emite certificados propios; el reconocimiento oficial depende de acuerdos institucionales".
- Interpretación propuesta: la sección describe certificados propios y convenios confirmados por la institución; solo afirma reconocimiento oficial con acuerdo institucional registrado (RF-INS-03, RF-INS-04).
- Pregunta: ¿Algún convenio vigente otorga reconocimiento oficial a certificados o a la diplomatura?

### D-19 Inscripción gestionada frente a solicitud desde el portal
- Propuesta §04 (Alumnos): "inscripción manual a cursos"; §13: modalidad de acceso pendiente.
- Interpretación propuesta: la solicitud desde el portal no inscribe por sí sola; la inscripción la crea la aprobación de ADM, coherente con "inscripción gestionada" (§13). Sin pagos (§12).
- Pregunta: ¿Confirman que ninguna oferta admite inscripción automática sin aprobación?
