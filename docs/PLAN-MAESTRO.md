# Plan maestro — Academia de Ciberseguridad

Documento principal del proyecto. Integra el análisis de la Etapa 1 y remite a los documentos de detalle; no los duplica.

| Dato | Valor |
|---|---|
| Fuente de verdad | `docs/Propuesta.pdf` v1.1 (noviembre de 2026), copia de lectura en `docs/Propuesta.txt` |
| Reglas de ingeniería | `CLAUDE.md` |
| Directivas del responsable | `docs/plan-de-desarrollo/instrucciones-del-director.md` |
| Etapa actual | **Etapa 1 · Análisis y diseño: análisis terminado, pendiente de aprobación del usuario** |
| Última actualización | 28 de noviembre de 2026 |

**Nota sobre modelos.** La Etapa 1 la dirigió una sesión con Opus 5.5, no con Fable 5.2: `.claude/settings.json` fija Fable 5.2 como director a partir de la siguiente sesión. Se verificó que la cuenta tiene acceso a Fable 5.2. Los agentes están fijados en Opus 5.5 en su frontmatter.

## 1. Estados

| Estado | Significado |
|---|---|
| ✅ Implementado y verificado | Funciona de punta a punta y superó la auditoría de QA con evidencia |
| 🟡 Implementado sin verificar | Existe, pero sin auditoría o sin evidencia |
| 🟠 Parcial | Implementado en parte |
| ⬜ Pendiente | No iniciado |
| ⛔ Bloqueado | Requiere una decisión del usuario para avanzar |
| ➖ Fuera del alcance actual | Fase 2, Fase 3 o excluido por la propuesta |

## 2. Diagnóstico del repositorio

Verificado el 28 de noviembre de 2026.

- Repositorio git local sin commits, rama `master` (se renombra a `main` en el primer commit). Sin remoto.
- Carpetas `src/`, `supabase/`, `tests/` y `public/` vacías. **No existe código de aplicación, `package.json`, migraciones ni pruebas.**
- Existe: `CLAUDE.md`, `.claude/agents/` (seis agentes), `.claude/settings.json` y la documentación de `docs/` generada en esta etapa.
- Herramientas de la máquina: Node 24.21.0, npm 11.19.0, git 2.55, GitHub CLI 2.105 (sin sesión), Vercel CLI 68.0.0, Supabase CLI 3.4.0, Docker 29.7.2 (**el motor no responde**), Python 3.12.10, Poppler 26.09.0.

**Conclusión:** proyecto en cero. Nada está implementado; ningún módulo puede marcarse en otro estado que no sea pendiente, bloqueado o fuera de alcance.

## 3. Matriz de cumplimiento de la propuesta (Fase 1)

Requisitos detallados con sus criterios de aceptación en `docs/requisitos/requisitos-fase-1.md` (66 funcionales y 17 no funcionales).

| Módulo (Propuesta §04) | IDs | Estado | Bloqueo |
|---|---|---|---|
| Sitio público y catálogo | RF-CAT | ⬜ | DP-11 (filtros) y DP-12 (contenidos) no bloquean el inicio |
| Campus del alumno | RF-CAM | ⬜ | DP-10 (lección completada) |
| Video y clases en vivo | RF-VID | ⬜ | Cuenta de Bunny Stream de la institución |
| Cursos y materiales | RF-CUR | ⬜ | D-09 (facultades del docente) |
| Alumnos | RF-ALU | ⬜ | DP-16 (ciclo de vida de datos) |
| Docentes | RF-DOC | ⬜ | D-09 |
| Evaluaciones | RF-EVA | ⛔ | DP-17 (reglas de intentos y tiempo vencido) |
| Certificados | RF-CER | ⛔ | DP-06 (criterio de aprobación y datos visibles) |
| Mensajería interna | RF-MSJ | ⬜ | DP-14 (correo) para los avisos; D-13 |
| Comunicaciones (correos) | RF-COM | ⛔ | DP-14 (proveedor de correo) |
| Reportes | RF-REP | ⬜ | D-10 ("completaron" frente a "egresados") |
| Perfiles y administración | RF-ADM | ⬜ | D-01 (2FA docentes), DP-03 (registro) |
| Requisitos no funcionales (§09) | RNF | ⬜ | Respaldos, monitoreo y captcha requieren servicios por aprobar |
| Gamificación | — | ➖ | No incluida en Fase 1 |
| Fase 2 completa | — | ➖ | Prevista en el modelo de datos, sin implementar |
| Fase 3 (laboratorios) | — | ➖ | Requiere diseño propio de aislamiento, amenazas y costos |

