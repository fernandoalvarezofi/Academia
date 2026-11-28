# 0001 — Monolito modular organizado por dominio

Estado: **Aceptado** (ADR 0007)

## Contexto

La Propuesta §08 establece que la aplicación se implementa como un sistema modular único, con la posibilidad de separar servicios (como los laboratorios) cuando se justifique. `CLAUDE.md` §3 exige organización por dominio y separación entre presentación, lógica de negocio y acceso a datos. La Fase 1 tiene un plazo de unas 4 semanas (Propuesta §05) y la Fase 2 suma módulos sin estar cotizada.

## Decisión

- Una sola aplicación Next.js (App Router) desplegada en Vercel, con un proyecto Supabase por entorno.
- Código en `src/modules/<dominio>/` (`components/`, `actions.ts`, `services/`, `data/`, `schemas.ts`, `types.ts`), capa compartida en `src/shared/` y rutas en `src/app/` que solo componen.
- Un módulo usa los servicios de otro, nunca su capa `data/`. `shared/` no depende de `modules/`. Sin dependencias circulares.
- Límites aplicados con `no-restricted-imports` de ESLint y el paquete `server-only`.
- Lógica transaccional crítica (intentos, certificados) en funciones PostgreSQL invocadas por los servicios.

## Alternativas consideradas

- **Microservicios o backend separado (API propia):** más despliegues, más superficie de ataque y más costo operativo sin necesidad de escala demostrada. Contradice Propuesta §08.
- **Organización por tipo de archivo (`components/`, `lib/`, `hooks/` globales):** contradice `CLAUDE.md` §3 y dispersa cada dominio.
- **Lógica de negocio en Edge Functions de Supabase:** duplica el runtime y complica pruebas y despliegue; Next.js ya ofrece ejecución en servidor.

## Consecuencias

- Despliegue y desarrollo simples; un único pipeline de CI.
- Agregar un módulo de Fase 2 no exige tocar los existentes si se respetan los límites.
- Extraer un servicio en el futuro requiere que su módulo no tenga dependencias ocultas; los límites de importación lo facilitan.
- Hay que vigilar en revisión que `app/` no acumule lógica y que no se salteen los servicios.
