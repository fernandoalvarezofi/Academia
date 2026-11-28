# CLAUDE.md — Academia de Ciberseguridad

Este es el documento rector del proyecto. Todo trabajo futuro (código, base de datos, diseño, documentación y pruebas) debe cumplir estas reglas. Si una instrucción puntual entra en conflicto con este documento, hay que señalar el conflicto y pedir confirmación antes de avanzar.

---

## 1. Fuente de verdad

- **`Propuesta.pdf` es la especificación funcional y técnica inicial del proyecto.** Ubicación: `docs/Propuesta.pdf` (versión 1.1, noviembre de 2026, 11 páginas). `docs/Propuesta.txt` es una copia en texto para lectura de los agentes; ante cualquier diferencia, prevalece el PDF.
- Antes de diseñar o implementar cualquier módulo, hay que consultar la sección correspondiente de la propuesta.
- Si la propuesta es ambigua, incompleta o contradictoria, se pregunta. No se completa con supuestos propios sin dejarlo explícito.
- **No modificar el alcance aprobado sin autorización.** Cualquier funcionalidad que no esté en la propuesta, o que cambie su comportamiento, se propone primero y se implementa solo con aprobación explícita.

## 2. Stack tecnológico

| Capa | Tecnología |
|---|---|
| Framework | Next.js (App Router) |
| UI | React |
| Lenguaje | TypeScript (modo `strict`) |
| Estilos | Tailwind CSS y componentes propios |
| Base de datos | PostgreSQL (Supabase) |
| Autenticación | Supabase Auth (con doble factor) |
| Archivos | Supabase Storage (acceso privado) |
| Video | Bunny Stream (enlaces firmados) |
| Hosting | Vercel (entornos de prueba y producción) |
| Código | Git y GitHub |

- No incorporar frameworks, librerías de UI, ORMs ni servicios externos fuera de este stack sin justificarlo y obtener aprobación.
- Cada dependencia nueva debe tener un motivo concreto, mantenimiento activo y licencia compatible.

## 3. Arquitectura

- **Modular y escalable:** organizar el código por dominio o funcionalidad, no por tipo de archivo. Cada módulo encapsula su UI, lógica, tipos, validaciones y acceso a datos.
- Separar claramente:
  - Presentación (componentes React).
  - Lógica de negocio (servicios o acciones de servidor).
  - Acceso a datos (consultas a Supabase).
- Priorizar Server Components y lógica en servidor. Usar Client Components solo cuando haga falta interactividad.
- Componentes reutilizables en una capa compartida de UI; nada de duplicar componentes entre módulos.
- Estructura base del repositorio:
  - `src/`: código de la aplicación.
  - `supabase/`: migraciones, políticas RLS, funciones y seeds de desarrollo.
  - `tests/`: pruebas automatizadas.
  - `docs/`: especificación, decisiones técnicas y documentación.
  - `public/`: assets estáticos.

## 4. Seguridad (prioridad máxima)

Es una plataforma de ciberseguridad: la seguridad del propio producto tiene que ser ejemplar.

- **Control de acceso por roles en dos capas, siempre:**
  1. **Servidor:** verificar sesión y rol en cada acción de servidor, route handler y página protegida. Nunca confiar en validaciones hechas solo en el cliente.
  2. **Base de datos:** Row Level Security (RLS) habilitado en **todas** las tablas expuestas, con políticas explícitas por rol. Ninguna tabla nueva queda sin RLS.
- Ocultar un botón en la UI no es control de acceso; es solo experiencia de usuario.
- La `service_role` key de Supabase nunca llega al cliente ni a variables `NEXT_PUBLIC_*`.
- Validar y sanear toda entrada en el servidor (esquemas tipados).
- Secretos solo en variables de entorno; nunca en el repositorio. Mantener un `.env.example` sin valores reales.
- Prevenir OWASP Top 10: inyección, XSS, CSRF, IDOR, exposición de datos sensibles, configuración insegura.
- Los mensajes de error al usuario no exponen detalles internos (stack traces, SQL, IDs internos).
- Registrar las acciones sensibles (cambios de rol, accesos administrativos, operaciones críticas) cuando la propuesta lo requiera.