## 4. Arquitectura técnica propuesta

Detalle en `docs/arquitectura/arquitectura.md` y ADR 0001 a 0006 en `docs/decisiones/` (todos **Propuestos**).

- **Monolito modular** en una sola aplicación Next.js (ADR 0001). Once módulos de dominio en `src/modules/`: `auth`, `users`, `courses`, `enrollments`, `progress`, `assessments`, `certificates`, `messaging`, `reports`, `audit` y `site`. Código compartido en `src/shared/`; `src/app/` solo compone rutas.
- Un módulo consume los servicios de otro, nunca su capa de datos. Se hace cumplir con ESLint (`no-restricted-imports`) y `server-only`.
- **Entornos por rutas** (ADR 0002): sitio público, autenticación, `/campus` (alumno) y `/admin` (administrador y docente con permisos por rol y por fila).
- **Autorización en servidor y RLS** en todas las tablas (ADR 0003), con 2FA exigido en servidor y en RLS.
- **Firma en servidor** de videos de Bunny Stream y materiales de Storage, después de verificar la inscripción (ADR 0004).
- **Tres entornos de ejecución** (ADR 0005): local, prueba (`staging`) y producción (`main`), cada uno con su proyecto de Supabase y su biblioteca de Bunny. Migraciones solo hacia adelante.
- Fase 3 en infraestructura separada; Fase 2 prevista sin implementar.

## 5. Modelo de datos propuesto

Detalle en `docs/arquitectura/modelo-de-datos.md` (conceptual, sin SQL).

Entidades de Fase 1: `profiles`, `teacher_profiles`, `courses`, `course_teachers`, `course_modules`, `lessons`, `lesson_materials`, `enrollments`, `lesson_progress`, `quizzes`, `quiz_questions`, `quiz_options`, `quiz_attempts`, `attempt_answers`, `certificates`, `conversations`, `conversation_members`, `messages` y `audit_log`.

Garantías clave: certificado único por alumno y curso con emisión idempotente en la base; el alumno no puede leer las respuestas correctas; registro de auditoría de solo inserción. Convención propuesta: nombres en inglés en código y base. **Debe aprobarse antes de la primera migración.**

## 6. Roles y permisos

Matriz completa en `docs/requisitos/roles-y-permisos.md` y modelo en ADR 0006.

| Perfil | Alcance en Fase 1 |
|---|---|
| Visitante | Sitio público, catálogo, fichas, validación pública de certificados |
| Alumno | Su campus, cursos en los que está inscripto, su progreso, intentos, certificados y consultas |
| Docente | Cursos asignados, sus contenidos y las consultas de sus alumnos. Facultades exactas pendientes (D-09) |
| Administrador | Unifica superadministrador y administrador académico. Gestión total, con 2FA obligatorio y auditoría |

Coordinador y tutor quedan para la Fase 2. Hasta resolver D-09, el docente recibe la opción más restrictiva.

## 7. Sistema de diseño propuesto

Detalle en `docs/diseno/` (todo **PROVISIONAL** hasta recibir la identidad institucional).

- Dirección editorial y técnica: la tipografía arma la jerarquía, separadores de 1 px, la tarjeta solo para cursos, sin degradados ni sombras decorativas.
- Un color de marca (azul cobalto `#1F47B8`) sobre neutros fríos; bandas oscuras en el sitio público.
- IBM Plex Sans e IBM Plex Mono (SIL OFL 1.1), autoalojadas.
- Contrastes WCAG 2.2 AA calculados por `ux-ui` y **verificados por el director** con la fórmula de luminancia: todos coinciden.
- 45 componentes base especificados; layouts y pantallas clave de los cuatro entornos con estados de carga, vacío, error y éxito.

## 8. Plan de seguridad

Detalle en `docs/arquitectura/plan-de-seguridad.md`. Puntos centrales:

- Sesiones con nivel `aal2` exigido en servidor y RLS para perfiles con 2FA.
- Verificación de usuario activo, inscripción activa y contenido publicado antes de firmar cualquier enlace.
- Privilegios por columna para que nadie cambie su propio rol o estado.
- Corrección de evaluaciones, intentos y tiempo límite controlados en servidor y base.
- Códigos de certificado no adivinables y datos mínimos en la validación pública.
- Revocación de sesiones al desactivar usuarios.
- Riesgos residuales aceptables a documentar: grabación de pantalla, archivos maliciosos subidos por un docente comprometido, respaldos de Storage separados.

