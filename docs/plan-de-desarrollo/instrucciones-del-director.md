# Instrucciones del responsable del proyecto

Directivas dadas por el usuario el 28 de noviembre de 2026, que complementan `docs/Propuesta.pdf` y `CLAUDE.md`. No amplían el alcance contractual: ante cualquier diferencia con la propuesta, se documenta y se consulta.

## Visión

Plataforma integral de formación en ciberseguridad con identidad propia. No debe parecer una plantilla genérica de LMS ni un sitio de cursos. Cuatro entornos con arquitectura, identidad visual y modelo de usuarios compartidos, pero accesos y permisos diferenciados:

1. Sitio público y catálogo.
2. Campus del alumno.
3. Administración académica.
4. Entorno práctico de ciberseguridad (Fase 3, no confundir con Fase 1).

## Fase 1: detalle esperado

- **Sitio público:** página principal institucional, presentación de la academia, catálogo con búsqueda y filtros, ficha de curso, perfiles de instructores, preguntas frecuentes, contacto, responsive y estructura para buscadores.
- **Campus:** panel personal, cursos habilitados, progreso, navegación por módulos y lecciones, reproducción de clases, descarga de materiales, avance por lección, continuar donde quedó, cuestionarios y certificados. El alumno debe identificar rápido qué estudia, dónde quedó y cuál es su siguiente actividad.
- **Video:** Bunny Stream con calidad adaptable, acceso autorizado y enlaces firmados, integrado al campus. Enlaces de Zoom o Meet en los cursos. Grabaciones publicables como lecciones nuevas. Sin transmisión propia.
- **Cursos y materiales:** creación y edición, módulos y lecciones, videos, PDF, documentos, presentaciones, imágenes, enlaces externos, borrador y publicado, acceso solo para inscriptos.
- **Alumnos:** alta y edición, inscripción manual, activación y desactivación, progreso individual.
- **Docentes:** perfil, asignación a cursos, gestión del contenido de sus cursos, respuesta a consultas, acceso limitado a sus responsabilidades.
- **Evaluaciones:** opción múltiple y verdadero/falso, corrección automática, intentos configurables, tiempo límite, nota mínima. Registro consistente de intentos y resultados.
- **Certificados:** un modelo institucional, emisión automática al aprobar, código único, página pública de validación. Sin duplicados por una misma aprobación.
- **Mensajería:** consultas privadas alumno-docente asociadas a curso o lección, respuesta desde el panel docente, aviso por correo, historial, bandeja de no leídos, el administrador puede escribir a cualquier usuario.
- **Correos:** registro, recuperación de contraseña, inscripción, certificado emitido.
- **Reportes:** progreso por alumno y por curso, inscriptos y egresados por curso.
- **Perfiles:** administrador (unifica superadministrador y administrador académico), docente y alumno. Panel de administración con indicadores, gestión de usuarios y académica, y registro de acciones administrativas. Sin coordinador ni tutor.
- **Gamificación:** no incluida.

## Fases 2 y 3

- Fase 2: contemplada en la arquitectura, no implementada, salvo la preparación arquitectónica necesaria.
- Fase 3: infraestructura separada de la aplicación principal. Nunca ejecutar máquinas vulnerables en el servidor del campus o la administración. Sin laboratorios reales hasta tener un diseño de aislamiento, amenazas, recursos y costos.

## Identidad visual

- Debe transmitir tecnología, profesionalismo, seguridad, innovación, formación especializada y confianza institucional.
- Diseño editorial, jerarquía tipográfica clara, espaciado consistente, componentes refinados, microinteracciones discretas. Sin exceso de tarjetas, degradados, sombras ni efectos decorativos.
- El sitio público es una presentación institucional de primer nivel. El campus prioriza el aprendizaje. La administración prioriza la productividad y la claridad operativa.
- Sin logotipo, colores ni tipografías oficiales, las decisiones visuales son provisionales y se documentan como tales.
- `ux-ui` define el sistema de diseño antes de que `frontend` implemente pantallas.

## Seguridad

- 2FA obligatorio para administradores y para docentes con privilegios administrativos, según el alcance de la propuesta. Opcional para alumnos.
- Protección contra automatización y límite de intentos en registro e inicio de sesión.
- Un alumno no puede acceder a materiales de cursos en los que no está inscripto. Enlaces temporales generados y validados correctamente.
- Respaldos configurados o documentados, con procedimiento de restauración probado antes de producción.
- `backend-security` revisa las decisiones de seguridad antes de aprobar módulos sensibles.

## Flujo de trabajo

1. Análisis: `product-analyst`, `architect`, `ux-ui` y `qa-auditor` (riesgos y criterios).
2. Planificación: el director integra módulos, dependencias, prioridades, entregables, criterios, riesgos y orden.
3. Implementación: `backend-security` (datos, auth, autorización), `frontend` (interfaces), `ux-ui` (consistencia), `architect` (límites).
4. Auditoría: `qa-auditor` verifica requisitos, flujos, integridad, permisos, seguridad, responsive, regresiones, calidad visual y `CLAUDE.md`.
5. Aceptación: implementado, de punta a punta, con pruebas, permisos respetados, sin errores críticos, criterios cumplidos y auditoría superada.

Cronograma de referencia de Fase 1: semana 1 análisis, arquitectura, diseño, flujos y base técnica. Semana 2 autenticación, perfiles, base de datos, cursos, contenidos e inscripciones. Semana 3 campus, videos, progreso, evaluaciones y certificados. Semana 4 mensajería, reportes, seguridad, pruebas, correcciones y despliegue. Es una referencia, no una autorización para omitir controles.

## Exclusiones de la primera versión

Pagos, checkout, suscripciones, facturación, reembolsos, apps nativas, producción de cursos, videos o manuales, laboratorios reales, infraestructura de máquinas virtuales, transmisión propia de clases y acreditaciones oficiales. Los certificados son propios de la academia. Los costos de terceros se identifican por separado.

## Definiciones pendientes

Nombre e identidad institucional, modelo académico, modalidad de acceso, volumen de usuarios y simultáneos, volumen de video, criterios de aprobación de certificados, carga horaria, asistencia, frecuencia de clases en vivo, plataforma de videoconferencia, tipos de laboratorios, presupuesto de infraestructura, garantía, soporte, mantenimiento y titularidad del código. No se inventan respuestas: si una definición bloquea una decisión importante, se consulta; si no, se usa una decisión provisional documentada y reversible.

## Documentación

`docs/requisitos/`, `docs/arquitectura/`, `docs/diseno/`, `docs/decisiones/`, `docs/qa/`, `docs/plan-de-desarrollo/` y el documento principal `docs/PLAN-MAESTRO.md`. Estados obligatorios en el plan: implementado y verificado, implementado sin verificar, parcial, pendiente, fuera del alcance actual y bloqueado por una decisión.

## Modelos

Director: Fable 5.2. Agentes: Opus 5.5. Si el modelo real es otro, se informa y no se simula.
