# Academia de Ciberseguridad

Plataforma académica: sitio público, campus del alumno y administración. Next.js (App Router), TypeScript, Tailwind CSS, Supabase y Bunny Stream, desplegada en Vercel.

Reglas del proyecto en `CLAUDE.md`; arquitectura en `docs/arquitectura/`; decisiones en `docs/decisiones/`.

## Requisitos

- Node.js 24 LTS (`.nvmrc`) y npm.
- Docker, para Supabase local.

## Instalación

```bash
npm ci
cp .env.example .env.local
npx supabase start
```

Completar `.env.local` con la URL y la clave publicable que informa `npx supabase status`. La clave secreta (`SUPABASE_SECRET_KEY`) nunca va en variables `NEXT_PUBLIC_*`.

## Scripts

| Script | Uso |
|---|---|
| `npm run dev` | Servidor de desarrollo en `http://localhost:3000` |
| `npm run build` / `npm start` | Compilación y ejecución de producción |
| `npm run lint` | ESLint, incluidos los límites entre módulos |
| `npm run typecheck` | Verificación de tipos (`tsc --noEmit`) |
| `npm run format` / `npm run format:check` | Prettier |
| `npm test` | Pruebas unitarias y de integración (Vitest) |
| `npm run test:e2e` | Pruebas extremo a extremo (Playwright); la primera vez: `npx playwright install chromium` |
| `npm run db:types` | Regenera `src/shared/supabase/database.types.ts` desde Supabase local |

## Entornos

| Entorno | Aplicación | Base y servicios |
|---|---|---|
| Local | `npm run dev` | Supabase local; datos de `supabase/seed.sql`, ficticios |
| Prueba | Vercel, rama `staging` y vistas previas | Proyecto Supabase y biblioteca Bunny de prueba |
| Producción | Vercel, rama `main` | Proyecto Supabase y biblioteca Bunny de producción |

Las migraciones viven en `supabase/migrations/` y se aplican solo con autorización (`CLAUDE.md` §9). Las variables de cada entorno se cargan en Vercel; `.env.example` lista todas sin valores reales.
