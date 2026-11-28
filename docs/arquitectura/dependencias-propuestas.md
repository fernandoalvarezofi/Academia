# Dependencias propuestas — fundación

Estado: **todas pendientes de aprobación del usuario** (`CLAUDE.md` §2, §9 y §12). No se instala nada hasta la aprobación. Versiones: la última estable al momento de instalar, fijadas en el lockfile; se verifica licencia y mantenimiento antes de instalar.

## Herramientas de entorno

| Herramienta | Justificación | Alternativa descartada | Estado |
|---|---|---|---|
| Node.js LTS (versión fijada en `engines` y `.nvmrc`) | Requisito de Next.js; LTS por estabilidad en Vercel | Versión "current": soporte corto | Pendiente de aprobación |
| npm | Incluido con Node; sin herramienta adicional | pnpm: más rápido, pero suma una herramienta sin necesidad real | Pendiente de aprobación |
| Docker Desktop | Requerido por Supabase CLI para la base local | Desarrollar contra un proyecto remoto: riesgo sobre datos compartidos | Pendiente de aprobación |
| GitHub Actions | CI dentro de GitHub (Propuesta §08) | Servicio de CI externo: otra cuenta y otro proveedor | Pendiente de aprobación |

## Dependencias de ejecución

| Paquete | Justificación | Alternativa descartada | Estado |
|---|---|---|---|
| `next`, `react`, `react-dom` | Stack fijado (Propuesta §08) | — | Pendiente de aprobación (instalación) |
| `@supabase/supabase-js` | Cliente oficial de Auth, base (PostgREST con RLS) y Storage | ORM con conexión directa (Prisma, Drizzle): fuera del stack y evita RLS si usa un rol privilegiado | Pendiente de aprobación |
| `@supabase/ssr` | Sesión de Supabase en cookies para Server Components, acciones y middleware | Manejo manual de cookies y refresco: propenso a errores de seguridad | Pendiente de aprobación |
| `zod` | Validación tipada de entradas en servidor y de variables de entorno (`CLAUDE.md` §4); inferencia de tipos | Valibot: más liviano, menor adopción; validación manual: duplicación y errores | Pendiente de aprobación |
| `server-only` | Error de compilación si un módulo de servidor (claves, `service_role`) se importa desde el cliente | Solo convención: no impide fugas accidentales | Pendiente de aprobación |

## Dependencias de desarrollo

| Paquete | Justificación | Alternativa descartada | Estado |
|---|---|---|---|
| `typescript`, `@types/node`, `@types/react`, `@types/react-dom` | TypeScript `strict` (Propuesta §08) | — | Pendiente de aprobación |
| `tailwindcss`, `@tailwindcss/postcss`, `postcss` | Stack fijado; tokens de diseño definidos por `ux-ui` | — | Pendiente de aprobación |
| `eslint`, `eslint-config-next` | Lint con reglas de Next.js, React, hooks y accesibilidad; límites entre módulos con `no-restricted-imports` | Biome: no cubre las reglas específicas de Next.js; `eslint-plugin-boundaries`: dependencia extra para algo que cubre la regla nativa | Pendiente de aprobación |
| `prettier`, `prettier-plugin-tailwindcss` | Formato uniforme y orden consistente de clases de Tailwind | Formato solo con ESLint: reglas de estilo desaconsejadas por el propio ESLint | Pendiente de aprobación |
| `supabase` (CLI) | Base local, migraciones versionadas, generación de tipos (`CLAUDE.md` §6) y pruebas de base con pgTAP | Instalación global: versión no reproducible entre desarrolladores y CI | Pendiente de aprobación |
| `vitest` | Pruebas unitarias e integración rápidas con soporte nativo de TypeScript | Jest: requiere configuración adicional de transpilación para TS y ESM | Pendiente de aprobación |
| `@playwright/test` | E2E de recorridos principales en varios navegadores y viewport móvil (Propuesta §10) | Cypress: soporte de múltiples pestañas y navegadores más limitado | Pendiente de aprobación |
| `@axe-core/playwright` | Verificación automática de accesibilidad dentro de los E2E (`CLAUDE.md` §7) | Revisión solo manual: no detecta regresiones | Pendiente de aprobación |

Las pruebas de componentes con `@testing-library/react` y `jsdom` no se proponen por ahora: la lógica crítica está en servicios y SQL, cubierta por pruebas unitarias, de base y E2E. Se reevalúa si `qa-auditor` lo justifica.

## Condicionales (dependen de una decisión pendiente)

| Paquete o servicio | Se necesita si | Alternativa sin dependencia | Estado |
|---|---|---|---|
| `tus-js-client` | Se aprueba la carga de video desde `/admin` directo a Bunny | Subida desde el panel de Bunny y carga manual del identificador | Pendiente de aprobación |
| `@sentry/nextjs` + cuenta Sentry | Se elige Sentry para monitoreo de errores | Logs y observabilidad de Vercel | Pendiente de aprobación |
| Proveedor de correo (Resend, Postmark, SES o Brevo) | Siempre: correos de §04 | — (se usa su API HTTP con `fetch`, sin SDK) | Pendiente de decisión del usuario |
| CAPTCHA (Cloudflare Turnstile o hCaptcha) | Siempre: protección anti-automatización (Propuesta §09) | — (script del proveedor, sin paquete npm) | Pendiente de decisión (`backend-security` propone) |
| Monitor de disponibilidad externo | Siempre (Propuesta §09) | — | Pendiente de decisión del usuario |
| Biblioteca de generación de PDF | Se requiere certificado descargable en PDF | Vista HTML imprimible | Pendiente de definición |

## Explícitamente no incluidas

Librerías de componentes de UI (componentes propios, Propuesta §08), ORMs, gestores de estado global, librerías de fechas (se usa `Intl`), SDK de Bunny (API REST con `fetch` y `node:crypto`), Markdown (el contenido de lecciones es texto plano y archivos), utilidades de clases como `clsx` (se evalúan si `ux-ui` y `frontend` lo justifican), y hooks de Git como husky (la CI cubre las verificaciones).