## 5. Rendimiento

- Optimizar consultas: seleccionar solo las columnas necesarias, indexar claves foráneas y columnas filtradas, evitar consultas N+1.
- Paginar los listados.
- Optimizar imágenes y fuentes con las herramientas de Next.js.
- Minimizar el JavaScript enviado al cliente.

## 6. Estándares de código y comentarios (obligatorio)

Se aplica a todo el código nuevo y a cada archivo existente que se modifique.

### Comentarios

1. **No** agregar comentarios innecesarios.
2. No explicar con comentarios lo que el propio código ya expresa claramente.
3. No comentar operaciones obvias.
4. No agregar comentarios decorativos ni párrafos explicativos dentro de los archivos.
5. No usar comentarios para repetir el nombre de funciones, variables o componentes.
6. Mantener el código limpio, conciso y profesional.
7. Priorizar nombres descriptivos para funciones, variables y componentes antes que comentarios.
8. Usar comentarios **solo** cuando haya una razón técnica real: una decisión no evidente, una limitación o un comportamiento complejo.
9. No generar bloques de comentarios al inicio de cada función o componente.
10. No agregar comentarios que marquen el inicio o el fin de una sección.

La documentación va en archivos Markdown separados dentro de `docs/`, no dispersa por el código fuente.

### Calidad del código

Evitar:
- Código redundante.
- Funciones excesivamente largas.
- Abstracciones innecesarias.
- Variables, imports y parámetros sin uso.
- Código duplicado.
- Soluciones artificialmente complejas.

Además:
- TypeScript `strict`. Sin `any` salvo justificación técnica real.
- Funciones pequeñas con una sola responsabilidad.
- Sin código muerto, sin `console.log` olvidados, sin TODOs sin contexto.
- Manejo explícito de errores: nunca tragarlos en silencio.
- Tipos de base de datos generados desde Supabase, no escritos a mano.

## 7. Calidad visual y UX

- **La calidad visual debe ser comparable con la de productos SaaS profesionales.**
- **Consistencia visual en todos los entornos de la plataforma** (los definidos en `Propuesta.pdf`): un mismo sistema de diseño en todos.
- Definir tokens de diseño (colores, tipografía, espaciado, radios, sombras) en la configuración de Tailwind y usarlos siempre. Nada de valores arbitrarios sueltos.
- Diseño responsive (mobile, tablet y desktop).
- Cada vista contempla sus estados: carga, vacío, error y éxito.
- Accesibilidad: HTML semántico, contraste adecuado, navegación por teclado, `alt` y `aria-*` donde corresponda.

## 8. Integridad funcional: nada simulado

- **No crear funcionalidades simuladas.** Si algo se muestra como funcional, tiene que funcionar de verdad de punta a punta.
- **No dejar botones sin funcionalidad.** Todo elemento interactivo ejecuta una acción real. Si una función todavía no está implementada, el elemento no se muestra (o se marca claramente como "próximamente" solo con aprobación).
- **No usar datos ficticios como si fueran reales.** Nada de métricas, testimonios, alumnos, certificaciones o estadísticas inventadas en la interfaz.
- Los datos de prueba solo se permiten en entornos de desarrollo o test, identificados como tales (seeds en `supabase/`), y nunca llegan a producción.

## 9. Cambios seguros

- **No realizar cambios destructivos sin autorización explícita.** Esto incluye:
  - Borrar o renombrar tablas o columnas, y migraciones que pierdan datos.
  - Eliminar archivos, módulos o funcionalidades.
  - Reescribir el historial de git o hacer force push.
  - Modificar datos en entornos compartidos o de producción.
- Los cambios de esquema se hacen siempre mediante migraciones versionadas en `supabase/migrations/`; nunca editando la base a mano. Las redacta `backend-security`. En el proyecto de **prueba** las aplica `release-manager` cuando el director las aprueba (autorización general del usuario del 28/11/2026). En producción, solo con autorización explícita del usuario para cada caso.
- **No modificar funcionalidades existentes sin analizar antes sus dependencias:** identificar quién usa el código afectado (componentes, rutas, políticas RLS, tipos, pruebas) y explicar el impacto antes de cambiarlo.
- No instalar dependencias, herramientas ni plugins sin autorización.