## 9. Plan de pruebas

Detalle en `docs/qa/plan-de-pruebas.md` y `docs/qa/criterios-transversales.md`.

- Niveles: unitario, base de datos y RLS (pgTAP sobre Supabase local), E2E con accesibilidad, responsive, seguridad y prueba de restauración de respaldos.
- Diez recorridos E2E y matriz de permisos con casos permitidos y denegados por perfil.
- Evidencia obligatoria y veredictos según `CLAUDE.md` §13.
- **Bloqueo:** sin Docker no hay base local; las verificaciones de RLS y correo quedan NO VERIFICABLES hasta resolverlo.

## 10. Inventario de módulos, dependencias y responsables

| # | Módulo | Depende de | Responsables | Estado |
|---|---|---|---|---|
| M0 | Fundación: dependencias aprobadas, proyecto Next.js, configuración, CI, Supabase local y de prueba, tokens y componentes base | Aprobación del plan | `architect` (configuración), `ux-ui` (tokens), `frontend` (componentes), `backend-security` (Supabase) | ⬜ |
| M1 | Autenticación, perfiles, roles, 2FA y auditoría base | M0, DP-03, D-01 | `backend-security`, `frontend` | ⬜ |
| M2 | Cursos, módulos, lecciones, materiales y video | M1, D-09, cuenta Bunny | `backend-security`, `frontend` | ⬜ |
| M3 | Sitio público y catálogo | M2 | `frontend`, `backend-security` | ⬜ |
| M4 | Alumnos e inscripciones | M1, M2, DP-16 | `backend-security`, `frontend` | ⬜ |
| M5 | Campus y progreso | M2, M4, DP-10 | `frontend`, `backend-security` | ⬜ |
| M6 | Evaluaciones | M2, M4, DP-17 | `backend-security`, `frontend` | ⛔ |
| M7 | Certificados y validación pública | M5, M6, DP-06 | `backend-security`, `frontend` | ⛔ |
| M8 | Correos transaccionales | DP-14; usado por M1, M4, M7, M9 | `backend-security` | ⛔ |
| M9 | Mensajería interna | M1, M2, M4, M8 | `backend-security`, `frontend` | ⬜ |
| M10 | Reportes y panel de administración | M4, M5, M6, M7 | `backend-security`, `frontend` | ⬜ |
| M11 | Endurecimiento, prueba de restauración, monitoreo y despliegue | Todos | `backend-security`, `qa-auditor`, director | ⬜ |

Transversal en todos los módulos: `ux-ui` revisa consistencia visual, `architect` revisa límites, `qa-auditor` audita y emite veredicto, el director revisa en navegador y aplica migraciones autorizadas.

**Criterios de aceptación de cada módulo:** los de sus IDs en `docs/requisitos/requisitos-fase-1.md`, más la definición de terminado de `CLAUDE.md` §10 y `docs/qa/criterios-transversales.md`.

## 11. Cronograma propuesto

La propuesta (§05) define cinco etapas en unas cuatro semanas desde la aprobación del alcance, condicionadas a que la institución entregue identidad, un curso de prueba y aprobaciones a tiempo (§11). §05 no ubica mensajería ni reportes; se proponen en la semana 4, según las instrucciones del director (D-04).

| Etapa (§05) | Semanas | Módulos | Resultado esperado |
|---|---|---|---|
| 1 · Análisis y diseño | 1 | Este plan, M0 | Alcance y diseños aprobados |
| 2 · Base técnica | 1 y 2 | M0, M1, M4 | Entorno de pruebas con acceso por perfil |
| 3 · Cursos y campus | 2 y 3 | M2, M3, M5 | Recorrido completo del alumno en un curso |
| 4 · Evaluaciones y certificados | 3 | M6, M7, M8 | Ciclo cerrado desde la inscripción hasta el certificado |
| 5 · Pruebas y lanzamiento | 4 | M9, M10, M11 | Plataforma en producción |

Riesgo R-P01: el plazo es ajustado para el alcance más los controles obligatorios. Las fechas no justifican omitir pruebas ni auditorías.

## 12. Riesgos principales

Registro completo (37 riesgos) en `docs/qa/riesgos.md`.

