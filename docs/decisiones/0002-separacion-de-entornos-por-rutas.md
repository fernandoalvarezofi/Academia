# 0002 — Separación de los entornos de la plataforma por rutas y layouts

Estado: **Aceptado** (ADR 0007)

## Contexto

La Propuesta §03 define cuatro entornos que comparten usuarios y datos pero tienen funciones y permisos diferenciados: sitio público, campus del alumno, administración académica y entorno práctico (Fase 3). Las instrucciones del director piden identidad visual compartida con experiencias diferenciadas. La Fase 1 tiene tres perfiles: administrador, docente y alumno (Propuesta §07).

## Decisión

- Una sola aplicación y un solo dominio, con un segmento de rutas por entorno:
  - `(public)` para el sitio público (`/`, `/cursos`, `/instructores`, `/preguntas-frecuentes`, `/contacto`, `/certificados`).
  - `(auth)` para ingreso, registro, recuperación y 2FA.
  - `/campus/**` para el alumno.
  - `/admin/**` para administración académica, compartido por `admin` y `teacher`, con navegación y datos filtrados por rol.
- Cada entorno tiene su layout (con el mismo sistema de diseño) y su `error.tsx`.
- El layout de cada entorno verifica sesión, perfil activo, rol y nivel de autenticación; además cada página, acción y route handler repite la verificación (ADR 0003). El middleware solo refresca la sesión y redirige si no hay sesión.
- Las páginas públicas usan un cliente sin cookies y son cacheables; `/campus` y `/admin` son dinámicas y `noindex`.
- El entorno práctico no tiene rutas en Fase 1.

## Alternativas consideradas

- **Subdominios por entorno (`campus.` y `admin.`):** aísla cookies, pero exige configuración de dominios y sesión entre subdominios, y suma costo operativo en Fase 1. Puede adoptarse más adelante sin cambiar los módulos.
- **Aplicaciones separadas por entorno:** duplica componentes, autenticación y despliegues; contradice el sistema modular único (Propuesta §08).
- **Entorno `/docente` separado:** duplicaría las pantallas de edición de cursos; la restricción del docente es por fila (sus cursos asignados), no por ruta.
- **Autorización solo en middleware:** el middleware no cubre por sí solo acciones de servidor ni garantiza la verificación en cada render; se usa solo como optimización.

## Consecuencias

- Un solo despliegue y una sesión compartida; navegación coherente entre entornos.
- Las secciones exclusivas de `admin` dentro de `/admin` (alumnos, docentes, auditoría, indicadores generales) requieren verificación explícita de rol en cada página y acción.
- Si en el futuro se requieren subdominios, se cambia el enrutamiento sin tocar los módulos.