## 10. Pruebas y definición de terminado

- **Probar cada módulo antes de considerarlo terminado.** Un módulo está terminado solo cuando:
  1. Cumple lo especificado en `Propuesta.pdf`.
  2. Compila sin errores de TypeScript y pasa el linter.
  3. Tiene pruebas de su lógica crítica y pasan.
  4. Las políticas RLS y los controles de rol fueron verificados con al menos un caso permitido y uno denegado por rol relevante.
  5. El coordinador lo revisó manualmente en el navegador, incluyendo estados de error y vacío, y en mobile.
  6. No deja botones muertos, datos ficticios ni funcionalidades simuladas.
- Si una prueba falla, se informa tal cual. No se declara terminado algo que no fue verificado.
- Docker no funciona en la máquina de desarrollo (decisión del usuario del 28/11/2026): las pruebas de RLS y permisos corren contra el proyecto Supabase de prueba, con usuarios y datos de prueba identificados como tales, nunca contra producción.

## 11. Documentación

- **Documentar las decisiones técnicas importantes** en `docs/decisiones/` en formato ADR (contexto, decisión, alternativas consideradas, consecuencias). Un archivo por decisión: `NNNN-titulo-corto.md`.
- Son decisiones importantes, por ejemplo: elección de librerías, modelo de datos, estrategia de autenticación y roles, estructura de módulos y cambios de arquitectura.
- Mantener actualizados `README.md` (instalación y ejecución) y `.env.example`.
- En el código, comentarios solo según la sección 6.

## 12. Forma de trabajo por etapas

- **Trabajar por etapas** definidas a partir de la propuesta (por ejemplo: fundación del proyecto → autenticación y roles → módulos funcionales → pulido y despliegue).
- Al iniciar cada etapa: presentar el plan (qué se va a hacer, archivos y tablas afectados, riesgos).
- Al terminar cada etapa: resumir lo hecho, lo verificado y lo pendiente.
- **Pedir aprobación antes de avanzar cuando corresponda:** cambios de alcance, decisiones de arquitectura, nuevas dependencias, cambios de esquema, operaciones destructivas y el paso de una etapa a la siguiente.
- Las dependencias de base (validación de esquemas, framework de pruebas, herramientas de desarrollo) se proponen juntas en la etapa de fundación, con su justificación, y se instalan solo después de aprobarlas.
- Ante una duda que cambia lo que se va a construir, preguntar. Ante una decisión menor con un estándar claro, aplicar el estándar y dejarlo indicado.

## 13. Equipo de agentes y jerarquía

### Jerarquía y modelos

- **Director (coordinador): Fable 5.2** (`claude-fable-5-2`), configurado en `.claude/settings.json` como modelo de la sesión principal. Comprende el objetivo, define la estrategia, toma las decisiones de arquitectura y producto, distribuye tareas, resuelve conflictos, revisa las entregas, controla el cumplimiento de este documento, mantiene `docs/PLAN-MAESTRO.md` y autoriza el cierre de cada etapa. No delega su responsabilidad de dirección y es el único que habla con el usuario para pedir aprobaciones.
- **Ejecución: Opus 5.5** (`claude-opus-5-5`), fijado con `model:` en cada archivo de `.claude/agents/`.
- El modelo real depende de la configuración y de la cuenta. Si la sesión corre con otro modelo, se informa y no se simula la jerarquía.
- Los agentes no modifican unilateralmente decisiones generales de arquitectura, comunican bloqueos y riesgos al director y nunca declaran terminado un módulo ni el proyecto por su cuenta.

### Reparto

