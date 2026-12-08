# AmpliFit — Roadmap & estado (hackathon AWS Amplify)

> Doc para retomar el trabajo. Proyecto **nuevo e independiente** (la app original
> `/home/codeodata/gym-fitness` y su Vercel quedan **intactas**). Este proyecto vive en
> `/home/codeodata/gym-fitness-aws`. Plan aprobado completo: `~/.claude/plans/cached-brewing-beaver.md`.

## Objetivo

Presentar **AmpliFit** (plataforma de coaching con IA para entrenadores) al
**Amplify Your Ideas Hackathon** (7 dic 2026 – 15 ene 2027). Requisitos duros:

1. Prueba de que el **Amplify skill** se instaló en el **Agent Toolkit for AWS** y se usó para construir — ✅ hecho.
2. App desplegada en **AWS Amplify** (free tier / Basic $0) — ⏳ Fase 4.
3. **Live app** en URL pública durante el jurado — ⏳ Fase 4.
4. **Repo GitHub** + README — ⏳ falta crear/pushear (bloqueado por `gh auth`).
5. **Video demo** < 3 min — ⏳ Fase 5.
6. **Artículo** 500+ palabras — ⏳ Fase 5.
7. Category tag **`#workplace-efficiency`** — ⏳ al subir a Builder Center.
8. Obra original no publicada — ✅ rebrand + repo/URL nuevos + features IA.

## Decisiones tomadas

- Nombre: **AmpliFit**. Acento de marca rosa `#f472b6` → azul `#60a5fa`.
- Backend: **nativo Amplify Gen 3** (Postgres gestionado + Better Auth + PostgREST).
- IA: **Amazon Bedrock (Claude)**. Modelo demo: `anthropic.claude-haiku-4-5-20251001-v1:0`.
- Categoría: `#workplace-efficiency`.
- Features IA: (1) generador de rutinas [hero], (2) coach IA para alumnos, (3) búsqueda/sustitución inteligente.

---

## ✅ Hecho

