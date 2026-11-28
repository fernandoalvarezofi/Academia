# Estado real de implementación — Fase 1

Actualizado: 28 de noviembre de 2026. Fuente de alcance: `docs/Propuesta.pdf` v1.1, ADR 0007, 0008 y 0009, `instrucciones-del-director.md`.

Estados: ✅ funcionando y verificado en ejecución · 🟡 construido, falta prueba con usuario real · ⬜ pendiente.

## Base y sesiones

| Elemento | Estado |
|---|---|
| Esquema con RLS: perfiles, roles, auditoría, catálogo, programas, inscripciones, solicitudes, progreso, contenido institucional, Storage | ✅ |
| Registro, ingreso, cierre, recuperación y restablecimiento de contraseña | 🟡 (registro confirmado con el primer usuario) |
| 2FA obligatorio para administradores y docentes | 🟡 |
| Aceptación de privacidad en primer ingreso (OAuth) e ingreso con Google | 🟡 (falta configurar el proveedor en Supabase) |
| Protección de `/campus` y `/admin` por rol | ✅ |

## A. Portal institucional

| Sección | Estado |
|---|---|
| Inicio con datos reales | ✅ |
| Programas, diplomaturas, especializaciones, cursos y seminarios (listado y ficha) | ✅ |
| Cuerpo docente, autoridades, convenios y certificaciones | ✅ |
| Noticias e investigaciones | ✅ |
| Inscripciones (proceso y solicitud desde la ficha) | ✅ |

## B. Campus y entorno privado

| Sección | Estado |
|---|---|
| Panel del estudiante con cursos, avance y retomar | 🟡 |
| Mis solicitudes | 🟡 |
| Cursos y módulos, clases y materiales (vista de lección, video Bunny, descarga firmada) | 🟡 (falta cargar credenciales de Bunny en Vercel) |
| Evaluaciones (cuestionarios, intentos, tiempo límite, corrección automática) | ✅ verificado en staging con 30 casos de permisos y flujo |
| Seguimiento del progreso por lección | 🟡 |
| Certificados con código único y validación pública | ✅ |
| Historial académico | ✅ (campus y ficha del alumno en administración, imprimible) |
| Mensajería alumno-docente y aviso por correo | ✅ (correos activos al cargar la clave de Resend) |

## Administración académica

| Sección | Estado |
|---|---|
| Panel con indicadores reales | 🟡 |
| Solicitudes: aprobar y rechazar con motivo | 🟡 |
| Programas: alta, edición y publicación | 🟡 |
| Usuarios: rol docente, activar y desactivar, inscripción manual | 🟡 |
| Cursos: módulos, lecciones, materiales, evaluaciones y asignación de docentes | 🟡 |
| Áreas, docentes públicos, autoridades, convenios y publicaciones | ✅ |
| Reportes por alumno y por curso, auditoría | ✅ (exportación CSV por curso) |

## Orden de trabajo acordado

1. ~~Usuarios y cursos en la administración.~~ Hecho.
2. ~~Vista de lección para el alumno con progreso y materiales.~~ Hecho.
3. ~~Evaluaciones y certificados con validación pública.~~ Hecho.
4. ~~Contenido institucional en la administración.~~ Hecho.
5. ~~Mensajería, correos, historial y reportes.~~ Hecho.
6. Endurecimiento: funciones auxiliares a esquema privado, captcha, monitoreo, respaldos.