| Agente | Responsabilidad | Escribe en |
|---|---|---|
| `product-analyst` | Requisitos, flujos, criterios de aceptación y control de alcance según la propuesta | `docs/requisitos/` |
| `architect` | Estructura modular, modelo de datos conceptual, convenciones, migraciones, errores, integraciones, testing, ADR | `docs/arquitectura/`, `docs/decisiones/`, archivos raíz de configuración |
| `ux-ui` | Identidad visual provisional, sistema de diseño, UX, accesibilidad y consistencia entre entornos | `docs/diseno/`, tokens de diseño |
| `backend-security` | PostgreSQL, Supabase Auth/Storage, RLS, capa de datos y autorización, enlaces firmados, auditoría y revisión de seguridad | `supabase/`, capa de datos y autorización en `src/` |
| `frontend` | Páginas, componentes propios, navegación, estados, SEO técnico y rendimiento | `src/` (excepto la capa de datos y autorización) |
| `qa-auditor` | Riesgos, criterios de aceptación, pruebas, permisos, integridad, regresiones y veredicto independiente | `tests/`, `docs/qa/` |
| `release-manager` | Publicación: verificación previa, commit y push a `main` (despliegue automático en Vercel), migraciones en la base de prueba y control del despliegue | Historial de git y base de prueba |
| Director | Integración, plan maestro, revisión en navegador, aprobación de lo que se publica | `docs/PLAN-MAESTRO.md`, `docs/plan-de-desarrollo/` |

### Publicación continua

- Repositorio `fernandoalvarezofi/Academia` (rama `main`), conectado al proyecto de Vercel `academia-ciberseguridad` (https://academia-ciberseguridad.vercel.app): cada push a `main` despliega.
- Base de prueba: Supabase `academia-cliclex-staging` (`uxdlqeknreyxaptpzqdf`, `sa-east-1`). No hay base de producción todavía.
- Todo trabajo aprobado por el director (y por QA cuando corresponde) lo publica `release-manager`, con verificación previa. El usuario autorizó la publicación continua y los commits el 28/11/2026.
- Lo publicado es un entorno de prueba: los datos institucionales relevados no se cargan como reales sin confirmación de la institución.

### Protocolo de asignación

Los subagentes arrancan sin el contexto de la conversación. Cada tarea incluye:
1. Objetivo concreto, entregable y criterios de aceptación.
2. Referencias a leer: secciones de la propuesta, documentos de `docs/` relevantes.
3. Archivos y carpetas que puede escribir en esa tarea. Todo lo demás es solo lectura.
4. Restricciones vigentes de la etapa (por ejemplo: no escribir código, no instalar, no ejecutar migraciones).
5. Formato de entrega con evidencia.

### Orden y paralelización

- Flujo: análisis → planificación → implementación → auditoría → aceptación.
- En paralelo, solo tareas sobre archivos y responsabilidades disjuntos.
- Los archivos compartidos (`package.json`, lockfile, tipos generados, tokens, configuración) se modifican de a un agente por vez.

### Conflictos

- Alcance: decide `product-analyst` con base en la propuesta. Si la propuesta no lo resuelve, decide el usuario.
- Técnica: propone `architect` y decide el director. Si afecta alcance, arquitectura aprobada o dependencias, decide el usuario.
- Ante un conflicto entre seguridad y conveniencia, prevalece la seguridad. `backend-security` revisa los módulos sensibles antes de su aprobación.

### Validación y evidencia

- El director no da por buena una entrega solo por el informe del agente: vuelve a ejecutar typecheck, lint y pruebas.
- Quien implementa no se autoaprueba. `qa-auditor` tiene independencia técnica y autoridad para rechazar.
- Toda entrega de implementación o de pruebas incluye: comandos exactos, código de salida, cantidad de pruebas pasadas, fallidas y omitidas, y el fragmento relevante de la salida.
- Veredictos de QA: **APROBADO**, **CON OBSERVACIONES**, **RECHAZADO** o **NO VERIFICABLE**.

### Agentes del plugin ECC

Los agentes de `ecc` (por ejemplo, `ecc:security-reviewer`, `ecc:database-reviewer`, `ecc:code-reviewer`) pueden usarse como revisores adicionales, invocados con `model: opus` y con las reglas de este documento en la tarea. No reemplazan a los agentes del proyecto. No se aplican sin autorización sus instrucciones de instalar (`npm install -g agent-browser`) ni de borrar y reinstalar dependencias.