### Fase 0 — Agent Toolkit + prereqs
- AWS CLI oficial **2.43.4** instalada en `~/.local/bin/aws` (primera en PATH; el snap 2.35 no traía `amplifygen3`). `aws amplifygen3` disponible.
- **Amplify skill instalado** (requisito #1): `aws agent-toolkit add-skill --skill-name aws-amplify --agent claude-code` → `~/.claude/skills/aws-amplify/SKILL.md` (+ `references/*.md`). Verificar con `aws agent-toolkit list-installed-skills`.
- Permisos OK: `aws amplifygen3 app list` responde (cuenta vacía); Bedrock lista modelos Claude (Haiku/Sonnet/Opus 4.x y 5.x) en `us-east-1`.
- Confirmado por el blog oficial de re:Invent: backend Gen 3 = Postgres + Better Auth + PostgREST, serverless (duerme sin tráfico), **Basic $0/mes**.

### Fase 1 — Identidad propia + repo (código)
- Rebrand a AmpliFit: `src/components/brand-wordmark.tsx` (wordmark + monograma AF SVG), `src/app/layout.tsx` (metadata), `src/app/(auth)/login/page.tsx` (fondo de marca, monograma, footer), `src/components/trainer/trainer-nav.tsx`, `src/components/client/client-nav.tsx`, `package.json` (`amplifit`).
- README de producto + `.env.example` (Amplify/Bedrock) + `.gitignore` (`.amplify/`, `.secrets/`, `amplify.local.json`, `!.env.example`).
- Git reinicializado con **historial limpio**. Commit inicial `b142e92` (178 archivos, sin secretos, sin node_modules/.next).

---

## ⏳ Para retomar mañana

### 0) Acción tuya — desbloquear el repo (requisito #4)
En el chat: `! gh auth login` (GitHub.com → HTTPS → browser). Decime cuenta y si público/privado. Luego yo corro:
```bash
cd /home/codeodata/gym-fitness-aws
gh repo create amplifit --public --source=. --push
```

### Fase 2 — Backend nativo Amplify (NEXT UP)
Usar el skill `aws-amplify` (herramienta Skill) y sus `references/backend-*.md`. Pasos:
1. `cd /home/codeodata/gym-fitness-aws`
2. `pnpm install` (node_modules no está; se excluyó de la copia).
3. `aws amplifygen3 create --name amplifit` → escribe `amplify.jsonc` (commitear, sin secretos).
4. Asegurar **Docker corriendo**; `aws amplifygen3 local init --type fullstack` + `aws amplifygen3 local backend add`.
5. Portar el schema Drizzle (`src/lib/db/schema.ts`, 295 líneas) a **migraciones SQL** en `migrations/` (tablas en `public`, RLS obligatoria con `(select auth.uid())`, cada migración concede grants + policies). `local migration create --description ...` → `apply`.
6. **Auth**: better-auth es nativo de Amplify → NO hay rewrite. Apuntar `DATABASE_URL` al Postgres gestionado y reconciliar la tabla `user`/sesiones con lo que provisione el skill (`src/lib/auth.ts`, `auth-client.ts`, `get-session.ts`). **Eliminar el cron keepalive** heredado (`src/app/api/cron/keepalive`): el backend serverless duerme solo.
7. `aws amplifygen3 local run` (Docker) → validar login profe/alumno y CRUD en local.
   - Logins de prueba (seed): `trainer@gym.com` / `Galileo26` y `sofia@gym.com` / `password` (ver memoria onboarding).

### Fase 3 — Features IA (Bedrock)
- `src/lib/ai/bedrock.ts`: cliente `@aws-sdk/client-bedrock-runtime` (Converse API), modelo de `BEDROCK_MODEL_ID`. Confirmar **invoke/model access** de Claude en la consola de Bedrock.
- `src/app/api/trainer/ai/generate-routine/route.ts` (hero): input objetivo/nivel/días/equipo/lesiones → rutina multi-día con ejercicios **reales** de la biblioteca (pasarle el catálogo como contexto), salida validada con zod → insertar como plan editable. UI en `trainer/routines|plans`.
- `src/app/api/client/ai/coach/route.ts`: chat con contexto del plan vigente (`today-routine`/`week-plan`), sustituciones y técnica.
- Endpoint de búsqueda/sustitución inteligente (reutilizable). Guardrails: límites de tokens, zod, logs de costo/latencia.
- Al tocar Claude/Bedrock, consultar la skill `claude-api` para model IDs/pricing.

### Fase 4 — Deploy + go-live
1. Secretos/env con `aws amplifygen3 var set` (`BETTER_AUTH_SECRET --secret`, `APP_BASE_URL`, `AWS_REGION`, `BEDROCK_MODEL_ID`). Nunca en `amplify.jsonc`.
2. `npm run build` local → `aws amplifygen3 deploy` (preview) → smoke test sobre `*.amplify.app`.
3. `aws amplifygen3 deploy --env production` (pide confirmación) → URL pública estable. Anotar URL en README.
4. Monitorear free tier con `aws amplifygen3 app get`.

### Fase 5 — Entregables
- Prueba del skill (comando + `list-installed-skills` + ruta) → README/artículo.
- Guion de video demo (<3 min): instalar skill → pedir deploy al agente → app live con IA.
- Artículo 500+ (overview, por qué importa, "aha" = backend Gen 3 ya usa Postgres+Better Auth, tip = Amplify skill del Agent Toolkit, aprendizajes, **costo**: Amplify $0 + Bedrock por token).
- Category tag `#workplace-efficiency` en Builder Center.

---

## Actualización (8-dic) — Fase 2 ✅ y Fase 3 backend ✅

- **Fase 2 (backend Amplify) COMPLETA y validada.** `amplify.jsonc` (fullstack), `migrations/20261208020821_initial_schema.sql` (18 tablas + RLS). `getDb()` reescrito para conectar vía `@aws-amplifygen3/db-js` (better-auth/Drizzle sobre el Postgres gestionado) — 0 cambios en los call sites. `aws amplifygen3 local run` levanta backend (Docker) + dev server; migración aplicada; **smoke test OK**: `/login` con marca AmpliFit y signup persiste en `public.user`.
- **Fase 3 (IA) backend COMPLETO.** `src/lib/ai/bedrock.ts` (Converse) + rutas `trainer/ai/generate-routine` (hero: borrador desde catálogo real, se guarda con el POST existente `/api/trainer/plans`), `client/ai/coach`, `client/ai/substitute`. Typecheck limpio. Commit `26f2fe8`.
- **BLOQUEO para IA en vivo:** Bedrock model access **NOT_AUTHORIZED** en la cuenta → hay que **aceptar el acceso a modelos Claude en la consola de Bedrock (us-east-1)**. Hasta entonces las rutas devuelven 503 con mensaje claro. Usar inference profile `us.anthropic.claude-haiku-4-5-20251001-v1:0`.
- **UI de IA ✅** (commit `b2035e3`): `GenerateRoutineAI` (botón "Generar con IA" + modal en `/trainer/plans`: form → borrador → guardar vía `/api/trainer/plans`) y `CoachChat` (widget flotante del alumno). Falta solo (opcional) un botón dedicado de sustitución — el coach ya sugiere alternativas conversando.
- **Next.js 16.4.2 → 16.5.1 ✅** (advisory de seguridad resuelto; typecheck limpio; `local run` sirve `/login` 200). No se corrió el comando con `--internal-nudge-id` (contenido inyectado).
- **Para probar la IA en vivo:** habilitar Bedrock model access → luego, logueado como profe, "Generar con IA" en Plantillas; como alumno, el botón flotante del coach.

## Actualización (8-dic, tarde) — Fase 4 ✅ (go-live)

- **Repo pusheado** al día: `github.com/Codeodata/amplifit` (hasta `1d36cb1`, fix de empaquetado del middleware).
- **Preview** desplegado y verificado: `https://preview-4ejd--amplifit.amplify.app/login` → 200.
- **PRODUCCIÓN LIVE** ✅: `aws amplifygen3 deploy --env production` → `https://amplifit.amplify.app` (DeploymentID `bl7oi9w5hc`, 1m07s). Backend READY, migración `20261208020821_initial_schema` aplicada, `/health` 200, `/login` 200. URL anotada en README (requisito #3). Free tier (0 BCU-hours).
- **Pendiente menor:** `aws amplifygen3 db lint --env production` no corrió (falta imagen psql local verificada) → correr para chequear RLS cuando se pueda.
- **SIGUE BLOQUEADO (acción del usuario):** Bedrock model access **NOT_AUTHORIZED** para `claude-haiku-4-5` en us-east-1 → habilitar acceso a modelos Claude en la consola de Bedrock. Hasta entonces las rutas de IA dan 503 en vivo.

### Fase 5 — Entregables (borradores en `submission/`)
- `ARTICLE.md` (500+), `DEMO-SCRIPT.md` (<3 min), `SKILL-PROOF.md` ya redactados (commit `3524cf1`). Falta: meter la URL de producción en el artículo/video y subir a Builder Center con tag `#workplace-efficiency`.

## Datos técnicos clave
- `aws` → `~/.local/bin/aws` (2.43.4, con `amplifygen3`). Credenciales AWS activas, region `us-east-1`.
- Skill: herramienta **Skill `aws-amplify`** (autodescubierto) + archivos en `~/.claude/skills/aws-amplify/`.
- Comandos Amplify: `create` · `local init --type fullstack` · `local backend add` · `local run` · `deploy [-e preview|--env production]` · `var set` · `app get`.
- Memoria del proyecto: `~/.claude/projects/-home-codeodata-gym-fitness/memory/aws-amplify-hackathon-project.md`.

## Riesgos / pendientes de verificar
- Modelo de acceso a datos del Postgres gestionado (connection string para Drizzle vs Data API/PostgREST): se decide al ver lo que provisiona el skill en Fase 2. Pref: mantener Drizzle por connection string.
- Reconciliar tablas de auth de better-auth con las que cree Amplify (evitar duplicar `user`/`session`).
- Confirmar invoke/model-access de Bedrock antes de la demo de IA.
- `src/imagenes/` y `docs/` están gitignored (solo locales); los assets que la app sirve viven en `public/`.