| ID | Riesgo | Severidad |
|---|---|---|
| R-S01 | RLS o controles de servidor incompletos (IDOR) | Crítica |
| R-Q01 | Docker no responde: sin base local para probar RLS | Crítica |
| R-D01 | Cuentas de servicios de la institución no disponibles a tiempo | Alta |
| R-F01 | Criterio de aprobación no definido: bloquea certificados | Alta |
| R-P01 | Plazo de cuatro semanas insuficiente | Alta |
| R-D03 | Sin proveedor de correo; el SMTP de Supabase no sirve en producción | Alta |
| R-S03 | Intentos y tiempo límite manipulables | Alta |
| R-S08 | Respaldos sin habilitar o restauración sin probar | Alta |

## 13. Decisiones pendientes del usuario

Detalle en `docs/requisitos/definiciones-pendientes.md` (DP-01 a DP-17), `docs/requisitos/discrepancias.md` (D-01 a D-16), `docs/arquitectura/plan-de-seguridad.md` §12 y `docs/diseno/decisiones-visuales-provisionales.md`.

### Bloquean el inicio de la implementación

1. Aprobar la arquitectura (ADR 0001 a 0006) y la convención de nombres en inglés.
2. Aprobar las dependencias de `docs/arquitectura/dependencias-propuestas.md`.
3. **DP-03:** ¿registro público de alumnos o solo alta por el administrador?
4. **D-01:** ¿qué docentes requieren 2FA? Opciones: solo administradores, todos los docentes (recomendado por `backend-security`), o docentes que además administran.
5. **D-09:** ¿el docente puede crear y publicar cursos o solo editar los asignados? ¿Ve el progreso de sus alumnos?
6. **DP-02:** ¿el modelo académico necesita anticipar cohortes o programas?
7. **DP-16:** ¿qué pasa con los datos al desactivar o dar de baja usuarios y contenidos?
8. Resolver Docker en la máquina de desarrollo.

### Bloquean módulos posteriores (necesarias antes de la semana 3)

9. **DP-06 y DP-17:** criterio de aprobación del curso, qué intento cuenta, qué pasa al vencer el tiempo y qué datos muestra la validación pública.
10. **DP-10:** cuándo se considera completada una lección.
11. **DP-14:** proveedor de correo (Resend, Postmark, SES o Brevo).
12. Servicios de monitoreo, captcha y plan de Supabase con respaldos.

### Bloquean el lanzamiento

13. Cuentas de servicios a nombre de la institución (§11): Supabase, Vercel, Bunny, correo y dominio.
14. **DP-15:** textos legales y cumplimiento de la Ley 25.326.
15. **DP-01:** identidad institucional definitiva (nombre, logotipo, colores, tipografías).

### Decisiones visuales provisionales a confirmar

IBM Plex como tipografía, Lucide como iconografía, solo modo claro en Fase 1 y tono en voseo rioplatense.

### Resueltas en esta etapa

- **D-11:** `CLAUDE.md` §2 ya incluye Supabase Auth, Storage, Bunny Stream, Vercel y GitHub, alineado con la propuesta §08.
- **D-04:** tabla de etapas de §05 confirmada contra el PDF; mensajería y reportes propuestos en la semana 4.

## 14. Plan de trabajo coordinado por agentes

| Etapa | Trabajo | Agentes | Paralelismo |
|---|---|---|---|
| 1 · Análisis | ✅ Requisitos, arquitectura, diseño, seguridad, riesgos y pruebas | Los seis | Paralelo (carpetas disjuntas) |
| 2 · Planificación | ✅ Este plan maestro | Director | — |
| Aprobación | Decisiones de la sección 13 | Usuario | — |
| M0 · Fundación | Configuración raíz y dependencias aprobadas → Supabase local y CI → tokens → componentes base | `architect` → `backend-security` → `ux-ui` → `frontend` | Secuencial: archivos compartidos |
| M1 a M10 | Por módulo: esquema y RLS → capa de datos → interfaz → revisiones → auditoría | `backend-security` → `frontend` → `ux-ui` y `architect` → `qa-auditor` | Módulos independientes en paralelo cuando no comparten archivos |
| M11 | Revisión de seguridad, restauración, monitoreo y despliegue | `backend-security`, `qa-auditor`, director | Secuencial |

Toda entrega se revisa según `CLAUDE.md` §13: el director vuelve a ejecutar las verificaciones y `qa-auditor` tiene autoridad para rechazar.
